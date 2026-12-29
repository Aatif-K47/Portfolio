"use server";

import React from "react";
import { Resend } from "resend";
import { validateString } from "@/lib/utils";
import ContactFormEmail from "@/email/contact-form-email";

// Shown to visitors. The real cause is logged on the server only.
const SEND_FAILED =
  "Your message could not be sent. Please email me directly instead.";

export const sendEmail = async (formData: FormData) => {
  const senderEmail = formData.get("senderEmail");
  const message = formData.get("message");

  // simple server-side validation
  if (!validateString(senderEmail, 500)) {
    return {
      error: "Invalid sender email",
    };
  }
  if (!validateString(message, 5000)) {
    return {
      error: "Invalid message",
    };
  }

  try {
    // Created here because the constructor throws when the API key is missing.
    const resend = new Resend(process.env.RESEND_API_KEY);

    // Resend returns API failures in `error` instead of throwing.
    const { data, error } = await resend.emails.send({
      from: "Contact Form <onboarding@resend.dev>",
      to: "aatifkhanpk98@gmail.com",
      subject: "Message from contact form",
      replyTo: senderEmail,
      react: React.createElement(ContactFormEmail, {
        message: message,
        senderEmail: senderEmail,
      }),
    });

    if (error) {
      console.error("Contact form email failed:", error);
      return { error: SEND_FAILED };
    }

    return { data };
  } catch (error: unknown) {
    console.error("Contact form email failed:", error);
    return { error: SEND_FAILED };
  }
};
