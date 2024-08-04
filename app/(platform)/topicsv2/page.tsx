import { redirect } from "next/navigation";

// Only for redirecting user if they type /topics

export async function generateStaticParams() {
  const topicSlugs = ["react", "html", "css", "javascript", "typescript"];

  return topicSlugs.map((topic) => ({
    slug: topic,
  }));
}

export default async function TopicsPage() {
  redirect("/topicsv2/react");
}
