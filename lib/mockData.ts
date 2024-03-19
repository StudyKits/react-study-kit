import { PiCards } from "react-icons/pi";
import {
  SiAmazon,
  SiApple,
  SiCss3,
  SiGoogle,
  SiHtml5,
  SiJavascript,
  SiMeta,
  SiNetflix,
  SiReact,
  SiTypescript,
} from "react-icons/si";
import * as SiIcons from "react-icons/si";

import { Deck, Flashcard, QuestionProgress, Topic, TopicName } from "./types";

const react: Flashcard[] = [
  {
    id: "21",
    topic: "React Fundamentals",
    level: "Beginner",
    hint: "test hint",
    question:
      "What are the differences between functional and class components in React?",
    answer:
      "Class components allow you to use additional features such as local state and lifecycle methods, whereas functional components do not without hooks. With the introduction of hooks in React 16.8, functional components can now work with state and other React features.",
    resources: [
      {
        title: "Hooks at a Glance",
        url: "https://reactjs.org/docs/hooks-intro.html",
      },
      {
        title: "React.Component",
        url: "https://reactjs.org/docs/react-component.html",
      },
      {
        title: "Components and Props",
        url: "https://reactjs.org/docs/components-and-props.html",
      },
    ],
  },
  {
    id: "22",
    topic: "React State Management",
    level: "Beginner",
    question: "How would you lift state up in React and why might you do it?",
    answer:
      "Lifting state up involves moving state to the closest common ancestor of the components that need it. This is done so multiple components can share and have access to the same state.",
    resources: [
      {
        title: "Hooks at a Glance",
        url: "https://reactjs.org/docs/hooks-intro.html",
      },
      {
        title: "React.Component",
        url: "https://reactjs.org/docs/react-component.html",
      },
      {
        title: "Components and Props",
        url: "https://reactjs.org/docs/components-and-props.html",
      },
    ],
  },
  {
    id: "23",
    topic: "React Lifecycle",
    level: "Beginner",
    question: "Can you describe the lifecycle of a React component?",
    answer:
      "A React component lifecycle can be defined in three stages: Mounting (component being inserted into the DOM), Updating (component being re-rendered due to state or props changes), and Unmounting (component being removed from the DOM).",
  },
  {
    id: "24",
    topic: "React Hooks",
    level: "Beginner",
    question: "What is the use of the useEffect hook in React?",
    answer:
      "The useEffect hook is used to perform side effects in functional components, such as data fetching, subscriptions, or manually changing the DOM. It's similar to lifecycle methods like componentDidMount, componentDidUpdate, and componentWillUnmount in class components.",
  },
  {
    id: "25",
    topic: "React Performance",
    level: "Beginner",
    question: "How can you prevent unnecessary re-renders in React?",
    answer:
      "Unnecessary re-renders can be prevented using PureComponent, React.memo for functional components, and shouldComponentUpdate lifecycle method for class components. Additionally, avoiding anonymous functions or objects in render methods can help.",
    resources: [
      {
        title: "Hooks at a Glance",
        url: "https://reactjs.org/docs/hooks-intro.html",
      },
      {
        title: "React.Component",
        url: "https://reactjs.org/docs/react-component.html",
      },
      {
        title: "Components and Props",
        url: "https://reactjs.org/docs/components-and-props.html",
      },
    ],
  },
  {
    id: "26",
    topic: "React Patterns",
    level: "Beginner",
    question: "What is a higher-order component in React?",
    answer:
      "A higher-order component (HOC) is a function that takes a component and returns a new component, thereby extending the original component's functionality.",
  },
  {
    id: "27",
    topic: "React Data Flow",
    level: "Beginner",
    question: "What is the significance of keys in React lists?",
    answer:
      "Keys help React identify which items have changed, are added, or are removed. Keys should be given to the elements inside the array to give the elements a stable identity.",
  },
  {
    id: "28",
    topic: "React Context API",
    level: "Beginner",
    question: "What is the purpose of the Context API in React?",
    answer:
      "The Context API allows passing data through the component tree without having to pass props down manually at every level. It's useful for sharing data that can be considered “global” for a tree of React components, such as the current authenticated user or theme.",
  },
  {
    id: "29",
    topic: "React Best Practices",
    level: "Beginner",
    question:
      "Why is it not recommended to modify the state directly in React?",
    answer:
      "Direct modification of the state does not trigger a re-render of the component. Instead, the setState() function or useState() hook should be used as they ensure the component reacts to the state change and updates accordingly.",
  },
  {
    id: "30",
    topic: "React Testing",
    level: "Beginner",
    question: "How would you test a React component?",
    answer:
      "React components can be tested using tools like Jest for unit testing and Enzyme or React Testing Library for component testing. These tests can include snapshot testing, rendering tests, and event simulation.",
  },
  {
    id: "31",
    topic: "React Best Practices",
    level: "Beginner",
    question:
      "Why is it not recommended to modify the state directly in React?",
    answer:
      "Direct modification of the state does not trigger a re-render of the component. Instead, the setState() function or useState() hook should be used as they ensure the component reacts to the state change and updates accordingly.",
  },
  {
    id: "32",
    topic: "React Testing",
    level: "Beginner",
    question: "How would you test a React component?",
    answer:
      "React components can be tested using tools like Jest for unit testing and Enzyme or React Testing Library for component testing. These tests can include snapshot testing, rendering tests, and event simulation.",
  },
  {
    id: "33",
    topic: "React Best Practices",
    level: "Beginner",
    question:
      "Why is it not recommended to modify the state directly in React?",
    answer:
      "Direct modification of the state does not trigger a re-render of the component. Instead, the setState() function or useState() hook should be used as they ensure the component reacts to the state change and updates accordingly.",
  },
  {
    id: "34",
    topic: "React Testing",
    level: "Beginner",
    question: "How would you test a React component?",
    answer:
      "React components can be tested using tools like Jest for unit testing and Enzyme or React Testing Library for component testing. These tests can include snapshot testing, rendering tests, and event simulation.",
  },
  {
    id: "35",
    topic: "React Best Practices",
    level: "Beginner",
    question:
      "Why is it not recommended to modify the state directly in React?",
    answer:
      "Direct modification of the state does not trigger a re-render of the component. Instead, the setState() function or useState() hook should be used as they ensure the component reacts to the state change and updates accordingly.",
  },
  {
    id: "36",
    topic: "React Testing",
    level: "Beginner",
    question: "How would you test a React component?",
    answer:
      "React components can be tested using tools like Jest for unit testing and Enzyme or React Testing Library for component testing. These tests can include snapshot testing, rendering tests, and event simulation.",
  },
];

