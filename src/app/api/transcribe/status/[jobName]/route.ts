import { NextRequest, NextResponse } from "next/server";
import {
  TranscribeClient,
  GetTranscriptionJobCommand,
} from "@aws-sdk/client-transcribe";

// Initialize the Transcribe client
// Ensure your environment variables (AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, BUCKET_REGION)
// are available in this Next.js environment as well.
const transcribeClient = new TranscribeClient({
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY!,
    secretAccessKey: process.env.AWS_SECRET_KEY!,
  },
  region: process.env.BUCKET_REGION || process.env.AWS_REGION, // Use BUCKET_REGION or standard AWS_REGION
});

export async function GET(
  req: NextRequest, // req is not used here but required by Next.js convention
  { params }: { params: { jobName: string } }
) {
  const jobName = params.jobName;

  if (!jobName) {
    return NextResponse.json(
      { error: "Transcription job name is required." },
      { status: 400 }
    );
  }

  console.log(`[API /transcribe/status] Checking status for job: ${jobName}`);

  try {
    const command = new GetTranscriptionJobCommand({
      TranscriptionJobName: jobName,
    });

    const response = await transcribeClient.send(command);
    const job = response.TranscriptionJob;

    if (!job) {
      console.log(`[API /transcribe/status] Job not found: ${jobName}`);
      return NextResponse.json(
        { error: "Transcription job not found." },
        { status: 404 }
      );
    }

    console.log(
      `[API /transcribe/status] Status for job ${jobName}: ${job.TranscriptionJobStatus}`
    );

    // Return relevant job details
    return NextResponse.json({
      jobName: job.TranscriptionJobName,
      jobStatus: job.TranscriptionJobStatus,
      creationTime: job.CreationTime,
      completionTime: job.CompletionTime,
      languageCode: job.LanguageCode,
      mediaFormat: job.MediaFormat,
      failureReason: job.FailureReason, // Important for failed jobs
      transcriptUri: job.Transcript?.TranscriptFileUri, // Location of the transcript if completed
    });
  } catch (error: any) {
    console.error(
      `🔴 [API /transcribe/status] Error getting status for job ${jobName}:`,
      error
    );
    // Handle specific AWS errors if needed (e.g., throttling, access denied)
    return NextResponse.json(
      { error: `Failed to get transcription job status: ${error.message}` },
      { status: 500 }
    );
  }
}
