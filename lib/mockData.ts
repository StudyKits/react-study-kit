import { PiCards } from "react-icons/pi";
import { SiAmazon, SiApple, SiGoogle, SiMeta, SiNetflix } from "react-icons/si";

import { ChallengeProgress, Deck, Flashcard } from "./types";

const temp: Flashcard[] = [
  {
    id: "11",
    topic: "CSS Basics",
    question: "What does CSS stand for?",
    answer: "CSS stands for Cascading Style Sheets.",
  },
  {
    id: "12",
    topic: "CSS Selectors",
    question: "How do you select an element with a class name 'button'?",
    answer:
      "You select an element with a class 'button' using the '.button' selector in CSS.",
  },
  {
    id: "13",
    topic: "CSS Styling",
    question: "How do you make text bold in CSS?",
    answer:
      "You make text bold using the 'font-weight' property set to 'bold' in CSS.",
  },
  {
    id: "14",
    topic: "CSS Box Model",
    question: "What properties make up the CSS Box Model?",
    answer:
      "The CSS Box Model is comprised of 'margin', 'border', 'padding', and 'content'.",
  },
  {
    id: "15",
    topic: "CSS Layout",
    question: "How do you center a block element horizontally?",
    answer:
      "You can center a block element horizontally by setting the left and right 'margin' to 'auto'.",
  },
];

export const customDecks: Deck[] = [
  {
    id: "6",
    title: "Interview with Amazon",
    cards: temp,
    type: "custom",
    icon: PiCards,
    shared: true,
  },
  {
    id: "7",
    title: "Nightly Review",
    cards: temp,
    type: "custom",
    icon: PiCards,
    shared: true,
  },
  {
    id: "8",
    title: "Most missed",
    cards: temp,
    type: "custom",
    icon: PiCards,
    shared: true,
  },
  {
    id: "9",
    title: "Most asked at Google",
    cards: temp,
    type: "community",
    icon: PiCards,
    shared: true,
  },
  {
    id: "10",
    title: "Senior React Engineer",
    cards: temp,
    type: "community",
    icon: PiCards,
    shared: true,
  },
  {
    id: "11",
    title: "Staff Engineer",
    cards: temp,
    type: "community",
    icon: PiCards,
    shared: true,
  },
  {
    id: "12",
    title: "Meta",
    cards: temp,
    type: "community",
    icon: SiMeta,
    shared: true,
  },
  {
    id: "13",
    title: "Apple",
    cards: temp,
    type: "community",
    icon: SiApple,
    shared: true,
  },
  {
    id: "14",
    title: "Amazon",
    cards: temp,
    type: "community",
    icon: SiAmazon,
    shared: true,
  },
  {
    id: "15",
    title: "Netflix",
    cards: temp,
    type: "community",
    icon: SiNetflix,
    shared: true,
  },
  {
    id: "16",
    title: "Google",
    cards: temp,
    type: "community",
    icon: SiGoogle,
    shared: true,
  },
];

export const challengeProgress: Record<string, ChallengeProgress> = {
  CSS: {
    numCompleted: 3,
    totalChallenges: 9,
  },
  HTML: {
    numCompleted: 4,
    totalChallenges: 9,
  },
  JavaScript: {
    numCompleted: 5,
    totalChallenges: 9,
  },
  React: {
    numCompleted: 6,
    totalChallenges: 9,
  },
  TypeScript: {
    numCompleted: 7,
    totalChallenges: 9,
  },
};
