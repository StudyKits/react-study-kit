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

export type Question = {
  id: number;
  title: string;
  description: string;
  difficulty: string;
  topic: "React" | "HTML" | "CSS" | "JavaScript" | "TypeScript";
  completed: boolean;
  lastViewed: string;
  numberOfAttempts: number;
  href: string;
  status?: "Not completed" | "Complete" | "Attempted";
};

export type Topic = {
  name: string;
  icon: ElementType;
  questions: Question[];
};
