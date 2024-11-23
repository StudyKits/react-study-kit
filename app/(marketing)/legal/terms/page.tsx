"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  Copyright,
  FileText,
  Link2,
  Mail,
  RefreshCw,
  Scale,
  Shield,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const termsContent = [
  {
    icon: BookOpen,
    title: "Introduction",
    description: "Welcome to ReactStudyKit",
    content:
      "By using our website, you agree to comply with and be bound by the following terms and conditions of use. Please review these terms carefully. If you do not agree to these terms, you should not use this site.",
  },
  {
    icon: Shield,
    title: "No Professional Advice",
    description: "Educational purposes only",
    content:
      "The information contained on this website is provided for educational and informational purposes only. The content is not intended to be a substitute for professional advice. Always seek the advice of a qualified professional with any questions you may have.",
  },
  {
    icon: Scale,
    title: "Limitation of Liability",
    description: "Understanding our responsibilities",
    content:
      "In no event shall ReactStudyKit, its owners, developers, or contributors be liable for any damages or losses, including without limitation, indirect or consequential damages, arising from the use or inability to use our content or information.",
  },
  {
    icon: FileText,
    title: "Accuracy of Information",
    description: "Our commitment to quality",
    content:
      "While we strive to ensure that the information provided is accurate, complete, and up-to-date, we make no warranties or representations as to its accuracy, completeness, or reliability. Any reliance you place on such information is strictly at your own risk.",
  },
  {
    icon: Link2,
    title: "External Links",
    description: "Third-party content",
    content:
      "ReactStudyKit may contain links to external websites that are not provided or maintained by us. We do not guarantee the accuracy, relevance, timeliness, or completeness of any information on these external websites.",
  },
  {
    icon: Copyright,
    title: "Copyright and Intellectual Property",
    description: "Protecting our content",
    content:
      "All content on ReactStudyKit, including but not limited to text, graphics, logos, and software, is our property or that of our content suppliers and protected by international copyright laws.",
  },
  {
    icon: RefreshCw,
    title: "Changes to Terms",
    description: "Staying current",
    content:
      "ReactStudyKit reserves the right to modify or update these terms at any time without prior notice. Your continued use of the website following any changes indicates your acceptance of the new terms.",
  },
];

export default function TermsPage() {
  return (
    <div className="px-2.5 py-20 lg:px-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-3xl text-center"
      >
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl">
          Terms and Conditions
        </h1>
        <p className="mt-4 text-muted-foreground md:text-lg">
          Please read these terms carefully before using ReactStudyKit
        </p>
      </motion.div>

      <div className="mt-16 space-y-6">
        {termsContent.map((section, index) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <section.icon className="h-8 w-8 text-primary" />
                  <div>
                    <CardTitle className="text-xl">{section.title}</CardTitle>
                    <CardDescription>{section.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {section.content}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="mt-12"
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Contact Us</CardTitle>
            <CardDescription>Questions about our terms?</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center gap-2">
            <Mail className="h-5 w-5 text-muted-foreground" />
            <a
              href="mailto:team@reactstudykit.com"
              className="text-primary hover:underline"
            >
              team@reactstudykit.com
            </a>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