// const javascript: Flashcard[] = [
//   {
//     topic: "JavaScript Fundamentals",
//     level: "Beginner",
//     question: "What is a variable in JavaScript?",
//     answer:
//       "A variable in JavaScript is a named space in memory that stores values. You declare it using 'var', 'let', or 'const'.",
//   },
//   {
//     topic: "JavaScript Fundamentals",
//     level: "Beginner",
//     question: "What is the difference between '=='' and '===' in JavaScript?",
//     answer:
//       "'==' checks for equality with coercion allowed, while '===' checks for equality without coercion (value and type must be the same).",
//   },
//   {
//     topic: "JavaScript Functions",
//     level: "Beginner",
//     question: "How do you create a function in JavaScript?",
//     answer:
//       "You can create a function using the 'function' keyword followed by a name, or by assigning a function to a variable.",
//   },
//   {
//     topic: "JavaScript Arrays",
//     level: "Beginner",
//     question: "How do you add an element to the end of an array?",
//     answer:
//       "You can add an element to the end of an array using the 'push()' method.",
//   },
//   {
//     topic: "JavaScript Objects",
//     level: "Beginner",
//     question: "How do you access the property 'age' of an object?",
//     answer:
//       "You can access the 'age' property of an object using dot notation (object.age) or bracket notation (object['age']).",
//   },
// ];

