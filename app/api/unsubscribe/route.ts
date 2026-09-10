import { NextResponse } from "next/server";
import { unsubscribeSubscriber } from "@/lib/newsletter";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const token = url.searchParams.get("token");
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? url.origin;

  if (!token) {
    return NextResponse.redirect(`${siteUrl}/unsubscribed?status=invalid`);
  }

  try {
    const unsubscribed = await unsubscribeSubscriber(token);
    return NextResponse.redirect(`${siteUrl}/unsubscribed?status=${unsubscribed ? "done" : "invalid"}`);
  } catch (error) {
    console.error("Unsubscribe request failed", error);
    return NextResponse.redirect(`${siteUrl}/unsubscribed?status=error`);
  }
}
