import { Brain, Coffee, Heart, Sparkles, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Component() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-amber-100 to-amber-200 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-extrabold">
            ReactStudyKit Caffeine Plan
          </CardTitle>
          <CardDescription className="text-center">
            Fuel our devs, fuel your learning!
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center">
            <span className="text-4xl font-bold">$0</span>
            <span className="text-xl font-medium text-muted-foreground">
              /month*
            </span>
          </div>
          <p className="text-center text-sm text-muted-foreground">
            *Just kidding! We run on coffee, not subscriptions!
          </p>
          <ul className="space-y-2">
            <li className="flex items-center">
              <Coffee className="mr-2 h-5 w-5 text-amber-600" />
              <span>Unlimited virtual high-fives</span>
            </li>
            <li className="flex items-center">
              <Zap className="mr-2 h-5 w-5 text-amber-600" />
              <span>Energized developers (thanks to you!)</span>
            </li>
            <li className="flex items-center">
              <Brain className="mr-2 h-5 w-5 text-amber-600" />
              <span>Brain-boosting React knowledge</span>
            </li>
            <li className="flex items-center">
              <Heart className="mr-2 h-5 w-5 text-amber-600" />
              <span>Warm fuzzy feelings of supporting open-source</span>
            </li>
          </ul>
        </CardContent>
        <CardFooter className="flex flex-col items-center space-y-2">
          <Button className="w-full bg-amber-600 hover:bg-amber-700">
            <Coffee className="mr-2 h-4 w-4" /> Buy Us a Coffee
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            Every cup counts! Help us stay caffeinated and keep the React
            goodness flowing.
          </p>
        </CardFooter>
      </Card>
      <Sparkles className="absolute right-4 top-4 h-6 w-6 animate-pulse text-amber-600" />
      <Sparkles className="absolute bottom-4 left-4 h-6 w-6 animate-pulse text-amber-600" />
    </div>
  );
}
