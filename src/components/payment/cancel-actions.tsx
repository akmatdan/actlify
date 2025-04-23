"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Loader from "../global/loader";
import { useSubscription } from "@/hooks/useSubscription";

// Define props for the component
interface CancelPaymentActionsProps {
  planId: string;
  frequency: "monthly" | "yearly";
}

const CancelPaymentActions: React.FC<CancelPaymentActionsProps> = ({
  planId,
  frequency,
}) => {
  const { onSubscribe, isProcessing } = useSubscription();

  // Define the click handler
  const handleProceed = () => {
    onSubscribe(planId, frequency);
  };

  return (
    <div className="flex gap-4 mt-6">
      <Link href="/dashboard">
        <Button variant="outline">Go to dashboard</Button>
      </Link>
      <Button className="text-sm w-full " onClick={handleProceed}>
        <Loader color="#000" state={isProcessing}>
          Proceed to payment
        </Loader>
      </Button>
    </div>
  );
};

export default CancelPaymentActions;
