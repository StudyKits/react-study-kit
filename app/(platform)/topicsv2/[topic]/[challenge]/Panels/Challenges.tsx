import { useEffect, useState } from "react";

import { Card } from "@/components/ui/card";

import ChallengesWithData from "../ChallengesWithData";
import Loading from "../Loading";

interface ChallengesProps {}

export default function Challenges({}: ChallengesProps) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 500);
  }, []);

  return (
    <Card className="flex h-full items-center justify-center rounded-lg">
      {loading ? <Loading title="challenges" /> : <ChallengesWithData />}
    </Card>
  );
}
