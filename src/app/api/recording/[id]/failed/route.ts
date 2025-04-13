import { client } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// This route might be called by the Express worker if processing fails
// before transcription is even attempted, or if transcription itself fails.
export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } } // id here is the clerkId
) {
  const clerkId = params.id;
  let filename: string | undefined;

  try {
    const body = await req.json();
    filename = body.filename;
    const reason = body.reason || "Unknown processing failure"; // Optional reason from caller

    if (!filename) {
      return NextResponse.json(
        { status: 400, error: "Filename is missing in the request body." },
        { status: 400 }
      );
    }

    console.warn(
      `[API /failed] Received failure notification for Clerk ID: ${clerkId}, File: ${filename}, Reason: ${reason}`
    );

    // Find the user by clerkId to get their database ID (UUID)
    const user = await client.user.findUnique({
      where: { clerkid: clerkId },
      select: { id: true },
    });

    if (!user) {
      console.error(
        `[API /failed] User not found with Clerk ID: ${clerkId}. Cannot update video status.`
      );
      // Still return 200 maybe, as the source might proceed with cleanup?
      return NextResponse.json(
        { status: 404, error: "User not found." },
        { status: 404 }
      );
    }
    const dbUserId = user.id;

    // Update the corresponding video status (if found)
    // Mark processing as false, update description
    const result = await client.video.updateMany({
      where: {
        userId: dbUserId,
        source: filename,
        // Optionally only update if processing is true?
        // processing: true
      },
      data: {
        processing: false,
        description: `Processing Failed: ${reason}`,
        transcript: null,
        summary: null,
      },
    });

    if (result.count > 0) {
      console.log(
        `[API /failed] Marked video (File: ${filename}, User: ${dbUserId}) as failed in DB.`
      );
    } else {
      console.warn(
        `[API /failed] Video not found or already marked failed? (File: ${filename}, User: ${dbUserId})`
      );
    }

    // Even if DB update fails, acknowledge receipt so Express can clean up?
    return NextResponse.json({
      success: true,
      message: "Failure acknowledged.",
    });
  } catch (error: any) {
    console.error(
      `🔴 Error in failed video API (Clerk ID: ${clerkId}, File: ${filename}):`,
      error
    );
    // Acknowledge receipt even on internal error?
    return NextResponse.json(
      { error: `Failed to process failure notification: ${error.message}` },
      { status: 500 }
    );
  }
}
