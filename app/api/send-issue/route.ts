import { NextResponse } from "next/server";
import { getHighlightArticle } from "@/lib/content";
import { getConfirmedSubscribers, sendEmail } from "@/lib/newsletter";

export async function POST(request: Request) {
  const expectedSecret = process.env.NEWSLETTER_SEND_SECRET;
  const suppliedSecret = request.headers.get("x-newsletter-secret");

  if (!expectedSecret || suppliedSecret !== expectedSecret) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const issue = getHighlightArticle();
    const subscribers = await getConfirmedSubscribers();
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? new URL(request.url).origin;

    for (const subscriber of subscribers) {
      await sendEmail({
        to: subscriber.email,
        subject: issue.title,
        html: `<p>${issue.deck}</p><p><a href="${siteUrl}/article/${issue.slug}">Read the full story</a></p><p><a href="${siteUrl}/api/unsubscribe?token=${subscriber.confirm_token}">Unsubscribe</a></p>`,
      });
    }

    return NextResponse.json({ sent: subscribers.length, issue: issue.slug });
  } catch (error) {
    console.error("Issue send failed", error);
    return NextResponse.json({ error: "The issue could not be sent." }, { status: 503 });
  }
}
