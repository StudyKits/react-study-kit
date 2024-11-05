"use client";

import { use, useEffect, useState } from "react";

import { useMutation, useQuery } from "convex/react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

import { api } from "../../../../convex/_generated/api";
import { Id } from "../../../../convex/_generated/dataModel";

type Params = Promise<{ id: string }>;

export default function EmbeddedPollPage(props: { params: Params }) {
  const params = use(props.params);
  const pollId = params.id as Id<"polls">;
  const poll = useQuery(api.polls.getPoll, { id: pollId, userId: "" });
  const vote = useMutation(api.polls.vote);
  const [voted, setVoted] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [userId] = useState(() => Math.random().toString(36).substr(2, 9));

  useEffect(() => {
    // Check if the user has already voted
    const userVote = localStorage.getItem(`poll_${pollId}`);
    if (userVote) {
      setVoted(true);
      setSelectedOption(parseInt(userVote));
    }
  }, [pollId]);

  if (!poll) return <div>Loading...</div>;

  const handleVote = async () => {
    if (selectedOption === null) return;
    await vote({ pollId, optionIndex: selectedOption, userId });
    setVoted(true);
    localStorage.setItem(`poll_${pollId}`, selectedOption.toString());
  };

  return (
    <div className="mx-auto max-w-md rounded-lg bg-white p-4 shadow-md">
      <h2 className="mb-4 text-xl font-bold">{poll.question}</h2>
      {!voted ? (
        <>
          <RadioGroup
            onValueChange={(value) => setSelectedOption(parseInt(value))}
            className="space-y-2"
          >
            {poll.options.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <RadioGroupItem
                  value={index.toString()}
                  id={`option-${index}`}
                />
                <Label htmlFor={`option-${index}`}>{option}</Label>
              </div>
            ))}
          </RadioGroup>
          <Button
            onClick={handleVote}
            className="mt-4 w-full"
            disabled={selectedOption === null}
          >
            Vote
          </Button>
        </>
      ) : (
        <div className="space-y-2">
          {poll.options.map((option, index) => (
            <div key={index}>
              <div className="flex justify-between text-sm">
                <span>{option}</span>
                <span>{poll.voteCount[index]} votes</span>
              </div>
              <Progress
                value={
                  (poll.voteCount[index] /
                    poll.voteCount.reduce((a, b) => a + b, 0)) *
                  100
                }
                className="h-2"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
