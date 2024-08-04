"use client";
import { useEffect } from "react";

import { useUser } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import { useFormState } from "react-dom";

import { Button } from "@/components/ui/button";

import { sendEmail } from "./resendActions";

export default function ResendPage() {
  const [sendEmailState, sendEmailAction] = useFormState(sendEmail, {
    error: null,
    success: false,
  });
  useEffect(() => {
    if (sendEmailState.success) {
      alert("Email sent!");
    }
    if (sendEmailState.error) {
      alert("Error sending email!");
    }
  }, [sendEmailState]);

  const { user } = useUser();
  if (user?.publicMetadata.rolePublic !== "admin") {
    redirect("/");
  }

  return (
    <form action={sendEmailAction} className="flex max-w-lg flex-col">
      <label htmlFor="name">Name</label>
      <input type="text" id="name" name="name" className="text-black" />
      <label htmlFor="email">Email</label>
      <input type="email" id="email" name="email" className="text-black" />
      <label htmlFor="message">Message</label>
      <textarea
        name="message"
        id="message"
        cols={30}
        rows={10}
        className="text-black"
      ></textarea>
      <Button type="submit">Send</Button>
    </form>
  );
}
