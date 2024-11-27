"use client";

import { usePathname } from "next/navigation";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const breadcrumbNameMap: { [key: string]: string } = {
  "/resources/cheat-sheets": "Cheat Sheets",
  "/resources/guides": "Guides",
  "/library": "Library",
  "/library/html": "HTML",
  "/library/css": "CSS",
  "/library/javascript": "JavaScript",
  "/library/typescript": "TypeScript",
  "/library/react": "React",
  "/challenges": "Challenges",
};

const libraryTopics = ["html", "css", "javascript", "typescript", "react"];

function capitalizeFirstLetter(string: string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

function toTitleCase(str: string) {
  return str.split("-").map(capitalizeFirstLetter).join(" ");
}

export default function AppBreadcrumbs() {
  const pathname = usePathname();
  const pathSegments = pathname.split("/").filter((segment) => segment !== "");

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {pathname !== "/dashboard" && (
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
        )}
        {pathSegments.map((segment, index) => {
          const href = `/${pathSegments.slice(0, index + 1).join("/")}`;
          const isLast = index === pathSegments.length - 1;

          let displayName;
          if (breadcrumbNameMap[href]) {
            displayName = breadcrumbNameMap[href];
          } else if (
            href.startsWith("/library/") &&
            libraryTopics.includes(pathSegments[1])
          ) {
            if (index === 1) {
              displayName =
                breadcrumbNameMap[`/library/${pathSegments[1]}`] ||
                toTitleCase(pathSegments[1]);
            } else {
              displayName = toTitleCase(segment);
            }
          } else {
            displayName = toTitleCase(segment);
          }

          return (
            <BreadcrumbItem key={href}>
              <BreadcrumbSeparator />
              {isLast ? (
                <BreadcrumbPage>{displayName}</BreadcrumbPage>
              ) : (
                <BreadcrumbLink href={href}>{displayName}</BreadcrumbLink>
              )}
            </BreadcrumbItem>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
