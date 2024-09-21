import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") || "";
  const page = parseInt(searchParams.get("page") || "1");
  const perPage = 9;

  // Get the protocol and host from the request headers
  const protocol = request.headers.get("x-forwarded-proto") || "http";
  const host = request.headers.get("host") || "";
  const origin = `${protocol}://${host}`;

  try {
    const [devtoNews] = await Promise.all([
      fetch(`${origin}/api/news/devto?q=${query}`).then((res) => res.json()),
    ]);

    let allNews = [...devtoNews];

    // Filter by query if provided
    if (query) {
      allNews = allNews.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.tags.some((tag: string) =>
            tag.toLowerCase().includes(query.toLowerCase()),
          ),
      );
    }

    // Sort by date
    allNews.sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );

    // Paginate
    const startIndex = (page - 1) * perPage;
    const paginatedNews = allNews.slice(startIndex, startIndex + perPage);

    return NextResponse.json({
      articles: paginatedNews,
      totalPages: Math.ceil(allNews.length / perPage),
    });
  } catch (error) {
    console.error("Error fetching news:", error);
    return NextResponse.json(
      { error: "Failed to fetch news" },
      { status: 500 },
    );
  }
}
