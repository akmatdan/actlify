import { getPaymentInfo, cancelSubscription } from "@/actions/user";
import { Button } from "@/components/ui/button";
import { redirect } from "next/navigation";
import React from "react";
import InAppPricingSection from "@/components/billing/InAppPricingSection";

type Props = {};

const BillingPage = async (props: Props) => {
  const payment = await getPaymentInfo();

  const handleCancelSubscription = async () => {
    "use server";
    const response = await cancelSubscription();
    if (response.status === 200) {
      redirect("/dashboard");
    }
  };

  return (
    <>
      <div className=" flex flex-col gap-y-8 p-5 rounded-xl">
        <div>
          <h2 className="text-2xl">Current Plan</h2>
          <p className="text-[#9D9D9D]">Your Payment Histroy</p>
        </div>
        <div>
          <h2 className="text-2xl">
            ${payment?.data?.subscription?.plan === "PRO" ? "20" : "0"}/Month
          </h2>
          <p className="text-[#9D9D9D]">{payment?.data?.subscription?.plan}</p>
        </div>
        <div>
          <form action={handleCancelSubscription}>
            <Button variant={"destructive"} type="submit">
              Cancel Subscription
            </Button>
          </form>
        </div>
      </div>
      <div className="mt-16">
        <InAppPricingSection />
      </div>
    </>
  );
};

export default BillingPage;
