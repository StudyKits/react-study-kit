"use client";

import { useState } from "react";

import { useUser } from "@clerk/nextjs";
import { useMutation, useQuery } from "convex/react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";

import { CountdownTimer } from "./components/CountdownTimer";
import { SuggestPollDialog } from "./components/SuggestPollDialog";

export default function PollsPage() {
  const { user, isSignedIn } = useUser();
  const polls =
    useQuery(api.polls.getAllPolls, { userId: user?.id || "" }) || [];
  const vote = useMutation(api.polls.vote);

  const [selectedOptions, setSelectedOptions] = useState<{
    [key: string]: number;
  }>({});

  const handleVote = async (pollId: Id<"polls">, optionIndex: number) => {
    if (!isSignedIn || !user) {
      toast.error("You must be signed in to vote.");
      return;
    }

    try {
      await vote({ pollId, optionIndex, userId: user.id });
      // Update local state to reflect the vote
      setSelectedOptions((prev) => ({ ...prev, [pollId]: optionIndex }));
    } catch (error) {
      toast.error("Error voting: " + (error as Error).message);
    }
  };

  return (
    <div className="container mx-auto py-8">
      <h1 className="mb-8 text-center text-3xl font-bold">
        ReactStudyKit Community Polls
      </h1>
      <div className="mb-4 flex justify-end">
        <SuggestPollDialog />
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        {polls.map((poll) => (
          <Card
            key={poll._id}
            className={`w-full ${poll.isScheduled ? "opacity-50" : ""}`}
          >
            <CardHeader>
              <CardTitle>{poll.question}</CardTitle>
              <CardDescription>
                {poll.isScheduled && (
                  <>
                    <div>This poll is scheduled to start in:</div>
                    <CountdownTimer targetDate={poll.startAt} />
                  </>
                )}
                {poll.isActive &&
                  "Cast your vote and see what the community thinks!"}
                {poll.isExpired && "This poll has expired"}
              </CardDescription>
            </CardHeader>
            <CardContent className={poll.isScheduled ? "blur-sm" : ""}>
              {!isSignedIn ? (
                <p className="text-center">Please sign in to vote.</p>
              ) : poll.userVote !== null ||
                selectedOptions[poll._id] !== undefined ||
                poll.isExpired ? (
                <div className="space-y-4">
                  {poll.options.map((option, optionIndex) => (
                    <div key={optionIndex}>
                      <div className="flex justify-between text-sm">
                        <span>{option}</span>
                        <span>
                          {poll.voteCount[optionIndex]} votes (
                          {(
                            (poll.voteCount[optionIndex] / poll.totalVotes) *
                            100
                          ).toFixed(1)}
                          %)
                        </span>
                      </div>
                      <Progress
                        value={
                          (poll.voteCount[optionIndex] / poll.totalVotes) * 100
                        }
                        className="h-2"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <RadioGroup
                  onValueChange={(value) =>
                    setSelectedOptions((prev) => ({
                      ...prev,
                      [poll._id]: parseInt(value),
                    }))
                  }
                  disabled={!poll.isActive}
                >
                  {poll.options.map((option, optionIndex) => (
                    <div
                      key={optionIndex}
                      className="flex items-center space-x-2"
                    >
                      <RadioGroupItem
                        value={optionIndex.toString()}
                        id={`option-${poll._id}-${optionIndex}`}
                      />
                      <Label htmlFor={`option-${poll._id}-${optionIndex}`}>
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              )}
            </CardContent>
            <CardFooter>
              {isSignedIn &&
                poll.userVote === null &&
                selectedOptions[poll._id] !== undefined &&
                poll.isActive && (
                  <Button
                    onClick={() =>
                      handleVote(poll._id, selectedOptions[poll._id])
                    }
                  >
                    Vote
                  </Button>
                )}
              {poll.userVote !== null && (
                <p className="text-sm text-muted-foreground">
                  You voted for: {poll.options[poll.userVote]}
                </p>
              )}
              {poll.isActive && (
                <div className="ml-auto">
                  <CountdownTimer targetDate={poll.endAt} />
                  <div className="text-xs text-muted-foreground">Time left</div>
                </div>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
