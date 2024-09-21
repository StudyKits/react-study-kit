import { NextResponse } from "next/server";

const BASE_URL = "https://api.github.com/repos";
const REPOS = ["facebook/react", "vercel/next.js", "remix-run/remix"];

export async function GET() {
  try {
    const releases = await Promise.all(
      REPOS.map(async (repo) => {
        const response = await fetch(`${BASE_URL}/${repo}/releases?per_page=3`);
        const data = await response.json();
        return data.map((release: any) => ({
          title: `${repo} ${release.tag_name} Released`,
          description: release.body,
          publishedAt: release.published_at,
          url: release.html_url,
          source: { name: "GitHub" },
          tags: [repo.split("/")[1], "release"],
        }));
      }),
    );

    return NextResponse.json(releases.flat());
  } catch (error) {
    console.error("Error fetching from GitHub:", error);
    return NextResponse.json([]);
  }
}
