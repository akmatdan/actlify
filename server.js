const express = require("express");
const app = express();
const cors = require("cors");
const http = require("http");
const server = http.createServer(app);
const fs = require("fs");
const axios = require("axios");
const dotenv = require("dotenv");
dotenv.config();

const { Readable } = require("stream");
const { Server } = require("socket.io");
const { S3Client, PutObjectCommand } = require("@aws-sdk/client-s3");
const { OpenAI } = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const s3 = new S3Client({
  credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY,
      secretAccessKey: process.env.AWS_SECRET_KEY
  },
  region: process.env.BUCKET_REGION
})

const io = new Server(server, {
  cors: {
    origin: process.env.ELECTRON_HOST,
    methods: ["GET", "POST"],
  },
});

let recordedChunks = [];

io.on("connection", (socket) => {
  console.log("🟢 Socket connected");
  socket.on("video-chunks", async (data) => {
    console.log("🟢 Video chunk sent");

    const writestrem = fs.createWriteStream("temp_upload/" + data.filename);
    recordedChunks.push(data.chunks);
    const videoBlob = new Blob(recordedChunks, {
      type: "video/webm; codecs=vp9",
    });

    const buffer = Buffer.from(await videoBlob.arrayBuffer());
    const readStream = Readable.from(buffer);
    readStream.pipe(writestrem).on("finish", () => {
      console.log("🟢 Chunk saved");
    });
  });
  socket.on("process-video", async (data) => {
    console.log("🟢 Processing video ...", data);
    recordedChunks = [];
    fs.readFile("temp_upload/" + data.filename, async (err, buffer) => {
      try {
        if (err) {
          console.error("🔴 Error reading file:", err);
          socket.emit("upload-error", { message: "Error reading file" });
          return;
        }

        // Start processing and get initial video details
        const processing = await axios.post(
          `${process.env.NEXT_API_HOST}recording/${data.userId}/processing`,
          { filename: data.filename }
        );
        
        if (processing.data.status === 200) {
          // Emit video-created event with the initial video data
          socket.emit("video-created", {
            videoId: processing.data.video.id,
            title: processing.data.video.title,
            summary: processing.data.video.description,
            status: "processing"
          });
        } else {
          console.log("🔴 Processing failed:", processing.data);
          socket.emit("upload-error", { message: "Processing failed" });
          return;
        }

        const Key = data.filename;
        const Bucket = process.env.BUCKET_NAME;
        const ContentType = "video/webm";
        const command = new PutObjectCommand({
          Key,
          Bucket,
          ContentType,
          Body: buffer,
        });

        try {
          const fileStatus = await s3.send(command);
          if (fileStatus['$metadata'].httpStatusCode !== 200) {
            console.error("🔴 S3 upload failed:", fileStatus);
            socket.emit("upload-error", { message: "S3 upload failed" });
            return;
          }
          
          // After successful upload to S3
          console.log("🟢 Video uploaded to AWS");
          socket.emit("upload-success", { filename: data.filename });

          // Check if user has PRO subscription
          if(processing.data.plan === 'PRO') {
            fs.stat("temp_upload/" + data.filename, async (err, stats) => {
              if(!err) {
                if(stats.size < 25000000) {
                  try {
                    const transcription = await openai.audio.transcriptions.create({
                      file: fs.createReadStream(`temp_upload/${data.filename}`),
                      model: "whisper-1",
                      response_format: "verbose_json",
                    });

                    if (transcription) {
                      // Format transcription with timestamps
                      const formattedTranscription = transcription.segments.map(segment => {
                        const startTime = formatTimestamp(segment.start);
                        return `${startTime} ${userName}: ${segment.text}`;
                      }).join('\n');

                      const completion = await openai.chat.completions.create({
                        model: "gpt-3.5-turbo",
                        response_format: {type: "json_object"},
                        messages: [{role: "system", content: `You are Project Manager and you are going to generate a title and a nice short summary using the speech to text transcription provided: ${transcription.text}. Return it in json format as {"title": "your title here", "summary": "your summary here"}`}],
                      });

                      if (completion.choices && completion.choices[0]) {
                        const titleAndSummaryGenerated = await axios.post(
                          `${process.env.NEXT_API_HOST}recording/${data.userId}/transcribe`,
                          {
                            filename: data.filename,
                            content: completion.choices[0].message.content,
                            transcription: formattedTranscription,
                          },
                          {
                            headers: {
                              'Content-Type': 'application/json',
                            }
                          }
                        );

                        // After successful transcription and title generation
                        if (titleAndSummaryGenerated.data.status === 200) {
                          console.log("🟢 Title and summary generated successfully");
                          socket.emit("video-updated", { 
                            videoId: processing.data.video.id,
                            title: JSON.parse(completion.choices[0].message.content).title,
                            summary: JSON.parse(completion.choices[0].message.content).summary,
                            status: "complete"
                          });
                        }
                      }
                    }

                    const stopProcessing = await axios.post(`${process.env.NEXT_API_HOST}recording/${data.userId}/complete`, {
                      filename: data.filename
                    });

                    if (stopProcessing.data.status === 200) {
                      fs.unlink('temp_upload/' + data.filename, (err) => {
                        if(!err) console.log(data.filename, + ' ' + "🟢 File deleted successfully!");
                      });
                    }
                  } catch (error) {
                    console.error("🔴 Error in transcription process:", error);
                    socket.emit("transcription-error", { 
                      message: error.message,
                      videoId: processing.data.video.id 
                    });
                    
                    const stopProcessing = await axios.post(`${process.env.NEXT_API_HOST}recording/${data.userId}/complete`, {
                      filename: data.filename
                    });
                  }
                } else {
                  const stopProcessing = await axios.post(`${process.env.NEXT_API_HOST}recording/${data.userId}/complete`, {
                    filename: data.filename
                  });
                }
              }
            });
          } else {
            // For FREE users, set default title and description
            const defaultTitleAndSummary = {
              title: "Untitled",
              summary: "No description available. Upgrade to PRO to get AI-generated titles and descriptions."
            };

            const titleAndSummaryGenerated = await axios.post(
              `${process.env.NEXT_API_HOST}recording/${data.userId}/transcribe`,
              {
                filename: data.filename,
                content: JSON.stringify(defaultTitleAndSummary),
                transcription: "",
              },
              {
                headers: {
                  'Content-Type': 'application/json',
                }
              }
            );

            if (titleAndSummaryGenerated.data.status === 200) {
              socket.emit("video-updated", { 
                videoId: processing.data.video.id,
                title: defaultTitleAndSummary.title,
                summary: defaultTitleAndSummary.summary,
                status: "complete"
              });
            }

            const stopProcessing = await axios.post(`${process.env.NEXT_API_HOST}recording/${data.userId}/complete`, {
              filename: data.filename
            });
          }
        } catch (error) {
          console.error("🔴 Error uploading to S3:", error);
          socket.emit("upload-error", { message: "Error uploading to S3" });
        }
      } catch (error) {
        console.error("🔴 Error processing video:", error);
        socket.emit("upload-error", { message: "Error processing video" });
      }
    });
  });
  socket.on("disconnect", async (data) => {
    console.log("🟢 Socket.id disconnected", socket.id);
  });
});

server.listen(5001, () => {
  console.log("🟢 Listening on port 5001");
}); 