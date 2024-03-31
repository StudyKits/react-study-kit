import * as React from "react";

import { Resend } from "resend";

import { EmailTemplate } from "../../../components/email-template";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST() {
  try {
    console.log("hi");
    const { data, error } = await resend.emails.send({
      from: "ReactStudyKit <support@reactstudykit.com>",
      to: ["hemesh.v.patel@gmail.com"],
      subject: "ReactStudyKit Subject line",
      react: EmailTemplate({ firstName: "Zooey" }) as React.ReactElement,
    });

    if (error) {
      return Response.json({ error });
    }

    return Response.json({ data });
  } catch (error) {
    return Response.json({ error });
  }
}
