import { ElementType } from "react";

export type Resource = {
  title: string;
  url: string;
};

// Templates Ref: https://sandpack.codesandbox.io/docs/getting-started/usage#templates
export type template = "vanilla" | "static" | "react" | "react-ts";

export type Flashcard = {
  id: string;
  answer: string;
  hint?: string;
  question: string;
  resources?: Resource[];
  topic: string;
};

export type Submission = {};

export type Deck = {
  id: string;
  title: string;
  cards?: Flashcard[];
  type: "standard" | "custom" | "community";
  icon?: ElementType;
  shared: boolean;
};

export type Challenge = {
  id: number;
  description: string;
  difficulty: string;
  handle: string;
  title: string;
  lastUpdated: string;
  tags: string[];
  accessLevel: string;
  status: string;
};

export type TopicHandle =
  | "css"
  | "html"
  | "javascript"
  | "react"
  | "typescript";

export type Topic = {
  handle: TopicHandle;
  name: string;
  icon: ElementType;
};

export type topicsHeader = {
  title: string;
  href: string;
  description: string;
  iconName: string;
};

export type TopicMetadata = {
  challengesCount: number;
};

export interface FileConfiguration {
  code: string;
  readOnly: boolean;
}

export interface ChallengeConfiguration {
  files: { [filePath: string]: FileConfiguration };
  customSetup: {
    dependencies: { [packageName: string]: string };
  };
  options: {
    visibleFiles: string[];
    activeFile: string;
    externalResources?: string[];
    classes?: Record<string, string>;
  };
  template: template;
}

export interface ChallengeProgress {
  numCompleted: number;
  totalChallenges: number;
}

interface CodeBlock {
  code: string;
  readOnly?: boolean;
  active?: boolean;
  hidden?: boolean;
}

export interface SandpackBundlerFiles {
  [fileName: string]: CodeBlock;
}

export interface Page {
  pageTitle: string;
  path: string;
}

export interface Section {
  sectionTitle: string;
  pages: Page[];
}

export interface Guide {
  category: string;
  path: string;
  sections: Section[];
}

export interface FindTheBugQuestion {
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

export type TopicColors = {
  [key: string]: string;
};

export type TabContentType =
  | "editor"
  | "preview"
  | "console"
  | "whiteboard"
  | "description"
  | "solutions"
  | "notes"
  | "challenges"
  | "file-explorer"
  | "saved-code"
  | "tests";

export interface Flashcardv2 {
  id: number;
  question: string;
  answer: string;
  code?: string;
  explanation: string;
  tips: string[];
  resources: Array<{ title: string; url: string }>;
}

export interface FlashcardTopic {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name
  gradient: {
    from: string;
    to: string;
  };
  flashcards: Flashcardv2[];
}