// const typescript: Flashcard[] = [
//   {
//     topic: "TypeScript Fundamentals",
//     level: "Beginner",
//     question: "What is TypeScript and how is it different from JavaScript?",
//     answer:
//       "TypeScript is a superset of JavaScript that adds static typing to the language. It is transpiled to plain JavaScript, and it helps catch errors early through its type system.",
//   },
//   {
//     topic: "TypeScript Types",
//     level: "Beginner",
//     question: "What are type annotations in TypeScript?",
//     answer:
//       "Type annotations in TypeScript are a way to record the intended contract of the function or variable. They can be used to specify the types of variables, function parameters, and object properties.",
//   },
//   {
//     topic: "TypeScript Compiler",
//     level: "Beginner",
//     question: "What is the purpose of the 'tsc' command?",
//     answer:
//       "The 'tsc' command is the TypeScript compiler and is used to compile TypeScript files (.ts) into JavaScript files (.js).",
//   },
//   {
//     topic: "TypeScript Interfaces",
//     level: "Beginner",
//     question: "What is an interface in TypeScript?",
//     answer:
//       "An interface in TypeScript is a structure that defines the contract in your application. It defines the syntax that any entity must adhere to.",
//   },
//   {
//     topic: "TypeScript Classes",
//     level: "Beginner",
//     question: "How do you define a class in TypeScript?",
//     answer:
//       "A class in TypeScript is defined with the 'class' keyword, and can include properties and methods. It can also implement interfaces for type checking.",
//   },
//   {
//     topic: "TypeScript Generics",
//     level: "Intermediate",
//     question: "What are generics in TypeScript?",
//     answer:
//       "Generics in TypeScript allow you to create reusable code components that work with any data type and maintain consistency. It's like providing a variable for types.",
//   },
//   {
//     topic: "TypeScript Utility Types",
//     level: "Intermediate",
//     question: "What are utility types and can you give an example?",
//     answer:
//       "Utility types in TypeScript provide common type transformations. For example, 'Partial<Type>' converts all properties of 'Type' to optional.",
//   },
//   {
//     topic: "TypeScript Enums",
//     level: "Beginner",
//     question: "What is an enum and how do you define one in TypeScript?",
//     answer:
//       "An enum is a way in TypeScript to give more friendly names to sets of numeric values. Define it using the 'enum' keyword followed by a set of named constants.",
//   },
//   {
//     topic: "TypeScript Advanced Types",
//     level: "Intermediate",
//     question: "What is a union type and how do you define one?",
//     answer:
//       "A union type is a type formed from two or more other types, representing values that may be any one of those types. You define it using the pipe ('|') symbol between the types.",
//   },
//   {
//     topic: "TypeScript Type Guards",
//     level: "Intermediate",
//     question: "What is a type guard in TypeScript?",
//     answer:
//       "A type guard is some expression that performs a runtime check that guarantees the type in some scope. For example, 'if (typeof x === 'string')' is a type guard.",
//   },
// ];

const html: Flashcard[] = [
  {
    id: "1",
    topic: "HTML Basics",
    level: "Beginner",
    question: "What does HTML stand for?",
    answer: "HTML stands for HyperText Markup Language.",
  },
  {
    id: "2",
    topic: "HTML Tags",
    level: "Beginner",
    question: "What is the purpose of the <p> tag in HTML?",
    answer: "The <p> tag defines a paragraph in an HTML document.",
  },
  {
    id: "3",
    topic: "HTML Structure",
    level: "Beginner",
    question: "How do you create a hyperlink in HTML?",
    answer:
      "You create a hyperlink using the <a> tag, with the 'href' attribute specifying the URL.",
  },
  {
    id: "4",
    topic: "HTML Images",
    level: "Beginner",
    question: "How do you add an image to an HTML page?",
    answer:
      "You add an image using the <img> tag with the 'src' attribute specifying the path to the image file.",
  },
  {
    id: "5",
    topic: "HTML Forms",
    level: "Beginner",
    question: "How do you create a dropdown list in HTML?",
    answer:
      "You create a dropdown list using the <select> tag and nested <option> tags for each list item.",
  },
];

