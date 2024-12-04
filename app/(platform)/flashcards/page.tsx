"use client";
import { useEffect, useState } from "react";

import { ChevronLeft, ChevronRight, List, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cssFlashcards } from "@/content/flashcards/css";
import { htmlFlashcards } from "@/content/flashcards/html";
import { javascriptFlashcards } from "@/content/flashcards/javascript";
import { reactFlashcards } from "@/content/flashcards/react";
import { reactHooksFlashcards } from "@/content/flashcards/reactHooks";
import { typescriptFlashcards } from "@/content/flashcards/typescript";

import Flashcard from "./components/Flashcard";
import FlashcardList from "./components/FlashcardList";
import ProgressBar from "./components/ProgressBar";

const flashcardSets = {
  javascript: {
    title: "JavaScript",
    cards: javascriptFlashcards,
    color: "bg-yellow-500",
  },
  typescript: {
    title: "TypeScript",
    cards: typescriptFlashcards,
    color: "bg-blue-500",
  },
  react: {
    title: "React",
    cards: reactFlashcards,
    color: "bg-red-500",
  },
  "react-hooks": {
    title: "React Hooks",
    cards: reactHooksFlashcards,
    color: "bg-cyan-500",
  },
  html: {
    title: "HTML",
    cards: htmlFlashcards,
    color: "bg-orange-500",
  },
  css: {
    title: "CSS",
    cards: cssFlashcards,
    color: "bg-pink-500",
  },
} as const;

export default function FlashcardsPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<keyof typeof flashcardSets>("javascript");
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [completedCards, setCompletedCards] = useState<number[]>([]);
  const [showList, setShowList] = useState(false);

  const currentDeck = flashcardSets[selectedCategory];

  useEffect(() => {
    const savedProgress = localStorage.getItem(
      `flashcards-${selectedCategory}-progress`,
    );
    if (savedProgress) {
      setCompletedCards(JSON.parse(savedProgress));
    }
  }, [selectedCategory]);

  useEffect(() => {
    localStorage.setItem(
      `flashcards-${selectedCategory}-progress`,
      JSON.stringify(completedCards),
    );
  }, [completedCards, selectedCategory]);

  const handleNextCard = () => {
    if (currentCardIndex < currentDeck.cards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
    }
  };

  const handlePrevCard = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(currentCardIndex - 1);
    }
  };

  const handleMarkCompleted = () => {
    const currentCardId = currentDeck.cards[currentCardIndex].id;
    if (completedCards.includes(currentCardId)) {
      setCompletedCards(completedCards.filter((id) => id !== currentCardId));
    } else {
      setCompletedCards([...completedCards, currentCardId]);
    }
  };

  const handleReset = () => {
    setCompletedCards([]);
    setCurrentCardIndex(0);
  };

  const handleCategoryChange = (category: keyof typeof flashcardSets) => {
    setSelectedCategory(category);
    setCurrentCardIndex(0);
    setCompletedCards([]);
  };

  return (
    <main className="flex flex-col items-center justify-between md:p-6">
      <div className="flex w-full max-w-6xl flex-col items-center">
        <div className="mb-8 flex items-center gap-6">
          <h1 className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
            Flashcards
          </h1>
          <Select
            value={selectedCategory}
            onValueChange={(value) =>
              handleCategoryChange(value as keyof typeof flashcardSets)
            }
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(flashcardSets).map(([key, value]) => (
                <SelectItem key={key} value={key}>
                  {value.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <ProgressBar
          current={completedCards.length}
          total={currentDeck.cards.length}
        />
      </div>
      <div className="my-8 flex h-[800px] w-full max-w-6xl gap-6">
        <div
          className={`${showList ? "w-1/3" : "w-0 overflow-hidden"} transition-all duration-300`}
        >
          <FlashcardList
            flashcards={currentDeck.cards}
            onSelectCard={setCurrentCardIndex}
            currentCardIndex={currentCardIndex}
          />
        </div>
        <div
          className={`${showList ? "w-2/3" : "w-full"} transition-all duration-300`}
        >
          <Flashcard card={currentDeck.cards[currentCardIndex]} />
        </div>
      </div>
      <div className="flex w-full max-w-4xl items-center justify-between">
        <Button
          onClick={() => setShowList(!showList)}
          variant="outline"
          size="icon"
        >
          <List className="h-4 w-4" />
        </Button>
        <div className="flex justify-center space-x-4">
          <Button
            onClick={handlePrevCard}
            disabled={currentCardIndex === 0}
            variant="outline"
            size="icon"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            onClick={handleMarkCompleted}
            variant={
              completedCards.includes(currentDeck.cards[currentCardIndex].id)
                ? "destructive"
                : "default"
            }
          >
            {completedCards.includes(currentDeck.cards[currentCardIndex].id)
              ? "Mark Incomplete"
              : "Mark Completed"}
          </Button>
          <Button
            onClick={handleNextCard}
            disabled={currentCardIndex === currentDeck.cards.length - 1}
            variant="outline"
            size="icon"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        <Button
          onClick={handleReset}
          variant="ghost"
          className="text-neutral-400 hover:text-white"
        >
          <RotateCcw className="mr-2 h-4 w-4" />
          Reset Progress
        </Button>
      </div>
    </main>
  );
}
