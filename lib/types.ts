import { ElementType } from "react";

export type Resource = {
  title: string;
  url: string;
};

export type Flashcard = {
  id: string;
  topic: string;
  question: string;
  answer: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  hint?: string;
  resources?: Resource[];
};

export type Deck = {
  id: string;
  title: string;
  cards: Flashcard[];
  type: "standard" | "custom" | "community";
  icon: ElementType;
  shared: boolean;
};
