import { ChevronLeft, ChevronRight } from "lucide-react";
import { useParams, useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { challengesList } from "@/content/challenges/challengesList";
import { circuitsList } from "@/content/challenges/circuitsList";

export default function CircuitButtonGroup() {
  const router = useRouter();
  const params = useParams();
  const currentHandle = params.challengeHandle as string;

  // Find current challenge
  const currentChallenge = challengesList.find(
    (challenge) => challenge.handle === currentHandle,
  );

  if (!currentChallenge) return null;

  // Get current circuit and its challenges
  const currentCircuit =
    circuitsList[currentChallenge.circuit.id as keyof typeof circuitsList] ||
    null;

  if (!currentCircuit) return null;

  // Use the pre-ordered challengeHandles from circuitsList instead of sorting
  const circuitChallenges = currentCircuit.challengeHandles as string[];

  if (!circuitChallenges?.length) return null;

  const currentIndex = circuitChallenges.indexOf(currentHandle);
  const hasPrevious = currentIndex > 0;
  const hasNext = currentIndex < circuitChallenges.length - 1;

  const handlePrevious = () => {
    if (hasPrevious) {
      router.push(`/challenges/${circuitChallenges[currentIndex - 1]}`);
    }
  };

  const handleNext = () => {
    if (hasNext) {
      router.push(`/challenges/${circuitChallenges[currentIndex + 1]}`);
    }
  };

  return (
    <div className="flex flex-row items-center justify-between gap-2">
      <div className="text-center text-sm text-muted-foreground">
        <span className="font-medium">{currentCircuit.title}</span>
        <span className="mx-2">•</span>
        <span>
          Challenge {currentIndex + 1} of {circuitChallenges.length}
        </span>
      </div>
      <div className="flex gap-2">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={!hasPrevious}
          size="xs"
        >
          <ChevronLeft className="mr-2 h-4 w-4" />
          Previous Challenge
        </Button>
        <Button
          variant="outline"
          onClick={handleNext}
          disabled={!hasNext}
          size="xs"
        >
          Next Challenge
          <ChevronRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
