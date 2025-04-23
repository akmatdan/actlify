import { Button } from "@/components/ui/button";
import React from "react";
import Loader from "../loader";
import { useSubscription } from "@/hooks/useSubscription";

// Define props to accept planId and frequency
type Props = {
  tierId: string;
  frequency: "monthly" | "yearly";
  // Add any other props if needed, e.g., custom text
  buttonText?: string;
};

const PaymentButton = ({
  tierId,
  frequency,
  buttonText = "Upgrade",
}: Props) => {
  const { onSubscribe, isProcessing } = useSubscription();

  // Handle the click by calling onSubscribe with the correct arguments
  const handleSubscribeClick = () => {
    onSubscribe(tierId, frequency);
  };

  return (
    <Button
      className="text-sm w-full "
      onClick={handleSubscribeClick}
      disabled={isProcessing}
    >
      <Loader color="#000" state={isProcessing}>
        {buttonText}
      </Loader>
    </Button>
  );
};

export default React.memo(PaymentButton);
