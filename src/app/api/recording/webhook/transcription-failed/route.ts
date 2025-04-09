import { client } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import axios from "axios"; // To call Express cleanup endpoint

// --- Configuration ---
const EXPECTED_SECRET_KEY = process.env.WEBHOOK_SECRET_KEY;
const EXPRESS_CLEANUP_URL = process.env.EXPRESS_CLEANUP_URL;
// --- End Configuration ---

// Helper to delete temp file on Express server (same as in complete handler)
async function triggerExpressCleanup(filename: string | undefined | null) {
  if (!filename || !EXPRESS_CLEANUP_URL) {
    console.warn(
      `[Webhook Failed] Skipping cleanup: Filename (${filename}) or EXPRESS_CLEANUP_URL missing.`
    );
    return;
  }
  try {
    const cleanupUrl = `${EXPRESS_CLEANUP_URL}/${encodeURIComponent(filename)}`;
    console.log(
      `[Webhook Failed] Triggering cleanup for ${filename} at ${cleanupUrl}`
    );
    await axios.post(cleanupUrl, {}, { timeout: 5000 });
    console.log(`[Webhook Failed] Cleanup triggered for ${filename}.`);
  } catch (error: any) {
    console.error(
      `🔴 [Webhook Failed] Error triggering cleanup for ${filename}:`,
      error.message
    );
  }
}

export async function POST(req: NextRequest) {
  // 1. Verify Secret Key
  const receivedSecret = req.headers.get("X-Webhook-Secret");
  if (!EXPECTED_SECRET_KEY || receivedSecret !== EXPECTED_SECRET_KEY) {
    console.error("🔴 [Webhook Failed] Unauthorized webhook access attempt.");
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let videoId: string | undefined;
  let filename: string | undefined;

  try {
    const body = await req.json();
    console.log("[Webhook Failed] Received payload:", body);

    videoId = body.videoId;
    const jobName = body.jobName;
    const failureReason = body.failureReason || "Unknown transcription failure";

    if (!videoId || !jobName) {
      throw new Error(
        "Missing required fields (videoId, jobName) in webhook payload."
      );
    }

    // Find the video to get the original filename for cleanup
    const videoData = await client.video.findUnique({
      where: { id: videoId },
      select: { source: true },
    });
    filename = videoData?.source;

    console.warn(
      `[Webhook Failed] Updating video ${videoId} (File: ${filename}) status to failed.`
    );

    // 2. Update Video Status in Database
    // Keep processing: false, maybe add a specific 'status' field later?
    // For now, just update description to show the error.
    const updatedVideo = await client.video.update({
      where: {
        id: videoId,
      },
      data: {
        processing: false, // Mark processing done, but it failed
        description: `Transcription Failed: ${failureReason}`, // Update description
        // Clear transcript/summary fields if needed
        transcript: null,
        summary: null,
      },
    });

    console.log(
      `🟡 [Webhook Failed] Video ${videoId} status updated to failed.`
    );

    // 3. Trigger Cleanup of Temp File on Express Server
    await triggerExpressCleanup(filename);

    // TODO: Emit socket event about failure?

    return NextResponse.json({ success: true, videoId: updatedVideo.id });
  } catch (error: any) {
    console.error(
      `🔴 [Webhook Failed] Error processing failure webhook (Video ID: ${videoId}, File: ${filename}):`,
      error
    );
    // Attempt cleanup even if DB update fails?
    await triggerExpressCleanup(filename);
    return NextResponse.json(
      { error: `Failed to process failure webhook: ${error.message}` },
      { status: 500 }
    );
  }
}
