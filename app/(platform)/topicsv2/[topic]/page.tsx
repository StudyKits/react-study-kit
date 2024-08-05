"use client";

import { useEffect, useState } from "react";

import { Card } from "@/components/ui/card";

import ChallengesWithData from "./[challenge]/ChallengesWithData";
import Loading from "./[challenge]/Loading";

interface ChallengesProps {}

export default function Challenges({}: ChallengesProps) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 200);
  }, []);

  return (
    <Card className="flex h-screen">
      {loading ? <Loading title="challenges" /> : <ChallengesWithData />}
    </Card>
  );
}
