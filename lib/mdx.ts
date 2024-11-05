import fs from "fs";
import path from "path";

import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";

const cheatSheetsDirectory = path.join(process.cwd(), "content/cheat-sheets");

export interface CheatSheetFrontmatter {
  title: string;
  description: string;
  tags: string[];
}

export interface CheatSheet {
  slug: string;
  frontmatter: CheatSheetFrontmatter;
  content: React.ReactElement;
}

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

export async function getCheatSheetBySlug(
  slug: string,
): Promise<CheatSheet | null> {
  try {
    const fullPath = path.join(cheatSheetsDirectory, `${slug}.mdx`);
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
      },
      content: mdxContent,
    };
  } catch (error) {
    console.error(`Error loading cheat sheet ${slug}:`, error);
    return null;
  }
}

export async function getCheatSheets(): Promise<CheatSheet[]> {
  const fileNames = fs.readdirSync(cheatSheetsDirectory);
  const allCheatSheetsData = await Promise.all(
    fileNames
      .filter((fileName) => fileName.endsWith(".mdx"))
      .map(async (fileName) => {
        const slug = fileName.replace(/\.mdx$/, "");
        return getCheatSheetBySlug(slug);
      }),
  );

  return allCheatSheetsData
    .filter((cheatSheet): cheatSheet is CheatSheet => cheatSheet !== null)
    .sort((a, b) => {
      if (a.frontmatter.title < b.frontmatter.title) return -1;
      if (a.frontmatter.title > b.frontmatter.title) return 1;
      return 0;
    });
}
