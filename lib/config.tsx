import { FaDiscord } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa6";

import { Icons } from "@/components/icons";

export const BLUR_FADE_DELAY = 0.15;

export const siteConfig = {
  name: "ReactStudyKit",
  description: "A learning platform for React developers",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:4000",
  keywords: [
    "Next.js",
    "React",
    "JavaScript",
    "ReactStudyKit",
    "Study",
    "CSS",
    "HTML",
    "Tailwind",
    "Tailwind CSS",
    "Flashcards",
    "Games",
    "Puzzles",
    "Community",
    "Resources",
    "Guides",
    "Frontend Engineer",
    "Resources",
    "Developer",
    "Engineer",
    "Web developer",
  ],
  links: {
    email: "support@reactstudykit.com",
    twitter: "https://twitter.com/reactstudykit",
    discord: "https://discord.gg/AHDhwdawz5",
  },
  header: [
    {
      trigger: "Practical Tools",
      content: {
        main: {
          icon: <Icons.logo className="h-6 w-6" />,
          title: "Complete React Learning Suite",
          description: "All the tools you need to excel in React development.",
          href: "/",
        },
        items: [
          {
            href: "/challenges",
            title: "Interactive Code Editor",
            description:
              "Practice React with immediate feedback on your solutions.",
          },
          {
            href: "/flashcards",
            title: "Custom Flashcard Decks",
            description:
              "Master React concepts with customizable study materials.",
          },
          {
            href: "/flashcards",
            title: "Community Collaboration",
            description:
              "Share decks and learn together with fellow developers. (Coming Soon)",
          },
        ],
      },
    },
    {
      trigger: "Cheat Sheets",
      content: {
        items: [
          {
            title: "HTML",
            href: "/resources/cheat-sheets/html",
            description:
              "Essential HTML elements, semantic markup, and document structure.",
          },
          {
            title: "CSS Flexbox",
            href: "/resources/cheat-sheets/css-flexbox",
            description:
              "Complete guide to Flexbox layout properties and patterns.",
          },
          {
            title: "Tailwind CSS",
            href: "/resources/cheat-sheets/tailwind-css-basics",
            description:
              "Core Tailwind utility classes for layout, spacing, and typography.",
          },
          {
            title: "TypeScript Basics",
            href: "/resources/cheat-sheets/typescript-basics",
            description:
              "Fundamental TypeScript types, interfaces, and functions.",
          },
          {
            title: "React Hooks",
            href: "/resources/cheat-sheets/react-hooks",
            description:
              "Quick reference for built-in React hooks and custom hooks.",
          },
          {
            title: "TypeScript Compiler",
            href: "/resources/cheat-sheets/typescript-compiler-options",
            description:
              "Common TypeScript compiler options and configurations.",
          },
        ],
      },
    },
    {
      trigger: "Guides",
      content: {
        items: [
          {
            title: "JavaScript ES6",
            href: "/resources/guides/javascript-es6-features",
            description:
              "Modern JavaScript features including destructuring, promises, and classes.",
          },
          {
            title: "React Router",
            href: "/resources/guides/react-router",
            description: "Complete guide to routing in React applications.",
          },
          {
            title: "React Redux",
            href: "/resources/guides/react-redux",
            description:
              "State management patterns with Redux and React-Redux.",
          },
          {
            title: "React Testing",
            href: "/resources/guides/react-testing",
            description:
              "Testing React components with Jest and Testing Library.",
          },
          {
            title: "Next.js",
            href: "/resources/guides/nextjs",
            description: "Building full-stack React applications with Next.js.",
          },
          {
            title: "TypeScript React",
            href: "/resources/guides/typescript-react",
            description: "Using TypeScript with React components and hooks.",
          },
        ],
      },
    },
    {
      href: "/trends",
      label: "Trends",
    },
  ],
  pricing: [
    {
      name: "Monthly plan",
      href: "#",
      price: "$19",
      devPriceId: "price_1QNlcYDDPbCyuAiHbvgpWN4Z",
      period: "month",
      billed: "$19 billed monthly",
      features: [
        "Full Access to All Features",
        "Interactive Code Challenges",
        "Custom Flashcard System",
        "Discord Community Access",
        "Progress Analytics",
      ],
      description: "Perfect for the casual learner",
      buttonText: "Subscribe",
      isPopular: false,
    },
    {
      name: "Quarterly plan",
      href: "#",
      price: "$14",
      devPriceId: "price_1QNlcwDDPbCyuAiHHUbeJHJj",
      period: "month",
      billed: "$42 billed quarterly",
      features: [
        "Save $5 per month ($60 savings)",
        "Interactive Code Challenges",
        "Custom Flashcard System",
        "Discord Community Access",
        "Progress Analytics",
      ],
      description: "Best value for dedicated learners",
      buttonText: "Subscribe",
      isPopular: true,
    },
    {
      name: "Yearly plan",
      href: "#",
      price: "$9",
      devPriceId: "price_1QNldMDDPbCyuAiHMm0XQq1H",
      period: "month",
      billed: "$99 billed yearly",
      features: [
        "Save $10 per month ($120 savings)",
        "Interactive Code Challenges",
        "Custom Flashcard System",
        "Discord Community Access",
        "Progress Analytics",
      ],
      description: "For the long-term learner",
      buttonText: "Subscribe",
      isPopular: false,
    },
  ],
  faqs: [
    {
      question: "What is ReactStudyKit?",
      answer: (
        <span>
          ReactStudyKit is a comprehensive learning platform designed for React
          developers of all skill levels. We provide practical, real-world
          challenges through interactive tools including flashcards, custom
          decks, an interactive playground, and engaging bug-finding games.
        </span>
      ),
    },
    {
      question: "How is ReactStudyKit different from other learning platforms?",
      answer: (
        <span>
          ReactStudyKit focuses on practical, hands-on learning with real-world
          scenarios that developers encounter in their daily work. Our unique
          features include customizable flashcard decks, an interactive code
          playground, and coding games. We emphasize building features that
          you&apos;ll actually use in professional development roles.
        </span>
      ),
    },
    {
      question:
        "Do I need to be an experienced developer to use ReactStudyKit?",
      answer: (
        <span>
          Not at all! ReactStudyKit caters to all skill levels - from beginners
          to advanced developers. Our free tier includes sample challenges to
          help you get started, and our self-paced learning approach allows you
          to progress at your own comfort level while focusing on practical
          skills.
        </span>
      ),
    },
    {
      question: "How much time do I need to commit to see progress?",
      answer: (
        <span>
          Just 30 minutes a day is enough to make meaningful progress! Our
          platform is designed for busy professionals and students, with
          bite-sized learning modules and practical challenges that can fit into
          your daily routine.
        </span>
      ),
    },
    {
      question: "What community support is available?",
      answer: (
        <span>
          We have an active Discord community where you can connect with fellow
          learners, share experiences, and get help when you need it. Join our
          community to discuss React development and grow together!
        </span>
      ),
    },
    {
      question: "What's included in the free tier?",
      answer: (
        <span>
          The free tier gives you access to sample challenges to help you get a
          feel for the platform. To access our full library of real-world
          challenges, custom flashcard features, and advanced tools, you&apos;ll
          need to upgrade to a paid subscription.
        </span>
      ),
    },
  ],
  footer: [
    {
      title: "Product",
      links: [
        { href: "#features", text: "Features", icon: null },
        { href: "#pricing", text: "Pricing", icon: null },
        { href: "#documentation", text: "Documentation", icon: null },
      ],
    },
    {
      title: "Company",
      links: [
        { href: "/company/about", text: "About Us", icon: null },
        { href: "/company/legal", text: "Legal", icon: null },
        { href: "/company/terms", text: "Terms", icon: null },
        { href: "/company/sponsors", text: "Sponsors", icon: null },
      ],
    },
    {
      title: "Resources",
      links: [
        { href: "#", text: "Community", icon: null },
        { href: "#", text: "Contact", icon: null },
        { href: "#", text: "Support", icon: null },
        { href: "#", text: "Status", icon: null },
      ],
    },
    {
      title: "Social",
      links: [
        {
          href: "https://discord.gg/AHDhwdawz5",
          text: "Discord",
          icon: <FaDiscord />,
        },
        {
          href: "https://www.youtube.com/@ReactStudyKit",
          text: "Youtube",
          icon: <FaYoutube />,
        },
      ],
    },
  ],
};

export type SiteConfig = typeof siteConfig;
