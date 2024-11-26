import { Card } from "@/components/ui/card";

import ChallengesWithData from "../../components/ChallengesWithData";

interface ChallengesProps {}

export default function Challenges({}: ChallengesProps) {
  return (
    <Card className="flex h-full items-center justify-center rounded-none border-none bg-card">
      <ChallengesWithData />
    </Card>
  );
}
