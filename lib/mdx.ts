import fs from "fs/promises";
import path from "path";

import matter from "gray-matter";
import { serialize } from "next-mdx-remote/serialize";

export interface CheatSheetFrontmatter {
  title: string;
  description: string;
  tags: string[];
  [key: string]: any; // Allow for additional frontmatter fields
}

export interface CheatSheet {
  slug: string;
  frontmatter: CheatSheetFrontmatter;
  content: any; // The type returned by serialize
  rawContent: string;
}

const root = process.cwd();

export async function getCheatSheetBySlug(
  slug: string,
): Promise<CheatSheet | null> {
  const filePath = path.join(root, "content/cheat-sheets", `${slug}.mdx`);

  try {
    const fileContents = await fs.readFile(filePath, "utf8");
    const { data, content } = matter(fileContents);
    const mdxSource = await serialize(content, {
      mdxOptions: {
        remarkPlugins: [],
        rehypePlugins: [],
      },
      scope: data,
    });

    const frontmatter: CheatSheetFrontmatter = {
      title: data.title || "Untitled",
      description: data.description || "",
      tags: data.tags || [],
      ...data, // Include any additional frontmatter fields
    };

    return {
      slug,
      frontmatter,
      content: mdxSource,
      rawContent: fileContents,
    };
  } catch (error) {
    console.error(`Error loading cheat sheet: ${slug}`, error);
    return null;
  }
}

export async function getCheatSheets(): Promise<CheatSheet[]> {
  const cheatSheetsDirectory = path.join(root, "content/cheat-sheets");

  try {
    const filenames = await fs.readdir(cheatSheetsDirectory);
    const cheatSheets = await Promise.all(
      filenames
        .filter((filename) => filename.endsWith(".mdx"))
        .map(async (filename) => {
          const slug = filename.replace(/\.mdx$/, "");
          const cheatSheet = await getCheatSheetBySlug(slug);
          return cheatSheet;
        }),
    );

    return cheatSheets.filter(
      (cheatSheet): cheatSheet is CheatSheet => cheatSheet !== null,
    );
  } catch (error) {
    console.error("Error loading cheat sheets", error);
    return [];
  }
}
