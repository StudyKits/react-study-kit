"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle,
  Mail,
  Rocket,
  Target,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const sponsorBenefits = [
  {
    icon: Users,
    title: "Community Impact",
    benefits: [
      "Support a growing community of React enthusiasts",
      "Connect with skilled developers and potential hires",
      "Help keep the platform accessible to all users",
    ],
  },
  {
    icon: Target,
    title: "Brand Visibility",
    benefits: [
      "Gain visibility within the tech community",
      "Featured placement on our platform",
      "Co-branded content opportunities",
    ],
  },
  {
    icon: Rocket,
    title: "Innovation",
    benefits: [
      "Contribute to cutting-edge learning resources",
      "Shape the future of developer education",
      "Access to platform insights and feedback",
    ],
  },
];

const partnershipOptions = [
  "Co-created content or challenges",
  "Sponsored learning paths",
  "Exclusive webinars or workshops",
  "Featured job postings",
  "Customized branding opportunities",
  "Collaborative community events",
];

export default function SponsorsPage() {
  return (
    <div className="px-2.5 py-20 lg:px-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-3xl text-center"
      >
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl">
          Partner with ReactStudyKit
        </h1>
        <p className="mt-4 text-muted-foreground md:text-lg">
          Help us build and grow while reaching a dedicated community of
          software engineers and developers.
        </p>
      </motion.div>

      <div className="mt-16 space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="grid gap-6 md:grid-cols-3">
            {sponsorBenefits.map((section, index) => (
              <Card key={index} className="relative overflow-hidden">
                <CardHeader>
                  <section.icon className="h-8 w-8 text-primary" />
                  <CardTitle className="text-xl">{section.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {section.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                        <span className="text-sm text-muted-foreground">
                          {benefit}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">
                Flexible Sponsorship Options
              </CardTitle>
              <CardDescription>
                Creative partnership opportunities that benefit both parties
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                {partnershipOptions.map((option, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 rounded-lg border p-4"
                  >
                    <CheckCircle className="h-5 w-5 flex-shrink-0 text-primary" />
                    <span className="text-sm">{option}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <Card className="">
            <CardHeader>
              <CardTitle className="text-2xl">
                Let&apos;s Discuss Your Ideas
              </CardTitle>
              <CardDescription className="">
                We&apos;re excited to explore creative sponsorship arrangements
                that align with your goals
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="">
                We believe in creating mutually beneficial partnerships. If you
                have ideas about how we can work together to support the React
                community while achieving your goals, we&apos;d love to hear
                from you.
              </p>
              <Button
                variant="default"
                size="lg"
                className="w-full sm:w-auto"
                onClick={() =>
                  (window.location.href = "mailto:team@reactstudykit.com")
                }
              >
                <Mail className="mr-2 h-4 w-4" />
                Start the Conversation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
