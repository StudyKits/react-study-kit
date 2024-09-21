import { NextResponse } from "next/server";

import { fetchRSS } from "@/lib/utils";

const RSS_FEEDS = [
  "https://reactjs.org/feed.xml",
  "https://nextjs.org/feed.xml",
];

export async function GET() {
  try {
    const feedItems = await Promise.all(RSS_FEEDS.map(fetchRSS));
    return NextResponse.json(feedItems.flat());
  } catch (error) {
    console.error("Error fetching RSS feeds:", error);
    return NextResponse.json([]);
  }
}
