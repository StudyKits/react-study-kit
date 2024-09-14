"use client";

import { AlertCircle, CheckCircle, Coffee, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function About() {
  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            About ReactStudyKit
          </h1>
          <p className="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg">
            Your go-to resource for all things React, designed to keep you
            engaged, motivated, and constantly improving.
          </p>
        </div>

        <Tabs defaultValue="mission" className="mx-auto max-w-4xl">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="mission">Our Mission</TabsTrigger>
            <TabsTrigger value="goals">Our Goals</TabsTrigger>
            <TabsTrigger value="team">Our Team</TabsTrigger>
          </TabsList>
          <TabsContent value="mission">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-2xl">Our Mission</CardTitle>
                <CardDescription>
                  Empowering React developers at all levels
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm sm:text-base">
                  At ReactStudyKit, we&apos;re passionate about sharing
                  knowledge and helping engineers at all levels stay sharp with
                  React. Whether you&apos;re just starting out or you&apos;re a
                  seasoned pro, we have something for you.
                </p>
                <p className="text-sm sm:text-base">
                  Our collection of flashcards, challenges, and resources is
                  designed to keep you engaged, motivated, and constantly
                  improving. We believe in practical learning that directly ties
                  to real-life work scenarios.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="goals">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-2xl">Our Goals</CardTitle>
                <CardDescription>What we strive to achieve</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="grid gap-2 text-sm sm:grid-cols-2 sm:gap-4 sm:text-base">
                  {[
                    "Create a product for all software engineers",
                    "Share knowledge and keep skills sharp",
                    "Enable collaboration in studying and learning",
                    "Keep engineers motivated to learn",
                    "Provide relevant, real-life challenges",
                    "Offer practical experience for CS grads",
                    "Design an easy-to-use UI",
                    "Gamify the learning experience",
                    "Provide building blocks for real-life experience",
                    "Offer interview guides and advice",
                    "Focus on system design for front-end engineers",
                    "Align challenges with real company work",
                    "Fill gaps between different workplaces",
                  ].map((goal, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 flex-shrink-0 text-green-500 sm:h-5 sm:w-5" />
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="team">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-2xl">Our Team</CardTitle>
                <CardDescription>
                  The minds behind ReactStudyKit
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-sm sm:text-base">
                  We are a diverse team of passionate individuals from both
                  traditional and non-traditional backgrounds. Our experiences
                  range from working in non-FAANG companies to various other
                  sectors, all united by a common goal: to help you stay
                  relevant in the ever-evolving tech landscape.
                </p>
                <div className="grid gap-4 sm:grid-cols-3">
                  {[
                    {
                      title: "Diverse Backgrounds",
                      icon: Users,
                    },
                    {
                      title: "Practical Experience",
                      icon: AlertCircle,
                    },
                    {
                      title: "Passion for Learning",
                      icon: Coffee,
                    },
                  ].map((item, index) => (
                    <Card key={index} className="flex flex-col">
                      <CardHeader className="flex-grow">
                        <CardTitle className="text-center text-base sm:text-lg">
                          {item.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="flex items-center justify-center pb-6">
                        <item.icon className="h-10 w-10 text-primary sm:h-12 sm:w-12" />
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="mt-12 text-center">
          <h2 className="mb-4 text-xl font-bold sm:text-2xl">
            Ready to level up your React skills?
          </h2>
          <Button
            size="lg"
            className="px-8 py-6 text-lg"
            onClick={() => (window.location.href = "/sign-up")}
          >
            Join ReactStudyKit Today
          </Button>
        </div>
      </div>
    </div>
  );
}
