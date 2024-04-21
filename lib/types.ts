import { ElementType } from "react";

export type Resource = {
  title: string;
  url: string;
};

export type topic = "React" | "HTML" | "CSS" | "JavaScript" | "TypeScript";

// Templates Ref: https://sandpack.codesandbox.io/docs/getting-started/usage#templates
export type template = "vanilla" | "static" | "react";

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
  cards?: Flashcard[];
  type: "standard" | "custom" | "community";
  icon?: ElementType;
  shared: boolean;
};

export type Question = {
  id: number;
  title: string;
  description: string;
  difficulty: string;
  topic: topic;
  completed: boolean;
  lastViewed: string;
  numberOfAttempts: number;
  href: string;
  status?: "Not completed" | "Complete" | "Attempted";
};

export type TopicName = "React" | "HTML" | "CSS" | "JavaScript" | "TypeScript";

export type Topic = {
  name: TopicName;
  icon: ElementType;
  questions: Question[];
};

export interface FileConfiguration {
  code: string;
  readOnly: boolean;
  active: boolean;
  hidden: boolean;
}

export interface QuestionConfiguration {
  files: { [filePath: string]: FileConfiguration };
  customSetup: {
    dependencies: { [packageName: string]: string };
  };
  template: template;
}

export interface QuestionProgress {
  numCompleted: number;
  totalQuestions: number;
}
