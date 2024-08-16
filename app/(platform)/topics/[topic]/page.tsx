"use client";

import { Card } from "@/components/ui/card";

import ChallengesWithData from "./[challenge]/ChallengesWithData";

interface ChallengesProps {}

export default function Challenges({}: ChallengesProps) {
  return (
    <Card className="flex h-full bg-inherit">
      <ChallengesWithData />
    </Card>
  );
}
