import { client } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { currentUser } from "@clerk/nextjs/server";

export async function PUT(
  req: Request,
  { params }: { params: { videoId: string } }
) {
  try {
    const clerkUser = await currentUser();
    if (!clerkUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { processing, error } = body;

    const video = await client.video.update({
      where: { id: params.videoId },
      data: {
        processing,
        // You might want to add an error field to your Video model
        // error: error
      },
    });

    return NextResponse.json({ status: "success", video });
  } catch (error) {
    console.error("Error updating video status:", error);
    return NextResponse.json(
      { error: "Failed to update video status" },
      { status: 500 }
    );
  }
}
