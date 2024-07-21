import { Guide } from "@/lib/types";

export const guides: Guide[] = [
  {
    category: "Version Control",
    path: "version-control",
    sections: [
      {
        sectionTitle: "Git Fundamentals",
        pages: [
          { pageTitle: "Introduction to Git", path: "git" },
          { pageTitle: "Git Commands Cheat Sheet", path: "git-cheat-sheet" },
        ],
      },
      {
        sectionTitle: "Markdown Guide",
        pages: [{ pageTitle: "Markdown Syntax Cheat Sheet", path: "markdown" }],
      },
      {
        sectionTitle: "Collaboration",
        pages: [
          { pageTitle: "Creating Pull Requests", path: "pull-requests" },
          { pageTitle: "Performing Code Reviews", path: "code-reviews" },
        ],
      },
    ],
  },
  {
    category: "Career Development",
    path: "career-development",
    sections: [
      {
        sectionTitle: "Resume Writing",
        pages: [{ pageTitle: "Crafting an Effective Resume", path: "resume" }],
      },
      {
        sectionTitle: "Interview Preparation",
        pages: [{ pageTitle: "Interview Scheduling Tips", path: "scheduling" }],
      },
      {
        sectionTitle: "Professional Networking",
        pages: [{ pageTitle: "Leveraging LinkedIn", path: "linkedin" }],
      },
    ],
  },
  {
    category: "Project Management",
    path: "project-management",
    sections: [
      {
        sectionTitle: "Methodologies",
        pages: [
          { pageTitle: "Agile vs. Waterfall", path: "agile-vs-waterfall" },
        ],
      },
      {
        sectionTitle: "Ticket Management",
        pages: [
          {
            pageTitle: "Writing Effective Tickets",
            path: "creating-effective-tickets",
          },
        ],
      },
      {
        sectionTitle: "Meetings",
        pages: [
          {
            pageTitle: "Effective 1:1 Meetings",
            path: "effective-meetings-with-manager",
          },
        ],
      },
    ],
  },
  {
    category: "React Development",
    path: "react-development",
    sections: [
      {
        sectionTitle: "Introduction",
        pages: [{ pageTitle: "Overview of React", path: "react" }],
      },
      {
        sectionTitle: "Popular Libraries",
        pages: [
          {
            pageTitle: "Must-Know React Libraries",
            path: "popular-react-libraries",
          },
        ],
      },
      {
        sectionTitle: "Advanced Topics",
        pages: [
          {
            pageTitle: "Functional vs. Class Components",
            path: "functional-vs-class-components",
          },
          {
            pageTitle: "React Hooks",
            path: "hooks",
          },
          {
            pageTitle: "State Management in React",
            path: "state-management",
          },
        ],
      },
    ],
  },
];
