import { Resend } from "resend";
import { NextResponse } from "next/server";
import * as z from "zod";

// Initialize Resend with API key from environment variables
const resend = new Resend(process.env.RESEND_API_KEY);

// Replicate the Zod schema from the frontend for validation
const formSchema = z.object({
  name: z.string().min(2),
  companyName: z.string().min(2),
  email: z.string().email(),
  numberOfUsers: z.coerce.number().int().positive(),
  message: z.string().min(10).max(500),
});

// Define the structure of the expected request body
interface RequestBody {
  name: string;
  companyName: string;
  email: string;
  numberOfUsers: number;
  message: string;
}

export async function POST(request: Request) {
  try {
    const body: RequestBody = await request.json();

    // Validate the request body against the schema
    const validationResult = formSchema.safeParse(body);

    if (!validationResult.success) {
      console.error("Validation Error:", validationResult.error.errors);
      return NextResponse.json(
        { error: "Invalid form data.", details: validationResult.error.errors },
        { status: 400 }
      );
    }

    const { name, companyName, email, numberOfUsers, message } =
      validationResult.data;

    // Replace with your actual recipient email address(es)
    const recipientEmail =
      process.env.SALES_RECIPIENT_EMAIL || "sales@actlify.io";
    // Recommended: Use a verified domain sender like 'noreply@actlify.io' or 'sales@actlify.io'
    const fromEmail = process.env.RESEND_FROM_EMAIL || "noreply@actlify.io";

    // Send the email using Resend
    const { data, error } = await resend.emails.send({
      from: `Actlify Sales <${fromEmail}>`, // Sender name and email
      to: [recipientEmail], // Your sales team's email
      replyTo: email, // Corrected property name
      subject: `New Sales Inquiry from ${companyName}`,
      // Use text or build HTML/React component for email body
      text: `Name: ${name}\nCompany: ${companyName}\nEmail: ${email}\nUsers: ${numberOfUsers}\n\nMessage:\n${message}`,
      // Example using a simple HTML structure:
      // html: `
      //   <p><strong>Name:</strong> ${name}</p>
      //   <p><strong>Company:</strong> ${companyName}</p>
      //   <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
      //   <p><strong>Estimated Users:</strong> ${numberOfUsers}</p>
      //   <hr>
      //   <p><strong>Message:</strong></p>
      //   <p>${message.replace(/\n/g, '<br>')}</p>
      // `,
    });

    if (error) {
      console.error("Resend Error:", error);
      return NextResponse.json(
        { error: "Failed to send message.", details: error.message },
        { status: 500 }
      );
    }

    console.log("Email sent successfully:", data);
    return NextResponse.json({
      message: "Message sent successfully!",
      emailId: data?.id,
    });
  } catch (e: any) {
    console.error("API Route Error:", e);
    // Handle JSON parsing errors or other unexpected errors
    if (e instanceof SyntaxError) {
      return NextResponse.json(
        { error: "Invalid JSON format." },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "An unexpected error occurred.", details: e.message },
      { status: 500 }
    );
  }
}
