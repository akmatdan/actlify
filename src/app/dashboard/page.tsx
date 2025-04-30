import { redirect } from "next/navigation";
import React from "react";
import { auth } from "@clerk/nextjs/server";
import { onAuthenticateUser } from "@/actions/user";

export const dynamic = "force-dynamic";

type Props = {};

const DashboardPage = async (props: Props) => {
  // Authentication - Check if user is logged in via Clerk
  const { userId } = await auth();
  if (!userId) {
    return redirect("/auth/sign-in");
  }

  const internalAuthResult = await onAuthenticateUser();

  if (internalAuthResult.status !== 200 && internalAuthResult.status !== 201) {
    console.error("Internal auth failed:", internalAuthResult);
    return redirect("/auth/sign-in?error=internal_auth_failed");
  }

  // Extract the first workspace ID
  const firstWorkspaceId = internalAuthResult.user?.workspace?.[0]?.id;

  if (firstWorkspaceId) {
    // Redirect to the first workspace found
    return redirect(`/dashboard/${firstWorkspaceId}`);
  } else {
    // User is authenticated but has no workspace assigned
    console.warn("User authenticated but has no workspace assigned.");
    return (
      <div>
        <h1>Welcome!</h1>
        <p>Please create or join a workspace to continue.</p>
        {/* Optionally, add a button/link here to create a workspace */}
      </div>
    );
  }
};

export default DashboardPage;
