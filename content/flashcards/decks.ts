import {
  SiCss3,
  SiHtml5,
  SiJavascript,
  SiReact,
  SiTypescript,
} from "react-icons/si";

// eslint-disable-next-line import/order
import { Deck } from "../../lib/types";
import { cssCards } from "./css/flashcards";
import { htmlCards } from "./html/flashcards";
import { javascripCards } from "./javascript/flashcards";
import { reactCards } from "./react/flashcards";
import { typescriptCards } from "./typescript/flashcards";

export const standardDecks: Deck[] = [
  {
    id: "1",
    title: "React",
    cards: reactCards,
    type: "standard",
    icon: SiReact,
    shared: true,
  },
  {
    id: "2",
    title: "JavaScript",
    cards: javascripCards,
    type: "standard",
    icon: SiJavascript,
    shared: true,
  },
  {
    id: "3",
    title: "TypeScript",
    cards: typescriptCards,
    type: "standard",
    icon: SiTypescript,
    shared: true,
  },
  {
    id: "4",
    title: "HTML",
    cards: htmlCards,
    type: "standard",
    icon: SiHtml5,
    shared: true,
  },
  {
    id: "5",
    title: "CSS",
    cards: cssCards,
    type: "standard",
    icon: SiCss3,
    shared: true,
  },
];
