import { client } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import axios from "axios"; // To call Express cleanup endpoint

// --- Configuration ---
// Store securely, e.g., in Next.js Environment Variables
const EXPECTED_SECRET_KEY = process.env.WEBHOOK_SECRET_KEY;
const EXPRESS_CLEANUP_URL = process.env.EXPRESS_CLEANUP_URL; // e.g., http://localhost:5001/cleanup or http://express-service/cleanup
// --- End Configuration ---

// Helper to delete temp file on Express server
async function triggerExpressCleanup(filename: string | undefined | null) {
  if (!filename || !EXPRESS_CLEANUP_URL) {
    console.warn(
      `[Webhook Complete] Skipping cleanup: Filename (${filename}) or EXPRESS_CLEANUP_URL missing.`
    );
    return;
  }
  try {
    const cleanupUrl = `${EXPRESS_CLEANUP_URL}/${encodeURIComponent(filename)}`;
    console.log(
      `[Webhook Complete] Triggering cleanup for ${filename} at ${cleanupUrl}`
    );
    // Use a simple internal auth if needed, e.g., another secret header
    await axios.post(cleanupUrl, {}, { timeout: 5000 });
    console.log(`[Webhook Complete] Cleanup triggered for ${filename}.`);
  } catch (error: any) {
    console.error(
      `🔴 [Webhook Complete] Error triggering cleanup for ${filename}:`,
      error.message
    );
    // Log error but don't fail the main process
  }
}

export async function POST(req: NextRequest) {
  // 1. Verify Secret Key
  const receivedSecret = req.headers.get("X-Webhook-Secret");
  if (!EXPECTED_SECRET_KEY || receivedSecret !== EXPECTED_SECRET_KEY) {
    console.error("🔴 [Webhook Complete] Unauthorized webhook access attempt.");
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let videoId: string | undefined;
  let filename: string | undefined;

  try {
    const body = await req.json();
    console.log("[Webhook Complete] Received payload:", body);

    videoId = body.videoId;
    const jobName = body.jobName;
    const transcript = body.transcript;
    const title = body.title;
    const summary = body.summary;

    if (!videoId || !jobName) {
      throw new Error(
        "Missing required fields (videoId, jobName) in webhook payload."
      );
    }

    // Find the video to get the original filename for cleanup
    const videoData = await client.video.findUnique({
      where: { id: videoId },
      select: { source: true }, // Get the filename stored in 'source'
    });
    filename = videoData?.source;

    console.log(
      `[Webhook Complete] Updating video ${videoId} (File: ${filename}) with transcript and metadata.`
    );

    // 2. Update Video in Database
    const updatedVideo = await client.video.update({
      where: {
        id: videoId,
      },
      data: {
        processing: false, // Mark processing as done
        transcript: transcript,
        title: title, // Use generated or default title from Lambda
        summary: summary, // Use generated or default summary from Lambda
        // Optionally update other fields like duration if available
      },
    });

    console.log(`🟢 [Webhook Complete] Video ${videoId} updated successfully.`);

    // 3. Trigger Cleanup of Temp File on Express Server
    await triggerExpressCleanup(filename);

    // TODO: Emit a final socket event via a secure channel if needed,
    // or rely on client refetching data after seeing the update.

    return NextResponse.json({ success: true, videoId: updatedVideo.id });
  } catch (error: any) {
    console.error(
      `🔴 [Webhook Complete] Error processing completion webhook (Video ID: ${videoId}, File: ${filename}):`,
      error
    );
    // Attempt cleanup even if DB update fails?
    await triggerExpressCleanup(filename);
    return NextResponse.json(
      { error: `Failed to process completion webhook: ${error.message}` },
      { status: 500 }
    );
  }
}
