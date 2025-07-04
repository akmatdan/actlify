import { Resend } from "resend";
import { NextResponse } from "next/server";
import * as z from "zod";

const resend = new Resend(process.env.RESEND_API_KEY);

const formSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().optional(),
  reason: z.string().optional(),
  readyToPay: z.boolean(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validationResult = formSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        { error: "Invalid form data.", details: validationResult.error.errors },
        { status: 400 }
      );
    }

    const { name, email, company, reason, readyToPay } = validationResult.data;
    const recipientEmail =
      process.env.BETA_RECIPIENT_EMAIL || "sales@actlify.io";
    const fromEmail = process.env.RESEND_FROM_EMAIL || "noreply@actlify.io";

    const { data, error } = await resend.emails.send({
      from: `Actlify Beta <${fromEmail}>`,
      to: [recipientEmail],
      replyTo: email,
      subject: `New Beta Access Request from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nCompany: ${company || "-"}\nReason: ${reason || "-"}\nReady to pay for lifetime access: ${readyToPay ? "Yes" : "No"}`,
    });

    if (error) {
      return NextResponse.json(
        { error: "Failed to send message." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: "Request sent successfully!",
      emailId: data?.id,
    });
  } catch (e: any) {
    return NextResponse.json(
      { error: "An unexpected error occurred.", details: e.message },
      { status: 500 }
    );
  }
}
