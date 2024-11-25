import fs from "fs";
import path from "path";

import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";

const cheatSheetsDirectory = path.join(
  process.cwd(),
  "content/resources/cheat-sheets",
);

const guidesDirectory = path.join(process.cwd(), "content/resources/guides");

// Generic interface for both types
interface BaseFrontmatter {
  title: string;
  description: string;
  tags: string[];
  accessLevel?: string;
}

// Specific interfaces now extend the base
export interface CheatSheetFrontmatter extends BaseFrontmatter {}
export interface GuideFrontmatter extends BaseFrontmatter {}

// Generic content type
interface ContentItem<T extends BaseFrontmatter> {
  slug: string;
  frontmatter: T;
  content: React.ReactElement;
}

// Type aliases for cleaner usage
export type CheatSheet = ContentItem<CheatSheetFrontmatter>;
export type Guide = ContentItem<GuideFrontmatter>;

const rehypePrettyCodeOptions = {
  theme: "github-dark",
  onVisitLine(node: any) {
    if (node.children.length === 0) {
      node.children = [{ type: "text", value: " " }];
    }
  },
  onVisitHighlightedLine(node: any) {
    node.properties.className.push("highlighted");
  },
  onVisitHighlightedWord(node: any) {
    node.properties.className = ["word"];
  },
};

// Generic fetch function
async function getContentBySlug<T extends BaseFrontmatter>(
  slug: string,
  directory: string,
): Promise<ContentItem<T> | null> {
  try {
    const fullPath = path.join(directory, `${slug}.mdx`);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);

    const { frontmatter, content: mdxContent } = await compileMDX({
      source: content,
      options: {
        parseFrontmatter: true,
        mdxOptions: {
          rehypePlugins: [[rehypePrettyCode, rehypePrettyCodeOptions]],
        },
      },
    });

    return {
      slug,
      frontmatter: {
        title: data.title || frontmatter.title || "",
        description: data.description || frontmatter.description || "",
        tags: data.tags || frontmatter.tags || [],
        accessLevel: data.accessLevel || frontmatter.accessLevel || "free",
      } as T,
      content: mdxContent,
    };
  } catch (error) {
    console.error(`Error loading content ${slug}:`, error);
    return null;
  }
}

// Specific functions now use the generic one
export async function getCheatSheetBySlug(
  slug: string,
): Promise<CheatSheet | null> {
  return getContentBySlug<CheatSheetFrontmatter>(slug, cheatSheetsDirectory);
}

export async function getGuideBySlug(slug: string): Promise<Guide | null> {
  return getContentBySlug<GuideFrontmatter>(slug, guidesDirectory);
}

// Generic get all function
async function getAllContent<T extends BaseFrontmatter>(
  directory: string,
  getBySlug: (slug: string) => Promise<ContentItem<T> | null>,
): Promise<ContentItem<T>[]> {
  const fileNames = fs.readdirSync(directory);
  const allContent = await Promise.all(
    fileNames
      .filter((fileName) => fileName.endsWith(".mdx"))
      .map(async (fileName) => {
        const slug = fileName.replace(/\.mdx$/, "");
        return getBySlug(slug);
      }),
  );

  return allContent
    .filter((item): item is ContentItem<T> => item !== null)
    .sort((a, b) => {
      if (a.frontmatter.title < b.frontmatter.title) return -1;
      if (a.frontmatter.title > b.frontmatter.title) return 1;
      return 0;
    });
}

export async function getCheatSheets(): Promise<CheatSheet[]> {
  return getAllContent(cheatSheetsDirectory, getCheatSheetBySlug);
}

export async function getGuides(): Promise<Guide[]> {
  return getAllContent(guidesDirectory, getGuideBySlug);
}
