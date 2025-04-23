import { useState, useCallback } from "react";
import axios, { AxiosError } from "axios";
import { getStripePriceId } from "@/config/stripePlans"; // Import the helper function
import { toast } from "sonner"; // Import toast for error handling

export const useSubscription = () => {
  const [isProcessing, setIsProcessing] = useState(false);

  // Wrap onSubscribe with useCallback
  const onSubscribe = useCallback(
    async (planId: string, frequency: "monthly" | "yearly") => {
      console.log(
        `[useSubscription] Attempting subscribe for plan: ${planId}, frequency: ${frequency}`
      ); // Log input
      setIsProcessing(true);
      let didRedirect = false; // Flag to track redirection
      try {
        // Get the correct Price ID using the helper function
        const priceId = getStripePriceId(planId, frequency);
        console.log(`[useSubscription] Retrieved Price ID: ${priceId}`); // Log retrieved priceId

        if (!priceId) {
          console.error("[useSubscription] Failed to get Price ID."); // Log failure reason
          toast.error("Subscription Error", {
            description:
              "Pricing information is currently unavailable. Please try again later.",
          });
          // Reset processing state on early return
          setIsProcessing(false);
          return; // Stop if no price ID found
        }

        console.log(
          `[useSubscription] Making POST request to /api/payment with priceId: ${priceId}`
        ); // Log before API call
        // Make a POST request to the payment API with the priceId
        const response = await axios.post("/api/payment", { priceId });
        console.log(
          "[useSubscription] /api/payment response status:",
          response.status
        ); // Log response status
        console.log(
          "[useSubscription] /api/payment response data:",
          response.data
        ); // Log response data

        // Check response status and redirect if session URL exists
        if (response.status === 200 && response.data.session_url) {
          console.log("[useSubscription] Redirecting to Stripe Checkout..."); // Log redirect
          didRedirect = true; // Set flag before redirect
          window.location.href = response.data.session_url;
          return; // Explicit return after successful redirect start
        } else {
          // Handle cases where the backend returns OK but no URL (shouldn't normally happen)
          console.error(
            "[useSubscription] Payment API response missing session URL or non-200 status.",
            response.data
          );
          toast.error("Subscription Error", {
            description:
              "Could not initiate the payment process. Please try again.",
          });
        }
      } catch (error) {
        console.error("[useSubscription] Subscription request failed:", error); // Log caught error
        let errorMessage = "An unexpected error occurred. Please try again.";
        if (axios.isAxiosError(error)) {
          const axiosError = error as AxiosError<{ error?: string }>;
          errorMessage =
            axiosError.response?.data?.error ||
            axiosError.message ||
            errorMessage;
        }
        console.error(
          "[useSubscription] Error message for toast:",
          errorMessage
        ); // Log message shown to user
        toast.error("Subscription Error", {
          description: errorMessage,
        });
      } finally {
        console.log("[useSubscription] Finally block reached.", {
          didRedirect,
        }); // Log finally block
        // Only reset processing if redirect didn't happen
        if (!didRedirect) {
          setIsProcessing(false);
        }
      }
    },
    []
  ); // Empty dependency array as no external dependencies used in the function

  return { onSubscribe, isProcessing };
};
