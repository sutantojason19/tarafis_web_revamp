import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  try {
    const { name, email, subject, content } = await req.json();

    if (!name || !email || !content) {
      return new Response(
        JSON.stringify({ message: "Missing required fields" }),
        { status: 400 }
      );
    }

    await resend.emails.send({
      from: "Website Contact <onboarding@resend.dev>",
      to: ["sutantojason1999@gmail.com"], 
      reply_to: email,
      subject: subject || "New Contact Form Submission",
      html: `
        <h3>New Message</h3>
        <p><strong>Name: </strong>${name}</p>
        <p><strong>Email: </strong>${email}</p>
        <p><strong>Message:</strong></p>
        <p>${content}</p>
      `,
    });
    return new Response(
      JSON.stringify({ success: true }),
      { status: 200 }
    );
  } catch (err) {
    console.error(err);
    return new Response(
      JSON.stringify({ message: "Failed to send email" }),
      { status: 500 }
    );
  }
}
