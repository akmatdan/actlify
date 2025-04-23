import { client } from "@/lib/prisma";

export async function POST(
  req: Request,
  { params }: { params: { videoId: string } }
) {
  try {
    const { userId } = await req.json();

    // Get user's plan and analytics usage
    const user = await client.user.findUnique({
      where: { id: userId },
      select: {
        subscription: {
          select: { plan: true },
        },
        aiAnalyticsUsage: true,
      },
    });

    if (!user) {
      return new Response(
        JSON.stringify({
          error: "User not found",
          code: "USER_NOT_FOUND",
        }),
        { status: 404 }
      );
    }

    // Add check for missing subscription
    if (!user.subscription) {
      return new Response(
        JSON.stringify({
          error: "User subscription data is missing",
          code: "SUBSCRIPTION_MISSING",
        }),
        { status: 400 } // Or 500 if this indicates a server issue
      );
    }

    // Check if user can generate analytics
    if (user.subscription.plan === "FREE" && user.aiAnalyticsUsage >= 3) {
      return new Response(
        JSON.stringify({
          error:
            "You've reached the limit of 3 free analytics generations. Upgrade to Pro for unlimited analytics.",
          code: "FREE_LIMIT_REACHED",
          aiAnalyticsUsage: user.aiAnalyticsUsage,
          maxFreeAnalytics: 3,
        }),
        { status: 403 }
      );
    }

    // Increment analytics usage for free users before processing
    // This ensures we count the attempt even if processing fails
    if (user.subscription.plan === "FREE") {
      await client.user.update({
        where: { id: userId },
        data: { aiAnalyticsUsage: { increment: 1 } },
      });
    }

    // Get the video
    const video = await client.video.findUnique({
      where: { id: params.videoId },
      select: { source: true },
    });

    if (!video) {
      return new Response(
        JSON.stringify({
          error: "Video not found",
          code: "VIDEO_NOT_FOUND",
        }),
        { status: 404 }
      );
    }

    // Process video analytics here
    // ... your existing analytics generation code ...

    return new Response(
      JSON.stringify({
        message: "Analytics generation started",
        aiAnalyticsUsage:
          user.subscription.plan === "FREE" ? user.aiAnalyticsUsage + 1 : null,
        remainingGenerations:
          user.subscription.plan === "FREE"
            ? Math.max(0, 3 - (user.aiAnalyticsUsage + 1))
            : null,
      }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Error generating analytics:", error);
    return new Response(
      JSON.stringify({
        error: "Failed to generate analytics",
        code: "INTERNAL_ERROR",
      }),
      { status: 500 }
    );
  }
}
