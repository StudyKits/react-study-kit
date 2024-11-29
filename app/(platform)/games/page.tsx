import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function GamesPage() {
  return (
    <div className="container py-12">
      <h1 className="mb-8 text-5xl font-bold">Programming Games</h1>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <Link href="/games/code-puzzle">
          <Card>
            <CardHeader>
              <CardTitle>Code Puzzle</CardTitle>
              <CardDescription>
                Test your problem-solving skills by arranging code blocks in the
                correct order to solve programming challenges.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button>Start Puzzle</Button>
            </CardContent>
          </Card>
        </Link>

        <Link href="/games/find-the-bug">
          <Card>
            <CardHeader>
              <CardTitle>Find the Bug</CardTitle>
              <CardDescription>
                Sharpen your debugging skills by identifying and fixing bugs in
                code snippets. How many can you spot?
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button>Start Debugging</Button>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
