import React from "react";

import { Button } from "@/components/ui/button";

import { Flashcard } from "../data/flashcards";

interface FlashcardListProps {
  flashcards: Flashcard[];
  onSelectCard: (index: number) => void;
  currentCardIndex: number;
}

const FlashcardList: React.FC<FlashcardListProps> = ({
  flashcards,
  onSelectCard,
  currentCardIndex,
}) => {
  return (
    <div className="flex h-full flex-col rounded-lg bg-neutral-800 p-4">
      <h2 className="mb-4 text-xl font-semibold">Flashcards</h2>
      <ul className="flex-grow space-y-2 overflow-y-auto">
        {flashcards.map((card, index) => (
          <li key={card.id}>
            <Button
              variant={index === currentCardIndex ? "default" : "outline"}
              className="w-full justify-start text-left"
              onClick={() => onSelectCard(index)}
            >
              {card.question}
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FlashcardList;
