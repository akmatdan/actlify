import { client } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const clerkId = params.id;
  let filename: string | undefined;

  try {
    const body = await req.json();
    filename = body.filename;

    if (!filename) {
      return NextResponse.json(
        { status: 400, error: "Filename is missing in the request body." },
        { status: 400 }
      );
    }

    console.log(
      `[API /complete] Clerk ID: ${clerkId}, Filename: ${filename} - Finding user...`
    );

    const user = await client.user.findUnique({
      where: { clerkid: clerkId },
      select: { id: true },
    });

    if (!user) {
      console.error(`[API /complete] User not found with Clerk ID: ${clerkId}`);
      return NextResponse.json(
        { status: 404, error: "User not found." },
        { status: 404 }
      );
    }

    const dbUserId = user.id;

    console.log(
      `[API /complete] Clerk ID: ${clerkId}, Filename: ${filename} - Found DB User ID: ${dbUserId}. Updating video record...`
    );

    const completeProcessing = await client.video.updateMany({
      where: {
        userId: dbUserId,
        source: filename,
        processing: true,
      },
      data: {
        processing: false,
      },
    });

    if (completeProcessing.count > 0) {
      console.log(
        `[API /complete] Clerk ID: ${clerkId}, Filename: ${filename} - Marked video as complete.`
      );
      return NextResponse.json({ status: 200 });
    } else {
      console.warn(
        `[API /complete] Clerk ID: ${clerkId}, Filename: ${filename} - Video not found or already marked complete.`
      );
      return NextResponse.json({
        status: 200,
        message: "Video not found or already complete.",
      });
    }
  } catch (error) {
    console.error(
      `🔴 Error in complete video API (Clerk ID: ${clerkId}, File: ${filename}):`,
      error
    );
    return NextResponse.json(
      { status: 500, error: "Failed to mark video processing complete" },
      { status: 500 }
    );
  }
}
