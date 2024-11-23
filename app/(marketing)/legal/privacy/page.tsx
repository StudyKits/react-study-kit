"use client";

import { motion } from "framer-motion";
import { Cookie, Eye, FileText, Lock, Mail, Shield, Users } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const privacyContent = [
  {
    icon: Users,
    title: "Information We Collect",
    description: "Understanding your data",
    content:
      "We collect information such as your name, email address, and usage data to provide and improve our services.",
  },
  {
    icon: Eye,
    title: "How We Use Your Information",
    description: "Putting your data to work",
    content:
      "We use your information to provide and improve our services, communicate with you, and ensure the security of our platform. We may also use your information for research and analytics purposes.",
  },
  {
    icon: Shield,
    title: "Sharing Your Information",
    description: "Your data privacy matters",
    content:
      "We do not share your personal information with third parties except as necessary to provide our services or comply with legal obligations.",
  },
  {
    icon: Lock,
    title: "Security",
    description: "Keeping your data safe",
    content:
      "We take reasonable measures to protect your information from unauthorized access, use, or disclosure.",
  },
  {
    icon: Cookie,
    title: "Cookies",
    description: "Enhancing your experience",
    content:
      "We use cookies to enhance your experience on our website. You can control the use of cookies through your browser settings.",
  },
  {
    icon: FileText,
    title: "Changes to Policy",
    description: "Staying up to date",
    content:
      "We may update this privacy policy from time to time. Your continued use of our services after any changes indicates your acceptance of the new terms.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="px-2.5 py-20 lg:px-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-3xl text-center"
      >
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl">
          Privacy Policy
        </h1>
        <p className="mt-4 text-muted-foreground md:text-lg">
          Your privacy is important to us. This privacy policy explains how we
          collect, use, and protect your personal information.
        </p>
      </motion.div>

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {privacyContent.map((section, index) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="h-full">
              <CardHeader>
                <section.icon className="h-8 w-8 text-primary" />
                <CardTitle className="text-xl">{section.title}</CardTitle>
                <CardDescription>{section.description}</CardDescription>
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
            <CardDescription>
              Questions about our privacy policy?
            </CardDescription>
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
