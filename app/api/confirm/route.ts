import { NextResponse } from "next/server";
import { confirmSubscriber } from "@/lib/newsletter";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const token = url.searchParams.get("token");
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? url.origin;

  if (!token) {
    return NextResponse.redirect(`${siteUrl}/confirmation?status=invalid`);
  }

  try {
    const confirmed = await confirmSubscriber(token);
    return NextResponse.redirect(`${siteUrl}/confirmation?status=${confirmed ? "confirmed" : "invalid"}`);
  } catch (error) {
    console.error("Confirmation request failed", error);
    return NextResponse.redirect(`${siteUrl}/confirmation?status=error`);
  }
}
