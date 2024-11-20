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
    email: "team@reactstudykit.com",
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
            href: "/library",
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
            href: "/cheat-sheets/html",
            description: "A cheatsheet for HTML.",
          },
          {
            title: "CSS Flexbox",
            href: "/cheat-sheets/css-flexbox",
            description: "A cheatsheet for CSS Flexbox  .",
          },
          {
            title: "JavaScript loops and conditionals",
            href: "/cheat-sheets/javascript-loops-conditionals",
            description: "A cheatsheet for JavaScript loops and conditionals.",
          },
          {
            title: "TypeScript Basics",
            href: "/cheat-sheets/typescript-basics",
            description: "A cheatsheet for TypeScript basics.",
          },
          {
            title: "React hooks",
            href: "/cheat-sheets/react-hooks",
            description: "A cheatsheet for React hooks.",
          },
          {
            title: "Next.js",
            href: "/cheat-sheets/nextjs",
            description: "A cheatsheet for Next.js.",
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
      name: "BASIC",
      href: "#",
      price: "$19",
      period: "month",
      yearlyPrice: "$16",
      features: [
        "1 User",
        "5GB Storage",
        "Basic Support",
        "Limited API Access",
        "Standard Analytics",
      ],
      description: "Perfect for individuals and small projects",
      buttonText: "Subscribe",
      isPopular: false,
    },
    {
      name: "PRO",
      href: "#",
      price: "$49",
      period: "month",
      yearlyPrice: "$40",
      features: [
        "5 Users",
        "50GB Storage",
        "Priority Support",
        "Full API Access",
        "Advanced Analytics",
      ],
      description: "Ideal for growing businesses and teams",
      buttonText: "Subscribe",
      isPopular: true,
    },
    {
      name: "ENTERPRISE",
      href: "#",
      price: "$99",
      period: "month",
      yearlyPrice: "$82",
      features: [
        "Unlimited Users",
        "500GB Storage",
        "24/7 Premium Support",
        "Custom Integrations",
        "AI-Powered Insights",
      ],
      description: "For large-scale operations and high-volume users",
      buttonText: "Subscribe",
      isPopular: false,
    },
  ],
  faqs: [
    {
      question: "What is acme.ai?",
      answer: (
        <span>
          acme.ai is a platform that helps you build and manage your AI-powered
          applications. It provides tools and services to streamline the
          development and deployment of AI solutions.
        </span>
      ),
    },
    {
      question: "How can I get started with acme.ai?",
      answer: (
        <span>
          You can get started with acme.ai by signing up for an account on our
          website, creating a new project, and following our quick-start guide.
          We also offer tutorials and documentation to help you along the way.
        </span>
      ),
    },
    {
      question: "What types of AI models does acme.ai support?",
      answer: (
        <span>
          acme.ai supports a wide range of AI models, including but not limited
          to natural language processing, computer vision, and predictive
          analytics. We continuously update our platform to support the latest
          AI technologies.
        </span>
      ),
    },
    {
      question: "Is acme.ai suitable for beginners in AI development?",
      answer: (
        <span>
          Yes, acme.ai is designed to be user-friendly for both beginners and
          experienced developers. We offer intuitive interfaces, pre-built
          templates, and extensive learning resources to help users of all skill
          levels create AI-powered applications.
        </span>
      ),
    },
    {
      question: "What kind of support does acme.ai provide?",
      answer: (
        <span>
          acme.ai provides comprehensive support including documentation, video
          tutorials, a community forum, and dedicated customer support. We also
          offer premium support plans for enterprises with more complex needs.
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
