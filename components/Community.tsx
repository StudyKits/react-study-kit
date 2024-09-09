import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { joinDiscord, joinReddit } from "@/lib/constants";

import SVGIcon from "./SVGIcon";

export default function Community() {
  return (
    <div className="from-gray-900 to-gray-800 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Join Our Thriving Community
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-300">
            Connect with fellow React enthusiasts, share your knowledge, and
            accelerate your learning journey.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mx-auto lg:max-w-3xl">
          <Card className="flex h-full flex-col border-gray-700 bg-gray-800">
            <CardHeader>
              <CardTitle className="flex items-center justify-center text-white">
                <SVGIcon
                  name="reddit"
                  className="mr-2 h-8 w-8 text-orange-500"
                />
                Reddit
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-center text-gray-300">
                Participate in our subreddit for in-depth discussions, resource
                sharing, and community challenges.
              </p>
            </CardContent>
            <CardFooter className="mt-auto">
              <Button
                className="w-full bg-green-500 text-white hover:bg-green-600"
                onClick={() => window.open(joinReddit, "_blank")}
              >
                Join Subreddit
              </Button>
            </CardFooter>
          </Card>
          <Card className="flex h-full flex-col border-gray-700 bg-gray-800">
            <CardHeader>
              <CardTitle className="flex items-center justify-center text-white">
                <SVGIcon
                  name="discord"
                  className="mr-2 h-8 w-8 text-indigo-500"
                />
                Discord
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-center text-gray-300">
                Join our Discord server for real-time discussions, code reviews,
                and community events.
              </p>
            </CardContent>
            <CardFooter className="mt-auto">
              <Button
                className="w-full bg-green-500 text-white hover:bg-green-600"
                onClick={() => window.open(joinDiscord, "_blank")}
              >
                Join Discord
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
