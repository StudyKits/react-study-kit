"use client";

import Whiteboard from "@/components/Whiteboard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { standardDecks } from "@/lib/mockData";
import { Deck } from "@/lib/types";
import { CheckIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { useState } from "react";

export default function FlashcardsPage() {
  const [selectedDeck, setSelectedDeck] = useState<Deck>(standardDecks[0]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [knowCards, setKnowCards] = useState<Set<string>>(new Set());
  const [stillLearningCards, setStillLearningCards] = useState<Set<string>>(
    new Set()
  );
  const [filter, setFilter] = useState<"all" | "know" | "stillLearning">("all");

  const currentCard = selectedDeck.cards[currentIndex];

  const filteredCards = selectedDeck.cards.filter((card) => {
    if (filter === "know") return knowCards.has(card.id);
    if (filter === "stillLearning") return stillLearningCards.has(card.id);
    return true;
  });

  const handleFilterChange = (newFilter: "all" | "know" | "stillLearning") => {
    setFilter(newFilter);
    setCurrentIndex(0);
  };

  const flipCard = () => setFlipped(!flipped);

  const goToPrevCard = () => {
    setFlipped(false);
    setCurrentIndex((prevIndex) => {
      const totalCards = selectedDeck.cards.length;
      return (prevIndex - 1 + totalCards) % totalCards;
    });
  };

  const goToNextCard = () => {
    setFlipped(false);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % selectedDeck.cards.length);
  };

  const markAsKnow = () => {
    const updatedKnowCards = new Set(knowCards.add(currentCard.id));
    const updatedStillLearningCards = new Set(stillLearningCards);
    updatedStillLearningCards.delete(currentCard.id);

    setKnowCards(updatedKnowCards);
    setStillLearningCards(updatedStillLearningCards);

    goToNextCard();
  };

  const markAsStillLearning = () => {
    const updatedStillLearningCards = new Set(
      stillLearningCards.add(currentCard.id)
    );
    const updatedKnowCards = new Set(knowCards);
    updatedKnowCards.delete(currentCard.id);

    setStillLearningCards(updatedStillLearningCards);
    setKnowCards(updatedKnowCards);

    goToNextCard();
  };

  const handleValueChange = (value: string) => {
    const selectedDeck = standardDecks.find((deck) => deck.id === value);
    if (selectedDeck) setSelectedDeck(selectedDeck);
  };

  return (
    <div className="h-full">
      <ResizablePanelGroup direction="horizontal">
        <ResizablePanel defaultSize={25}>
          <div className="p-4 overflow-auto">
            <Select onValueChange={handleValueChange} defaultValue="1">
              <SelectTrigger className="">
                <SelectValue placeholder="Decks" />
              </SelectTrigger>
              <SelectContent>
                {standardDecks.map((deck) => (
                  <SelectItem
                    key={deck.id}
                    className="w-full text-left"
                    value={deck.id}
                  >
                    {deck.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex justify-center space-x-2 p-4">
            <Button
              onClick={() => handleFilterChange("all")}
              className={
                filter === "all"
                  ? "bg-blue-500 text-white text-xs"
                  : "bg-gray-200 text-black"
              }
            >
              Show All
            </Button>
            <Button
              onClick={() => handleFilterChange("know")}
              className={
                filter === "know"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 text-black"
              }
            >
              Know
            </Button>
            <Button
              onClick={() => handleFilterChange("stillLearning")}
              className={
                filter === "stillLearning"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 text-black"
              }
            >
              Still Learning
            </Button>
          </div>
          <div className="p-5 h-full">
            {filteredCards.map((card, index) => (
              <div
                className={`mt-3 p-2 cursor-pointer ${
                  currentIndex === index ? "ring-2 ring-offset-2 font-bold" : ""
                } ${
                  knowCards.has(card.id)
                    ? "bg-green-300 text-green-800"
                    : stillLearningCards.has(card.id)
                    ? "bg-red-300 text-red-800"
                    : "bg-white text-black"
                }`}
                key={card.id}
                onClick={() => setCurrentIndex(index)}
              >
                {card.topic}
              </div>
            ))}
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={75}>
          <ResizablePanelGroup direction="vertical">
            <ResizablePanel defaultSize={50}>
              <div className="flex flex-col p-4 h-full">
                <div className="flex justify-between p-4">
                  <div className="text-red-500 flex items-center space-x-2">
                    <div className="text-xs border-red-500 border p-2">
                      {stillLearningCards.size}
                    </div>
                    <div className="text-sm">Still Learning</div>
                  </div>
                  <div>{currentCard.topic}</div>
                  <div className="text-green-500 flex items-center space-x-2">
                    <div className="text-xs border-green-500 border p-2">
                      {knowCards.size}
                    </div>
                    <div className="text-sm">Know</div>
                  </div>
                </div>
                <Card className="h-full w-full p-4 shadow-md rounded-lg flex flex-col justify-between">
                  <div
                    onClick={flipCard}
                    className="flex flex-col cursor-pointer flex-1 items-center justify-center"
                  >
                    {flipped ? (
                      <>
                        <div className="text-center text-xl font-semibold">
                          {currentCard.answer}
                        </div>
                        {currentCard.resources && (
                          <div className="mt-4">
                            {currentCard.resources.map((resource, index) => (
                              <a
                                key={index}
                                href={resource.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-500 hover:text-blue-600 block"
                              >
                                {resource.title}
                              </a>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="text-center text-xl font-semibold">
                        {currentCard.question}
                      </div>
                    )}
                  </div>
                  <div className="flex justify-center space-x-4">
                    <Button
                      onClick={markAsStillLearning}
                      className="border p-3 rounded-lg hover:bg-red-300"
                    >
                      <XMarkIcon className="h-7 w-7 text-red-500" />
                    </Button>
                    <Button
                      onClick={markAsKnow}
                      className="border p-3 rounded-lg hover:bg-green-300"
                    >
                      <CheckIcon className="h-7 w-7 text-green-500" />
                    </Button>
                  </div>
                </Card>
                <div className="flex justify-between p-4">
                  <Button
                    className="flex items-center space-x-2 text-sm"
                    variant={"secondary"}
                    onClick={goToPrevCard}
                  >
                    Prev
                  </Button>
                  <Button
                    className="flex items-center space-x-2 text-sm"
                    variant={"secondary"}
                    onClick={goToNextCard}
                  >
                    Next
                  </Button>
                </div>
              </div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={50}>
              <div className="flex flex-col p-4 h-full">
                <Whiteboard />
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}
