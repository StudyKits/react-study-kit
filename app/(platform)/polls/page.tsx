"use client";

import { useEffect, useState } from "react";

import { useUser } from "@clerk/nextjs";
import { useMutation, useQuery } from "convex/react";
import { Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";

function CountdownTimer({ targetDate }: { targetDate: number }) {
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft());

  function calculateTimeLeft() {
    const difference = targetDate - new Date().getTime();
    if (difference > 0) {
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);
      return { days, hours, minutes, seconds };
    }
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="text-center font-mono">
      {timeLeft.days > 0 && `${timeLeft.days}d `}
      {timeLeft.hours.toString().padStart(2, "0")}:
      {timeLeft.minutes.toString().padStart(2, "0")}:
      {timeLeft.seconds.toString().padStart(2, "0")}
    </div>
  );
}

function SuggestPollDialog() {
  const { user } = useUser();
  const suggestPoll = useMutation(api.polls.suggestPoll);
  const [newPoll, setNewPoll] = useState({ question: "", options: ["", ""] });

  const handleSuggestPoll = async () => {
    if (!user) return;
    try {
      await suggestPoll({
        question: newPoll.question,
        options: newPoll.options.filter((option) => option.trim() !== ""),
        suggestedBy: user.id,
      });
      setNewPoll({ question: "", options: ["", ""] });
      alert("Poll suggestion submitted successfully!");
    } catch (error) {
      alert("Error suggesting poll: " + (error as Error).message);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Suggest a Poll</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Suggest a New Poll</DialogTitle>
          <DialogDescription>
            Suggest a new poll for the community. Our moderators will review
            your suggestion.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="question">Question</Label>
            <Input
              id="question"
              value={newPoll.question}
              onChange={(e) =>
                setNewPoll((prev) => ({ ...prev, question: e.target.value }))
              }
              placeholder="Enter your poll question"
            />
          </div>
          {newPoll.options.map((option, index) => (
            <div key={index} className="grid gap-2">
              <Label htmlFor={`option-${index}`}>Option {index + 1}</Label>
              <Input
                id={`option-${index}`}
                value={option}
                onChange={(e) =>
                  setNewPoll((prev) => ({
                    ...prev,
                    options: prev.options.map((o, i) =>
                      i === index ? e.target.value : o,
                    ),
                  }))
                }
                placeholder={`Enter option ${index + 1}`}
              />
            </div>
          ))}
          <Button
            onClick={() =>
              setNewPoll((prev) => ({
                ...prev,
                options: [...prev.options, ""],
              }))
            }
          >
            <Plus className="mr-2 h-4 w-4" /> Add Option
          </Button>
          <Button
            onClick={() =>
              setNewPoll((prev) => ({
                ...prev,
                options: prev.options.slice(0, -1),
              }))
            }
          >
            <Trash2 className="mr-2 h-4 w-4" /> Remove Last Option
          </Button>
        </div>
        <DialogFooter>
          <Button onClick={handleSuggestPoll}>Submit Suggestion</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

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
      alert("You must be signed in to vote.");
      return;
    }

    try {
      await vote({ pollId, optionIndex, userId: user.id });
      // Update local state to reflect the vote
      setSelectedOptions((prev) => ({ ...prev, [pollId]: optionIndex }));
    } catch (error) {
      alert("Error voting: " + (error as Error).message);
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
