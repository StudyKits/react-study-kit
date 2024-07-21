import { redirect } from "next/navigation";

// Only for redirecting user if they type /resources

export async function generateStaticParams() {
  const resourceSlugs = [
    "version-control",
    "career-development",
    "project-management",
    "react-development",
  ];

  return resourceSlugs.map((resource) => ({
    slug: resource,
  }));
}

export default async function ResourcesPage() {
  redirect("/resources/version-control/git");
}
