"use client";

import { useEffect, useState } from "react";

import { ChevronLeft, ChevronRight, List, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";

import Flashcard from "./components/Flashcard";
import FlashcardList from "./components/FlashcardList";
import ProgressBar from "./components/ProgressBar";
import { flashcards } from "./data/flashcards";

export default function Home() {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [completedCards, setCompletedCards] = useState<number[]>([]);
  const [showList, setShowList] = useState(false);

  useEffect(() => {
    const savedProgress = localStorage.getItem("flashcardsProgress");
    if (savedProgress) {
      setCompletedCards(JSON.parse(savedProgress));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("flashcardsProgress", JSON.stringify(completedCards));
  }, [completedCards]);

  const handleNextCard = () => {
    if (currentCardIndex < flashcards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
    }
  };

  const handlePrevCard = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(currentCardIndex - 1);
    }
  };

  const handleMarkCompleted = () => {
    const currentCardId = flashcards[currentCardIndex].id;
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

  const toggleList = () => {
    setShowList(!showList);
  };

  return (
    <main className="flex flex-col items-center justify-between bg-neutral-950 p-4 text-white md:p-6">
      <div className="flex w-full max-w-6xl flex-col items-center">
        <h1 className="mb-8 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-center text-3xl font-bold text-transparent md:text-4xl">
          React Hooks
        </h1>
        <ProgressBar
          current={completedCards.length}
          total={flashcards.length}
        />
      </div>
      <div className="my-8 flex h-[600px] w-full max-w-6xl gap-6">
        <div
          className={`${showList ? "w-1/3" : "w-0 overflow-hidden"} transition-all duration-300`}
        >
          <FlashcardList
            flashcards={flashcards}
            onSelectCard={(index: number) => setCurrentCardIndex(index)}
            currentCardIndex={currentCardIndex}
          />
        </div>
        <div
          className={`${showList ? "w-2/3" : "w-full"} transition-all duration-300`}
        >
          <Flashcard card={flashcards[currentCardIndex]} />
        </div>
      </div>
      <div className="flex w-full max-w-4xl flex-col items-center">
        <div className="mb-4 flex justify-center space-x-4">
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
              completedCards.includes(flashcards[currentCardIndex].id)
                ? "destructive"
                : "default"
            }
          >
            {completedCards.includes(flashcards[currentCardIndex].id)
              ? "Mark Incomplete"
              : "Mark Completed"}
          </Button>
          <Button
            onClick={handleNextCard}
            disabled={currentCardIndex === flashcards.length - 1}
            variant="outline"
            size="icon"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button onClick={toggleList} variant="outline" size="icon">
            <List className="h-4 w-4" />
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
