"use client";

import { useEffect, useState } from "react";

import { Link } from "lucide-react";

interface TOCItem {
  id: string;
  text: string;
  level: number;
}

export default function TableOfContents() {
  const [toc, setToc] = useState<TOCItem[]>([]);

  useEffect(() => {
    const headings = document.querySelectorAll("h2, h3, h4");
    const tocItems: TOCItem[] = Array.from(headings).map((heading) => ({
      id: heading.id,
      text: heading.textContent || "",
      level: parseInt(heading.tagName[1]),
    }));
    setToc(tocItems);
  }, []);

  return (
    <nav className="rounded-lg border border-border bg-background p-4 shadow-md">
      <h2 className="mb-4 flex items-center text-lg font-semibold text-foreground">
        <Link className="mr-2 h-4 w-4" />
        Table of Contents
      </h2>
      <ul className="space-y-2">
        {toc.map((item) => (
          <li key={item.id} className={`pl-${(item.level - 2) * 4}`}>
            <a
              href={`#${item.id}`}
              className="text-sm text-primary hover:text-primary/80 hover:underline"
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
