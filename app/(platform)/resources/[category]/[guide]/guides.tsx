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
  {
    category: "DevOps for Front-End",
    path: "devops-for-frontend",
    sections: [
      {
        sectionTitle: "CI/CD Fundamentals",
        pages: [
          { pageTitle: "Introduction to CI/CD", path: "intro-to-cicd" },
          { pageTitle: "Setting Up GitHub Actions", path: "github-actions" },
          { pageTitle: "Automated Testing in CI", path: "automated-testing" },
        ],
      },
      {
        sectionTitle: "Containerization",
        pages: [
          {
            pageTitle: "Docker for Front-End Projects",
            path: "docker-frontend",
          },
          {
            pageTitle: "Kubernetes Basics for FE Devs",
            path: "kubernetes-basics",
          },
        ],
      },
      {
        sectionTitle: "Cloud Deployment",
        pages: [
          { pageTitle: "Deploying to Vercel", path: "vercel-deployment" },
          { pageTitle: "AWS Amplify for React Apps", path: "aws-amplify" },
          { pageTitle: "Netlify and JAMstack", path: "netlify-jamstack" },
        ],
      },
      {
        sectionTitle: "Performance Monitoring",
        pages: [
          { pageTitle: "Implementing Logging", path: "logging" },
          {
            pageTitle: "Error Tracking with Sentry",
            path: "sentry-integration",
          },
          {
            pageTitle: "Performance Monitoring Tools",
            path: "performance-monitoring",
          },
        ],
      },
      {
        sectionTitle: "Infrastructure as Code",
        pages: [
          { pageTitle: "Intro to Terraform", path: "terraform-basics" },
          {
            pageTitle: "Managing DNS with Route53",
            path: "route53-management",
          },
        ],
      },
      {
        sectionTitle: "Security Best Practices",
        pages: [
          { pageTitle: "HTTPS and SSL/TLS", path: "https-ssl-tls" },
          {
            pageTitle: "Managing Secrets in CI/CD",
            path: "secrets-management",
          },
          {
            pageTitle: "Security Headers for Web Apps",
            path: "security-headers",
          },
        ],
      },
    ],
  },
];
