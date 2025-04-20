"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

// Define form schema using Zod
const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  companyName: z
    .string()
    .min(2, { message: "Company name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  numberOfUsers: z.coerce // Coerce input to number
    .number({
      required_error: "Number of users is required",
      invalid_type_error: "Please enter a valid number",
    })
    .int()
    .positive({ message: "Number of users must be positive." }),
  message: z
    .string()
    .min(10, { message: "Message must be at least 10 characters." })
    .max(500, { message: "Message cannot exceed 500 characters." }),
});

type FormData = z.infer<typeof formSchema>;

const ContactSalesPage = () => {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      companyName: "",
      email: "",
      numberOfUsers: 10, // Default or leave empty
      message: "",
    },
  });

  // Placeholder submit handler
  const onSubmit = (data: FormData) => {
    console.log("Sales Contact Form Data:", data);
    // TODO: Implement actual API call to send form data
    form.reset(); // Reset form after submission
  };

  return (
    <div className="w-full pt-28 md:pt-36 pb-16 flex justify-center px-4">
      <div className="max-w-2xl w-full text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">
          Contact Sales
        </h1>
        <p className="text-lg text-neutral-400 mb-8 text-center">
          Interested in our Enterprise plan or have custom requirements? Fill
          out the form below, and our sales team will get in touch shortly.
        </p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Your Name"
                        {...field}
                        className="bg-neutral-900 border-neutral-700 placeholder:text-neutral-500"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="companyName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company Name</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Your Company"
                        {...field}
                        className="bg-neutral-900 border-neutral-700 placeholder:text-neutral-500"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Work Email</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="your.email@company.com"
                      {...field}
                      className="bg-neutral-900 border-neutral-700 placeholder:text-neutral-500"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="numberOfUsers"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Estimated Number of Users</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="e.g., 50"
                      {...field}
                      className="bg-neutral-900 border-neutral-700 placeholder:text-neutral-500"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Message</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Tell us about your needs..."
                      {...field}
                      className="resize-none bg-neutral-900 border-neutral-700 placeholder:text-neutral-500"
                      rows={5}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              className="w-full"
              disabled={form.formState.isSubmitting}
            >
              {form.formState.isSubmitting ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default ContactSalesPage;
