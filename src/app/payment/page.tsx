import { completeSubscription } from "@/actions/user";
import { redirect } from "next/navigation";
import React from "react";
import { CircleSlash } from "lucide-react";
import PricingSection from "../(website)/components/global/PricingSection";
import Link from "next/link";
import { Button } from "@/components/ui/button";

type Props = {
  searchParams: { session_id?: string; cancel?: boolean };
};

const page = async ({ searchParams: { cancel, session_id } }: Props) => {
  if (session_id) {
    const customer = await completeSubscription(session_id);
    if (customer.status === 200) {
      return redirect("/dashboard");
    }
    console.error("Subscription completion failed:", customer);
  }

  if (cancel) {
    return (
      <div className="flex flex-col justify-center items-center h-screen w-full text-center px-4">
        <CircleSlash className="w-16 h-16 text-yellow-500 mb-6" />
        <h2 className="text-3xl md:text-4xl font-semibold mb-3">
          Payment Canceled
        </h2>
        <p className="text-lg text-muted-foreground mb-6 max-w-md">
          Looks like you decided not to complete the payment right now. You can
          always manage your billing information or try again later.
        </p>
        <Link href="/dashboard">
          <Button variant="outline">Go to dashboard</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-center items-center h-screen w-full text-center px-4">
      <h2 className="text-3xl md:text-4xl font-semibold mb-3">Invalid Page</h2>
      <p className="text-lg text-muted-foreground">
        This page was accessed incorrectly.
      </p>
    </div>
  );
};

export default page;
