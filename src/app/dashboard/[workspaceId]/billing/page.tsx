// Add this export to force dynamic rendering and bypass cache
export const dynamic = "force-dynamic";

import {
  getPaymentInfo,
  cancelSubscription,
  getPaymentHistory,
} from "@/actions/user";
import { Button } from "@/components/ui/button";
import { redirect } from "next/navigation";
import React from "react";
import InAppPricingSection from "@/components/billing/InAppPricingSection";
// Import necessary Shadcn UI components
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge"; // For plan badge
// Import Table components
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ExternalLink } from "lucide-react"; // For invoice link icon
import { cn } from "@/lib/utils";

type Props = {};

// Helper function for formatting date
const formatDate = (timestamp: number) => {
  return new Date(timestamp * 1000).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

// Helper function for formatting currency
const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount / 100); // Amount is in cents
};

const BillingPage = async (props: Props) => {
  // Fetch payment info and history concurrently
  const [paymentInfoResult, paymentHistoryResult] = await Promise.all([
    getPaymentInfo(),
    getPaymentHistory(),
  ]);

  const plan = paymentInfoResult?.data?.subscription?.plan ?? "FREE";
  const price = plan === "PRO" ? 19 : 0;
  const paymentHistory = paymentHistoryResult?.data ?? [];

  // Note: handleCancelSubscription cannot be defined inside the Server Component
  // directly if it needs to close over component scope or use hooks.
  // It's defined as a standalone Server Action.
  const handleCancelSubscriptionAction = async () => {
    "use server";
    const response = await cancelSubscription();
    // TODO: Add toast notification for success/failure
    if (response.status === 200) {
      // Redirecting might cause hydration errors if state isn't managed carefully.
      // Consider updating UI state instead or using a client component for the form.
      redirect("/dashboard"); // Keep redirect for now
    } else {
      console.error("Failed to cancel subscription:", response);
      // Handle error state in UI, maybe with a toast
    }
  };

  return (
    <div className="space-y-12 p-4 md:p-6 lg:p-8">
      {/* Section 1: Current Plan & Cancellation */}
      <Card className="overflow-hidden bg-neutral-900 border border-neutral-800">
        <CardHeader className="bg-neutral-800/50 p-6">
          <CardTitle className="text-2xl text-white">Current Plan</CardTitle>
          <CardDescription className="text-neutral-400">
            Manage your subscription details.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                {plan === "PRO" ? "Pro Plan" : "Free Plan"}
                <Badge
                  variant={plan === "PRO" ? "default" : "secondary"}
                  className={
                    plan === "PRO"
                      ? "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                      : "bg-neutral-700 text-neutral-300 border border-neutral-600"
                  }
                >
                  {plan}
                </Badge>
              </h3>
              <p className="text-neutral-400">
                You are currently on the {plan.toLowerCase()} tier.
              </p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-white">${price}/Month</p>
              {/* Optionally add yearly price if applicable */}
            </div>
          </div>
          <Separator className="bg-neutral-700 my-4" />
          <div>
            <h4 className="text-lg font-medium text-white mb-2">
              Cancel Subscription
            </h4>
            <p className="text-sm text-neutral-400 mb-4">
              Cancelling your subscription will downgrade you to the Free plan
              at the end of your current billing cycle.
            </p>
            {plan !== "FREE" && (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive">Cancel Subscription</Button>
                </AlertDialogTrigger>
                <AlertDialogContent className="bg-neutral-900 border-neutral-800 text-white">
                  <AlertDialogHeader>
                    <AlertDialogTitle>
                      Are you absolutely sure?
                    </AlertDialogTitle>
                    <AlertDialogDescription className="text-neutral-400">
                      This action cannot be undone. This will cancel your Pro
                      plan and remove access to premium features at the end of
                      your billing period.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel className="text-neutral-300 border-neutral-700 hover:bg-neutral-800">
                      Keep Plan
                    </AlertDialogCancel>
                    {/* Use a form to trigger the Server Action */}
                    <form
                      action={handleCancelSubscriptionAction}
                      className="inline"
                    >
                      <AlertDialogAction
                        type="submit"
                        className="bg-red-600 hover:bg-red-700 text-white"
                      >
                        Confirm Cancellation
                      </AlertDialogAction>
                    </form>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
            {plan === "FREE" && (
              <p className="text-sm text-neutral-500">
                You are currently on the Free plan. Upgrade below!
              </p>
            )}
          </div>
        </CardContent>
        {/* Optional CardFooter */}
      </Card>

      {/* Section 2: Payment History */}
      <Card className="overflow-hidden bg-neutral-900 border border-neutral-800">
        <CardHeader className="bg-neutral-800/50 p-6">
          <CardTitle className="text-2xl text-white">Payment History</CardTitle>
          <CardDescription className="text-neutral-400">
            View your past invoices and charges.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          {" "}
          {/* Remove padding for full-width table */}
          <Table>
            {paymentHistory.length === 0 && (
              <TableCaption className="py-8 text-neutral-500">
                No payment history found.
              </TableCaption>
            )}
            <TableHeader>
              <TableRow className="border-neutral-800 hover:bg-neutral-800/50">
                <TableHead className="w-[150px] text-neutral-300">
                  Date
                </TableHead>
                <TableHead className="text-neutral-300">Amount</TableHead>
                <TableHead className="text-neutral-300">Status</TableHead>
                <TableHead className="text-right text-neutral-300">
                  Invoice
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paymentHistory.map((item: any) => (
                <TableRow
                  key={item.id}
                  className="border-neutral-800 hover:bg-neutral-800/50"
                >
                  <TableCell className="font-medium text-neutral-300">
                    {formatDate(item.date)}
                  </TableCell>
                  <TableCell className="text-neutral-300">
                    {formatCurrency(item.amount)}
                  </TableCell>
                  <TableCell className="capitalize text-neutral-300">
                    <Badge
                      variant={"secondary"}
                      className={cn(
                        "border",
                        item.status === "paid" &&
                          "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
                        item.status === "open" &&
                          "bg-amber-500/20 text-amber-300 border-amber-500/30",
                        item.status !== "paid" &&
                          item.status !== "open" &&
                          "bg-neutral-700 text-neutral-300 border-neutral-600"
                      )}
                    >
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {item.invoiceUrl ? (
                      <Button
                        variant="outline"
                        size="sm"
                        asChild
                        className="border-neutral-700 text-neutral-300 hover:bg-neutral-800 hover:text-white"
                      >
                        <a
                          href={item.invoiceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          View Invoice
                          <ExternalLink className="ml-2 h-3 w-3" />
                        </a>
                      </Button>
                    ) : (
                      <span className="text-xs text-neutral-500">N/A</span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Section 3: Upgrade Plan */}
      <div className="mt-16">
        {/* Passing current plan to potentially disable it in the pricing section */}
        <InAppPricingSection />
      </div>
    </div>
  );
};

export default BillingPage;
