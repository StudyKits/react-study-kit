"use client";

import { useCallback, useMemo, useState } from "react";

import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  HelpCircle,
} from "lucide-react";
import Confetti from "react-confetti";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Define the Question interface
interface Question {
  id: number;
  topic: "react" | "javascript" | "typescript" | "css" | "html";
  code: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  incorrectExplanations: {
    [key: string]: string;
  };
  hint: string;
  resources: {
    text: string;
    url: string;
  }[];
}

// Define the questions array
const questions: Question[] = [
  {
    id: 1,
    topic: "react",
    code: `
function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
    setCount(count + 1);
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>Increment</button>
    </div>
  );
}`,
    question: "What's the bug in this React counter component?",
    options: [
      "The useState hook is used incorrectly",
      "The increment function is not defined properly",
      "setCount is called twice with the same value",
      "The button's onClick event is not set correctly",
    ],
    correctAnswer: "setCount is called twice with the same value",
    explanation:
      "The bug is that setCount is called twice with the same value of count. In React, state updates are batched for performance reasons. When you call setCount(count + 1) twice in succession, both calls are using the same value of count from the current render. To fix this, you could use the functional form of setState: setCount(prevCount => prevCount + 1) for both calls, which ensures you're working with the most up-to-date state value.",
    incorrectExplanations: {
      "The useState hook is used incorrectly":
        "The useState hook is actually used correctly here. The issue lies in how the state is updated, not in how it's initialized.",
      "The increment function is not defined properly":
        "The increment function is defined correctly as an arrow function. The problem is within the function's implementation.",
      "The button's onClick event is not set correctly":
        "The onClick event is set correctly on the button. The issue is with the state update logic inside the increment function.",
    },
    hint: "Think about how React batches state updates and how you can ensure you're always working with the most recent state.",
    resources: [
      {
        text: "React State Updates",
        url: "https://reactjs.org/docs/state-and-lifecycle.html#state-updates-may-be-asynchronous",
      },
      {
        text: "Using the State Hook",
        url: "https://reactjs.org/docs/hooks-state.html",
      },
    ],
  },
  // Add more questions here...
];

export default function Component() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [selectedTopic, setSelectedTopic] = useState<string>("all");
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isReviewMode, setIsReviewMode] = useState(false);

  const filteredQuestions = useMemo(() => {
    return questions.filter(
      (q) => selectedTopic === "all" || q.topic === selectedTopic,
    );
  }, [selectedTopic]);

  const currentQuestion: Question | undefined =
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
      setIsReviewMode(true);
    }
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
  }, []);

  const shuffleQuestions = useCallback(() => {
    handleReset();
  }, [handleReset]);

  if (!currentQuestion) {
    return <div>No questions available for the selected topic.</div>;
  }

  return (
    <Card className="size-full">
      {showConfetti && <Confetti />}
      <CardHeader>
        <CardTitle className="text-2xl font-bold">
          Find the Bug: Web Development Quiz
        </CardTitle>
        <div className="mt-4 flex space-x-4">
          <Select onValueChange={setSelectedTopic}>
            <SelectTrigger className="w-[180px]">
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
      <CardContent>
        <div className="mb-4 flex items-center justify-between">
          <span className="text-sm text-gray-600">
            Question {currentQuestionIndex + 1} of {filteredQuestions.length}
          </span>
          <span className="text-sm font-semibold text-primary">
            {currentQuestion.topic.toUpperCase()}
          </span>
        </div>
        <p className="mb-4 text-lg font-medium">{currentQuestion.question}</p>
        <pre className="mb-4 overflow-x-auto rounded-lg bg-secondary p-4">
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
              <Label htmlFor={`option-${index}`}>{option}</Label>
            </div>
          ))}
        </RadioGroup>
      </CardContent>
      <CardFooter className="flex flex-col items-start space-y-4">
        {showResult && (
          <div
            className={`flex items-start space-x-2 ${selectedAnswer === currentQuestion.correctAnswer ? "text-green-600" : "text-red-600"}`}
          >
            {selectedAnswer === currentQuestion.correctAnswer ? (
              <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0" />
            ) : (
              <AlertCircle className="mt-1 h-5 w-5 flex-shrink-0" />
            )}
            <div>
              <p className="font-semibold">
                {selectedAnswer === currentQuestion.correctAnswer
                  ? "Correct!"
                  : "Incorrect."}
              </p>
              <p className="mt-2">
                {selectedAnswer === currentQuestion.correctAnswer
                  ? currentQuestion.explanation
                  : currentQuestion.incorrectExplanations[selectedAnswer]}
              </p>
              {selectedAnswer !== currentQuestion.correctAnswer && (
                <div className="mt-2 flex items-start space-x-2 text-blue-600">
                  <HelpCircle className="mt-1 h-5 w-5 flex-shrink-0" />
                  <p>{currentQuestion.hint}</p>
                </div>
              )}
              <div className="mt-4">
                <p className="mb-2 font-semibold">Additional Resources:</p>
                <ul className="list-inside list-disc">
                  {currentQuestion.resources.map((resource, index) => (
                    <li key={index}>
                      <a
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-blue-600 hover:underline"
                      >
                        <BookOpen className="mr-1 h-4 w-4" />
                        {resource.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
        <div className="flex space-x-2">
          {!isReviewMode && (
            <>
              {!showResult && (
                <Button onClick={handleSubmit} disabled={!selectedAnswer}>
                  Submit Answer
                </Button>
              )}
              {showResult &&
                currentQuestionIndex < filteredQuestions.length - 1 && (
                  <Button onClick={handleNextQuestion}>Next Question</Button>
                )}
              {showResult &&
                currentQuestionIndex === filteredQuestions.length - 1 && (
                  <Button onClick={handleNextQuestion}>Review Answers</Button>
                )}
            </>
          )}
          {isReviewMode && (
            <>
              <Button
                onClick={handlePreviousQuestion}
                disabled={currentQuestionIndex === 0}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous
              </Button>
              <Button
                onClick={handleNextQuestion}
                disabled={currentQuestionIndex === filteredQuestions.length - 1}
              >
                Next
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </>
          )}
          <Button onClick={shuffleQuestions} variant="outline">
            Shuffle Questions
          </Button>
        </div>
        <div className="text-sm text-gray-600">
          Score: {score}/{filteredQuestions.length}
        </div>
        {isReviewMode && (
          <Button onClick={handleReset} className="mt-4">
            Restart Quiz
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
