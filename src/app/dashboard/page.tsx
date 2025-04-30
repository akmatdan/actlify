import { redirect } from "next/navigation";
import React from "react";
import { auth } from "@clerk/nextjs/server";

export const dynamic = "force-dynamic";

type Props = {};

const DashboardPage = async (props: Props) => {
  // Authentication - Check if user is logged in via Clerk
  const { userId } = await auth();
  if (!userId) {
    return redirect("/auth/sign-in");
  }

  // If the user lands here, it means the callback likely didn't redirect
  // or they navigated directly. Ideally, they should always be redirected
  // to /dashboard/[workspaceId] by the callback.
  // You could fetch workspaces here and redirect, or show a message/selector.
  // For now, let's show a simple message indicating they should have been redirected.
  console.warn(
    `User ${userId} landed on /dashboard directly. Callback might have failed or user has no workspace.`
  );
  return (
    <div>
      <h1>Welcome!</h1>
      <p>
        Loading your workspace... If you are not redirected automatically,
        please ensure you belong to a workspace or try refreshing.
      </p>
    </div>
  );
};

export default DashboardPage;
