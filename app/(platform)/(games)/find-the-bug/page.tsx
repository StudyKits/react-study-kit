"use client";

import { useCallback, useMemo, useState } from "react";

import { BookOpen, HelpCircle, Trophy } from "lucide-react";
import Confetti from "react-confetti";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { findTheBugQuestions } from "@/content/games/find-the-bug/questions";
import { FindTheBugQuestion } from "@/lib/types";

export default function Component() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [selectedTopic, setSelectedTopic] = useState<string>("all");
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isReviewMode, setIsReviewMode] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGameComplete, setIsGameComplete] = useState(false);

  const filteredQuestions = useMemo(() => {
    return findTheBugQuestions.filter(
      (q) => selectedTopic === "all" || q.topic === selectedTopic,
    );
  }, [selectedTopic]);

  const currentQuestion: FindTheBugQuestion | undefined =
    filteredQuestions[currentQuestionIndex];

  const handleSubmit = useCallback(() => {
    if (!currentQuestion) return;

    setShowResult(true);
    setUserAnswers([...userAnswers, selectedAnswer]);
    if (selectedAnswer === currentQuestion.correctAnswer) {
      setScore(score + 1);
      if (userAnswers.length === currentQuestionIndex) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3000);
      }
    }
    setIsModalOpen(true);
  }, [
    selectedAnswer,
    currentQuestion,
    score,
    userAnswers,
    currentQuestionIndex,
  ]);

  const handleNextQuestion = useCallback(() => {
    if (currentQuestionIndex < filteredQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer("");
      setShowResult(false);
    } else {
      setIsGameComplete(true);
    }
    setIsModalOpen(false);
  }, [currentQuestionIndex, filteredQuestions.length]);

  const handlePreviousQuestion = useCallback(() => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setSelectedAnswer(userAnswers[currentQuestionIndex - 1]);
      setShowResult(true);
    }
  }, [currentQuestionIndex, userAnswers]);

  const handleReset = useCallback(() => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer("");
    setShowResult(false);
    setScore(0);
    setUserAnswers([]);
    setIsReviewMode(false);
    setIsModalOpen(false);
    setIsGameComplete(false);
  }, []);

  const handleTopicChange = useCallback(
    (topic: string) => {
      setSelectedTopic(topic);
      handleReset();
    },
    [handleReset],
  );

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-2xl overflow-hidden bg-card">
        {showConfetti && (
          <Confetti
            width={window.innerWidth}
            height={window.innerHeight}
            recycle={false}
            numberOfPieces={200}
            gravity={0.1}
          />
        )}
        <CardHeader className="flex flex-col gap-2 p-4">
          <CardTitle className="text-center text-lg font-bold sm:text-xl">
            Find the Bug Game
          </CardTitle>
          <div className="flex">
            <Select onValueChange={handleTopicChange}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select topic" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Topics</SelectItem>
                <SelectItem value="react">React</SelectItem>
                <SelectItem value="javascript">JavaScript</SelectItem>
                <SelectItem value="typescript">TypeScript</SelectItem>
                <SelectItem value="css">CSS</SelectItem>
                <SelectItem value="html">HTML</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="flex-grow overflow-y-auto p-4">
          {filteredQuestions.length > 0 ? (
            !isGameComplete ? (
              <>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-gray-600">
                    Question {currentQuestionIndex + 1} of{" "}
                    {filteredQuestions.length}
                  </span>
                  <span className="font-semibold text-primary">
                    {currentQuestion.topic.toUpperCase()}
                  </span>
                </div>
                <p className="mb-2 text-base font-medium sm:text-lg">
                  {currentQuestion.question}
                </p>
                <pre className="max-h-50 mb-4 overflow-auto rounded-lg bg-secondary p-2 text-xs sm:p-4">
                  <code>{currentQuestion.code}</code>
                </pre>
                <RadioGroup
                  value={selectedAnswer}
                  onValueChange={setSelectedAnswer}
                  className="space-y-2"
                >
                  {currentQuestion.options.map((option, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <RadioGroupItem value={option} id={`option-${index}`} />
                      <Label
                        htmlFor={`option-${index}`}
                        className="text-sm sm:text-base"
                      >
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </>
            ) : (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <Trophy className="mb-4 h-16 w-16 text-yellow-400" />
                <h2 className="mb-4 text-2xl font-bold">Quiz Complete!</h2>
                <p className="mb-2 text-lg">
                  Your score: {score} / {filteredQuestions.length}
                </p>
                <p className="text-md mb-4">
                  {score === filteredQuestions.length
                    ? "Perfect score! You're a bug-finding expert!"
                    : score > filteredQuestions.length / 2
                      ? "Great job! You've got a good eye for bugs."
                      : "Keep practicing! You'll be a bug-finding pro in no time."}
                </p>
                <Button onClick={handleReset}>Play Again</Button>
              </div>
            )
          ) : (
            <div className="flex h-full flex-col items-center justify-center">
              <p className="mb-4 text-lg">
                No questions available for the selected topic.
              </p>
              <p className="text-md mb-4">
                Please select a different topic to play.
              </p>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex flex-col items-start space-y-4 p-4">
          {filteredQuestions.length > 0 && !isGameComplete && (
            <div className="flex w-full flex-wrap gap-2">
              {!showResult && (
                <Button
                  onClick={handleSubmit}
                  disabled={!selectedAnswer}
                  className="w-full sm:w-auto"
                >
                  Submit Answer
                </Button>
              )}
              {showResult && (
                <Button
                  onClick={handleNextQuestion}
                  className="w-full sm:w-auto"
                >
                  {currentQuestionIndex < filteredQuestions.length - 1
                    ? "Next Question"
                    : "Finish Quiz"}
                </Button>
              )}
            </div>
          )}
          {filteredQuestions.length > 0 && (
            <div className="mt-2 text-sm text-gray-600">
              Score: {score}/{filteredQuestions.length}
            </div>
          )}
        </CardFooter>
      </Card>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle
              className={`${
                selectedAnswer === currentQuestion?.correctAnswer
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              {selectedAnswer === currentQuestion?.correctAnswer
                ? "Correct!"
                : "Incorrect"}
            </DialogTitle>
          </DialogHeader>
          <div className="mt-2 text-sm">
            <p className="mb-2">
              {selectedAnswer === currentQuestion?.correctAnswer
                ? currentQuestion?.explanation
                : currentQuestion?.incorrectExplanations[selectedAnswer]}
            </p>
            {selectedAnswer !== currentQuestion?.correctAnswer && (
              <div className="mt-2 flex items-start space-x-2 text-blue-600">
                <HelpCircle className="mt-1 h-5 w-5 flex-shrink-0" />
                <p>{currentQuestion?.hint}</p>
              </div>
            )}
            <div className="mt-4">
              <p className="mb-2 font-semibold">Additional Resources:</p>
              {currentQuestion?.resources.map((resource, index) => (
                <div key={index}>
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-primary hover:underline"
                  >
                    <BookOpen className="mr-1 h-4 w-4" />
                    {resource.text}
                  </a>
                </div>
              ))}
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleNextQuestion}>
              {currentQuestionIndex < filteredQuestions.length - 1
                ? "Next Question"
                : "Finish Quiz"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