const css: Flashcard[] = [
  {
    id: "6",
    topic: "CSS Basics",
    level: "Beginner",
    question: "What does CSS stand for?",
    answer: "CSS stands for Cascading Style Sheets.",
  },
  {
    id: "7",
    topic: "CSS Selectors",
    level: "Beginner",
    question: "How do you select an element with a class name 'button'?",
    answer:
      "You select an element with a class 'button' using the '.button' selector in CSS.",
  },
  {
    id: "8",
    topic: "CSS Styling",
    level: "Beginner",
    question: "How do you make text bold in CSS?",
    answer:
      "You make text bold using the 'font-weight' property set to 'bold' in CSS.",
  },
  {
    id: "9",
    topic: "CSS Box Model",
    level: "Beginner",
    question: "What properties make up the CSS Box Model?",
    answer:
      "The CSS Box Model is comprised of 'margin', 'border', 'padding', and 'content'.",
  },
  {
    id: "10",
    topic: "CSS Layout",
    level: "Beginner",
    question: "How do you center a block element horizontally?",
    answer:
      "You can center a block element horizontally by setting the left and right 'margin' to 'auto'.",
  },
];

const temp: Flashcard[] = [
  {
    id: "11",
    topic: "CSS Basics",
    level: "Beginner",
    question: "What does CSS stand for?",
    answer: "CSS stands for Cascading Style Sheets.",
  },
  {
    id: "12",
    topic: "CSS Selectors",
    level: "Beginner",
    question: "How do you select an element with a class name 'button'?",
    answer:
      "You select an element with a class 'button' using the '.button' selector in CSS.",
  },
  {
    id: "13",
    topic: "CSS Styling",
    level: "Beginner",
    question: "How do you make text bold in CSS?",
    answer:
      "You make text bold using the 'font-weight' property set to 'bold' in CSS.",
  },
  {
    id: "14",
    topic: "CSS Box Model",
    level: "Beginner",
    question: "What properties make up the CSS Box Model?",
    answer:
      "The CSS Box Model is comprised of 'margin', 'border', 'padding', and 'content'.",
  },
  {
    id: "15",
    topic: "CSS Layout",
    level: "Beginner",
    question: "How do you center a block element horizontally?",
    answer:
      "You can center a block element horizontally by setting the left and right 'margin' to 'auto'.",
  },
];

