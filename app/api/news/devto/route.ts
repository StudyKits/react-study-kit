import { NextResponse } from "next/server";

const BASE_URL = "https://dev.to/api/articles";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") || "react";
  const page = searchParams.get("page") || "1";
  const perPage = "10";

  const url = `${BASE_URL}?tag=${encodeURIComponent(query)}&page=${page}&per_page=${perPage}`;

  try {
    const response = await fetch(url, {
      headers: {
        Accept: "application/vnd.forem.api-v1+json",
      },
    });
    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error("Invalid response from Dev.to API");
    }

    return NextResponse.json(
      data.map((article) => ({
        title: article.title,
        description: article.description,
        publishedAt: article.published_at,
        url: article.url,
        source: { name: "Dev.to" },
        tags: article.tag_list,
      })),
    );
  } catch (error) {
    console.error("Error fetching from Dev.to:", error);
    return NextResponse.json([]);
  }
}
