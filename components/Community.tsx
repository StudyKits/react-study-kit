import { Coffee, MessageCircle, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { joinDiscord, joinReddit } from "@/lib/constants";

import SVGIcon from "./SVGIcon";

export default function Community() {
  return (
    <section className="py-20 md:py-32">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Join Our Thriving Community
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Connect with fellow React enthusiasts, share your knowledge, and
            accelerate your learning journey.
          </p>
        </div>
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:mx-auto lg:max-w-3xl">
          <Card className="relative overflow-hidden">
            <CardHeader className="relative z-10">
              <div className="mb-2 flex justify-center">
                <SVGIcon name="reddit" className="h-12 w-12 text-orange-500" />
              </div>
              <CardTitle className="text-center text-2xl">Reddit</CardTitle>
              <CardDescription className="text-center">
                Dive into in-depth discussions
              </CardDescription>
            </CardHeader>
            <CardContent className="relative z-10 text-center">
              <p>
                Participate in our subreddit for resource sharing and community
                challenges.
              </p>
            </CardContent>
            <CardFooter className="relative z-10">
              <Button
                className="w-full"
                onClick={() => window.open(joinReddit, "_blank")}
              >
                Join Subreddit
              </Button>
            </CardFooter>
          </Card>
          <Card className="relative overflow-hidden">
            <CardHeader className="relative z-10">
              <div className="mb-2 flex justify-center">
                <SVGIcon name="discord" className="h-12 w-12 text-indigo-500" />
              </div>
              <CardTitle className="text-center text-2xl">Discord</CardTitle>
              <CardDescription className="text-center">
                Engage in real-time conversations
              </CardDescription>
            </CardHeader>
            <CardContent className="relative z-10 text-center">
              <p>
                Join our Discord server for code reviews and community events.
              </p>
            </CardContent>
            <CardFooter className="relative z-10">
              <Button
                className="w-full"
                onClick={() => window.open(joinDiscord, "_blank")}
              >
                Join Discord
              </Button>
            </CardFooter>
          </Card>
        </div>
        <div className="mt-16 text-center">
          <h3 className="mb-4 text-2xl font-bold">Why Join Our Community?</h3>
          <div className="grid gap-8 sm:grid-cols-3">
            <div className="flex flex-col items-center">
              <Coffee className="mb-2 h-12 w-12 text-primary" />
              <h4 className="text-lg font-semibold">Brew Ideas Together</h4>
              <p className="text-muted-foreground">
                Collaborate on projects and share insights
              </p>
            </div>
            <div className="flex flex-col items-center">
              <MessageCircle className="mb-2 h-12 w-12 text-primary" />
              <h4 className="text-lg font-semibold">Percolate Knowledge</h4>
              <p className="text-muted-foreground">
                Learn from peers and industry experts
              </p>
            </div>
            <div className="flex flex-col items-center">
              <Users className="mb-2 h-12 w-12 text-primary" />
              <h4 className="text-lg font-semibold">Blend Experiences</h4>
              <p className="text-muted-foreground">
                Network with developers worldwide
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
