import { NextResponse } from "next/server";
import {
  createConfirmationToken,
  savePendingSubscriber,
  sendEmail,
} from "@/lib/newsletter";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";

  if (!emailPattern.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  try {
    const confirmToken = createConfirmationToken();
    const subscriber = await savePendingSubscriber(email, confirmToken);

    if (subscriber.status !== "confirmed") {
      const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? new URL(request.url).origin;
      await sendEmail({
        to: email,
        subject: "Confirm your Lunex Journal subscription",
        html: `<p>Thanks for subscribing to the Lunex Journal.</p><p><a href="${siteUrl}/api/confirm?token=${confirmToken}">Confirm your subscription</a></p><p>If you did not request this, you can ignore this email.</p>`,
      });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Subscription request failed", error);
    return NextResponse.json({ error: "Subscriptions are temporarily unavailable." }, { status: 503 });
  }
}
