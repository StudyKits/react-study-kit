import ChallengesWithData from "@/components/ChallengesWithData";
import { Card } from "@/components/ui/card";

interface ChallengesProps {}

export default function Challenges({}: ChallengesProps) {
  return (
    <Card className="flex size-full items-center justify-center rounded-none border-none bg-card">
      <ChallengesWithData />
    </Card>
  );
}
