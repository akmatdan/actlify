"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Loader from "../global/loader";
import { useSubscription } from "@/hooks/useSubscription";

const CancelPaymentActions = () => {
  const { onSubscribe, isProcessing } = useSubscription();
  return (
    <div className="flex gap-4 mt-6">
      <Link href="/dashboard">
        <Button variant="outline">Go to dashboard</Button>
      </Link>
      <Button className="text-sm w-full " onClick={onSubscribe}>
        <Loader color="#000" state={isProcessing}>
          Proceed to payment
        </Loader>
      </Button>
    </div>
  );
};

export default CancelPaymentActions;
