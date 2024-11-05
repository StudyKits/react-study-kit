import { NextRequest, NextResponse } from "next/server";

// Define the NewsArticle type to ensure consistency in the fetched articles
interface NewsArticle {
  title: string;
  description: string;
  publishedAt: string;
  url: string;
  source: {
    name: string;
  };
  tags: string[];
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query: string = searchParams.get("q") || "";
  const page: number = parseInt(searchParams.get("page") || "1");
  const perPage: number = 9;

  // Get the protocol and host from the request headers
  const protocol: string = request.headers.get("x-forwarded-proto") || "http";
  const host: string = request.headers.get("host") || "";
  const origin: string = `${protocol}://${host}`;

  try {
    // Fetch news from dev.to API or the internal news fetching route
    const [devtoNews]: [NewsArticle[]] = await Promise.all([
      fetch(`${origin}/api/news/devto?q=${query}`).then((res) => res.json()),
    ]);

    console.log("Dev.to API response:", devtoNews); // Inspect raw response

    let allNews: NewsArticle[] = [...devtoNews];

    // Define category mappings for multiple search terms
    const categoryToQuery: Record<string, string[]> = {
      Next: ["nextjs", "next.js", "next"],
      React: ["react"],
      JavaScript: ["javascript", "js"],
      // Add other categories here as needed
    };

    // Use the category or search query for filtering
    if (query) {
      const selectedQueries: string[] = categoryToQuery[query] || [
        query.toLowerCase(),
      ];

      allNews = allNews.filter((item: NewsArticle) =>
        selectedQueries.some(
          (q: string) =>
            item.title.toLowerCase().includes(q.toLowerCase()) ||
            item.tags.some((tag: string) =>
              tag.toLowerCase().includes(q.toLowerCase()),
            ),
        ),
      );
    }

    // Sort by date
    allNews.sort(
      (a: NewsArticle, b: NewsArticle) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );

    // Paginate
    const startIndex: number = (page - 1) * perPage;
    const paginatedNews: NewsArticle[] = allNews.slice(
      startIndex,
      startIndex + perPage,
    );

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
