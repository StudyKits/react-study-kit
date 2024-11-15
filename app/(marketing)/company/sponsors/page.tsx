"use client";

import { ArrowRight, CheckCircle, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const sponsorBenefits = [
  "Support a growing community of React enthusiasts",
  "Gain visibility for your brand within the tech community",
  "Help us keep the platform accessible to all users",
  "Contribute to the development of cutting-edge learning resources",
  "Connect with a network of skilled developers and potential hires",
];

export default function Sponsors() {
  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Partner with ReactStudyKit
          </h1>
          <p className="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg">
            Help us build and grow ReactStudyKit while reaching a dedicated
            community of software engineers and developers.
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">Why Partner With Us?</CardTitle>
              <CardDescription>
                Your support enables us to provide high-quality resources and
                tools to our users
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="grid gap-2 sm:grid-cols-2 sm:gap-4">
                {sponsorBenefits.map((benefit, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 flex-shrink-0 text-green-500" />
                    <span className="text-sm sm:text-base">{benefit}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">
                Flexible Sponsorship Options
              </CardTitle>
              <CardDescription>
                We&apos;re open to creative partnership ideas that benefit both
                parties
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm sm:text-base">
                As a new platform, we&apos;re excited to explore various
                sponsorship models that align with your goals and our mission.
                Some possibilities include:
              </p>
              <ul className="grid gap-2 sm:grid-cols-2 sm:gap-4">
                {[
                  "Co-created content or challenges",
                  "Sponsored learning paths",
                  "Exclusive webinars or workshops",
                  "Featured job postings",
                  "Customized branding opportunities",
                  "Collaborative community events",
                ].map((option, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 flex-shrink-0 text-blue-500" />
                    <span className="text-sm sm:text-base">{option}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">
                Let&apos;s Discuss Your Ideas
              </CardTitle>
              <CardDescription>
                We&apos;re open to your unique sponsorship proposals
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm sm:text-base">
                We believe in creating mutually beneficial partnerships. If you
                have ideas about how we can work together to support the React
                community while achieving your goals, we&apos;d love to hear
                from you. Our team is ready to explore creative sponsorship
                arrangements that align with your needs and our platform&apos;s
                mission.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button
                  className="w-full sm:w-auto"
                  onClick={() =>
                    (window.location.href = "mailto:team@reactstudykit.com")
                  }
                >
                  <Mail className="mr-2 h-4 w-4" />
                  Email Us
                </Button>
                {/* <Button
                  className="w-full sm:w-auto"
                  variant="outline"
                  onClick={() =>
                    (window.location.href =
                      "https://calendly.com/reactstudykit/sponsor-chat")
                  }
                >
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Schedule a Call
                </Button> */}
              </div>
            </CardContent>
          </Card>

          <div className="mt-12 text-center">
            <h2 className="mb-4 text-xl font-bold sm:text-2xl">
              Ready to make an impact together?
            </h2>
            <Button
              size="lg"
              className="px-8 py-6 text-lg"
              onClick={() =>
                (window.location.href = "mailto:team@reactstudykit.com")
              }
            >
              Start the Conversation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