export const standardDecks: Deck[] = [
  {
    id: "1",
    title: "React",
    cards: react,
    type: "standard",
    icon: SiReact,
    shared: true,
  },
  {
    id: "2",
    title: "JavaScript",
    cards: temp,
    type: "standard",
    icon: SiJavascript,
    shared: true,
  },
  {
    id: "3",
    title: "TypeScript",
    cards: temp,
    type: "standard",
    icon: SiTypescript,
    shared: true,
  },
  {
    id: "4",
    title: "HTML",
    cards: html,
    type: "standard",
    icon: SiHtml5,
    shared: true,
  },
  {
    id: "5",
    title: "CSS",
    cards: css,
    type: "standard",
    icon: SiCss3,
    shared: true,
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

export const topics: Topic[] = [
  {
    name: "React",
    icon: SiIcons.SiReact,
    questions: [
      {
        id: 1,
        title: "Click me",
        description:
          "A component containing a button called click me that logs 'clicked' to the console",
        difficulty: "Easy",
        topic: "React",
        completed: true,
        lastViewed: "2023-08-20",
        numberOfAttempts: 2,
        href: "/topics/react/click-me",
        status: "Not completed",
      },
      {
        id: 2,
        title: "Counter",
        description: "A component that implements a simple counter",
        difficulty: "Medium",
        topic: "React",
        completed: false,
        lastViewed: "2023-08-22",
        numberOfAttempts: 3,
        href: "/topics/react/counter",
        status: "Complete",
      },
      {
        id: 3,
        title: "Todo List",
        description: "A component that renders a todo list",
        difficulty: "Hard",
        topic: "React",
        completed: false,
        lastViewed: "2023-08-25",
        numberOfAttempts: 1,
        href: "/topics/react/todo-list",
        status: "Attempted",
      },
    ],
  },
  {
    name: "HTML",
    icon: SiIcons.SiHtml5,
    questions: [
      {
        id: 1,
        title: "Basic Page Structure",
        description: "Create a basic HTML page structure",
        difficulty: "Easy",
        topic: "HTML",
        completed: true,
        lastViewed: "2023-08-15",
        numberOfAttempts: 1,
        href: "/topics/html/basic-page-structure",
      },
      {
        id: 2,
        title: "Forms",
        description: "Create a form with input validation",
        difficulty: "Medium",
        topic: "HTML",
        completed: false,
        lastViewed: "2023-08-18",
        numberOfAttempts: 2,
        href: "/topics/html/forms",
      },
      {
        id: 3,
        title: "Audio and Video",
        description: "Embed audio and video in a webpage",
        difficulty: "Hard",
        topic: "HTML",
        completed: false,
        lastViewed: "2023-08-21",
        numberOfAttempts: 3,
        href: "/topics/html/audio-and-video",
      },
    ],
  },
  {
    name: "CSS",
    icon: SiIcons.SiCss3,
    questions: [
      {
        id: 1,
        title: "Box Model",
        description: "Explain and demonstrate the CSS box model",
        difficulty: "Easy",
        topic: "CSS",
        completed: true,
        lastViewed: "2023-08-10",
        numberOfAttempts: 1,
        href: "/topics/css/box-model",
      },
      {
        id: 2,
        title: "Flexbox",
        description: "Create a layout using CSS flexbox",
        difficulty: "Medium",
        topic: "CSS",
        completed: false,
        lastViewed: "2023-08-12",
        numberOfAttempts: 2,
        href: "/topics/css/flex-box",
      },
      {
        id: 3,
        title: "Grid",
        description: "Create a layout using CSS grid",
        difficulty: "Hard",
        topic: "CSS",
        completed: false,
        lastViewed: "2023-08-14",
        numberOfAttempts: 3,
        href: "/topics/css/grid",
      },
    ],
  },
  {
    name: "JavaScript",
    icon: SiIcons.SiJavascript,
    questions: [
      {
        id: 1,
        title: "Add",
        description: "A function that adds two variables together",
        difficulty: "Easy",
        topic: "JavaScript",
        completed: true,
        lastViewed: "2023-07-30",
        numberOfAttempts: 1,
        href: "/topics/javascript/add",
      },
      {
        id: 2,
        title: "Promises",
        description: "Explain and demonstrate JavaScript Promises",
        difficulty: "Medium",
        topic: "JavaScript",
        completed: false,
        lastViewed: "2023-08-01",
        numberOfAttempts: 2,
        href: "/topics/javascript/promises",
      },
      {
        id: 3,
        title: "Async/Await",
        description: "Demonstrate how to use async/await in JavaScript",
        difficulty: "Hard",
        topic: "JavaScript",
        completed: false,
        lastViewed: "2023-08-05",
        numberOfAttempts: 3,
        href: "/topics/javascript/async-await",
      },
    ],
  },
  {
    name: "TypeScript",
    icon: SiIcons.SiTypescript,
    questions: [
      {
        id: 1,
        title: "Basic Types",
        description: "Explain the basic types in TypeScript",
        difficulty: "Easy",
        topic: "TypeScript",
        completed: true,
        lastViewed: "2023-07-25",
        numberOfAttempts: 1,
        href: "/topics/typescript/basic-types",
      },
      {
        id: 2,
        title: "Interfaces",
        description:
          "Demonstrate how to define and use interfaces in TypeScript",
        difficulty: "Medium",
        topic: "TypeScript",
        completed: false,
        lastViewed: "2023-07-27",
        numberOfAttempts: 2,
        href: "/topics/typescript/interfaces",
      },
      {
        id: 3,
        title: "Generics",
        description:
          "Explain and demonstrate the use of generics in TypeScript",
        difficulty: "Hard",
        topic: "TypeScript",
        completed: false,
        lastViewed: "2023-07-29",
        numberOfAttempts: 3,
        href: "/topics/typescript/generics",
      },
    ],
  },
];

export const questionProgress: Record<TopicName, QuestionProgress> = {
  CSS: {
    numCompleted: 3,
    totalQuestions: 9,
  },
  HTML: {
    numCompleted: 4,
    totalQuestions: 9,
  },
  JavaScript: {
    numCompleted: 5,
    totalQuestions: 9,
  },
  React: {
    numCompleted: 6,
    totalQuestions: 9,
  },
  TypeScript: {
    numCompleted: 7,
    totalQuestions: 9,
  },
};

export const streakDays = 6;
