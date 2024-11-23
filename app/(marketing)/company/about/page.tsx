"use client";

import { motion } from "framer-motion";
import { AlertCircle, CheckCircle, Coffee, Users } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const features = [
  {
    title: "Our Mission",
    description: "Empowering React developers at all levels",
    content: [
      "At ReactStudyKit, we're passionate about sharing knowledge and helping engineers at all levels stay sharp with React. Whether you're just starting out or you're a seasoned pro, we have something for you.",
      "Our collection of flashcards, challenges, and resources is designed to keep you engaged, motivated, and constantly improving. We believe in practical learning that directly ties to real-life work scenarios.",
    ],
  },
  {
    title: "Our Goals",
    description: "What drives us forward",
    content: [
      "Create a product for all software engineers",
      "Share knowledge and keep skills sharp",
      "Enable collaboration in studying",
      "Keep engineers motivated to learn",
      "Provide relevant, real-life challenges",
      "Design an intuitive learning experience",
    ],
  },
];

const teamValues = [
  {
    title: "Diverse Backgrounds",
    description: "Bringing varied perspectives",
    icon: Users,
  },
  {
    title: "Practical Experience",
    description: "Real-world expertise",
    icon: AlertCircle,
  },
  {
    title: "Passion for Learning",
    description: "Continuous improvement",
    icon: Coffee,
  },
];

export default function AboutPage() {
  return (
    <div className="px-2.5 py-20 lg:px-20">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl">
          About ReactStudyKit
        </h1>
        <p className="mt-4 text-muted-foreground md:text-lg">
          Your go-to resource for all things React, designed to keep you
          engaged, motivated, and constantly improving.
        </p>
      </div>

      <div className="mt-16 space-y-20">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
              <CardContent>
                {Array.isArray(feature.content) ? (
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {feature.content.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                        <span className="text-sm text-muted-foreground">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted-foreground">{feature.content}</p>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Our Team</CardTitle>
              <CardDescription>The minds behind ReactStudyKit</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-8 text-muted-foreground">
                We are a diverse team of passionate individuals from both
                traditional and non-traditional backgrounds, united by our
                mission to help you stay relevant in the ever-evolving tech
                landscape.
              </p>
              <div className="grid gap-4 sm:grid-cols-3">
                {teamValues.map((value, index) => (
                  <Card key={index} className="border-0 bg-muted/50">
                    <CardHeader>
                      <value.icon className="h-8 w-8 text-primary" />
                      <CardTitle className="text-lg">{value.title}</CardTitle>
                      <CardDescription>{value.description}</CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
