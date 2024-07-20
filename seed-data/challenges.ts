import schema from "@/convex/schema";
import type { ExtractDocument } from "@/convex/util";

export default [
  {
    description: "Explain and demonstrate the use of generics in TypeScript",
    difficulty: "hard",
    handle: "generics",
    title: "Generics",
    topic: "typescript",
  },
  {
    description: "Demonstrate how to define and use interfaces in TypeScript",
    difficulty: "medium",
    handle: "interfaces",
    title: "Interfaces",
    topic: "typescript",
  },
  {
    description: "Explain the basic types in TypeScript",
    difficulty: "easy",
    handle: "basic-types",
    title: "Basic Types",
    topic: "typescript",
  },
  {
    description: "Find the max for a set of numbers",
    difficulty: "easy",
    handle: "find-max",
    title: "Find Max",
    topic: "javascript",
  },
  {
    description: "Implement a function that reverses a string.",
    difficulty: "easy",
    handle: "reverse-string",
    title: "Reverse String",
    topic: "javascript",
  },
  {
    description: "A function that calculate the total of a cart",
    difficulty: "easy",
    handle: "calculate-total",
    title: "Calculate Total",
    topic: "javascript",
  },
  {
    description: "Create a layout using CSS grid",
    difficulty: "hard",
    handle: "grid",
    title: "Grid",
    topic: "css",
  },
  {
    description: "Create a layout using CSS flexbox",
    difficulty: "medium",
    handle: "flexbox",
    title: "Flexbox",
    topic: "css",
  },
  {
    description: "Explain and demonstrate the CSS box model",
    difficulty: "easy",
    handle: "box-model",
    title: "Box Model",
    topic: "css",
  },
  {
    description: "Create a styled button with hover effects",
    difficulty: "easy",
    handle: "hover-button",
    title: "Hover Button",
    topic: "css",
  },
  {
    description: "Create a CSS-only dropdown menu",
    difficulty: "easy",
    handle: "dropdown-menu",
    title: "Dropdown Menu",
    topic: "css",
  },
  {
    description: "Style a form with input fields, labels, and buttons",
    difficulty: "easy",
    handle: "form",
    title: "Form",
    topic: "css",
  },
  {
    description: "Create a responsive card layout using flexbox",
    difficulty: "easy",
    handle: "responsive-card",
    title: "Responsive Card",
    topic: "css",
  },
  {
    description: "Build a simple CSS tooltip that appears on hover",
    difficulty: "easy",
    handle: "tooltip",
    title: "Tooltip",
    topic: "css",
  },
  {
    description: "Create a form with input validation",
    difficulty: "easy",
    handle: "form-input-validation",
    title: "Form with Input Validation",
    topic: "html",
  },
  {
    description:
      "Build a contact form with input fields for name, email, and message",
    difficulty: "easy",
    handle: "contact-form",
    title: "Contact Form",
    topic: "html",
  },
  {
    description: "Create a basic HTML page structure",
    difficulty: "easy",
    handle: "basic-page-structure",
    title: "Basic Page Structure",
    topic: "html",
  },
  {
    description: "Create a table with rows and columns displaying sample data",
    difficulty: "easy",
    handle: "table",
    title: "Table with rows and columns",
    topic: "html",
  },
  {
    description: "A component that renders a todo list",
    difficulty: "hard",
    handle: "todo-list",
    title: "Todo List",
    topic: "react",
  },
  {
    description:
      "Build a simple counter component with increment and decrement buttons.",
    difficulty: "easy",
    handle: "counter",
    title: "Counter",
    topic: "react",
  },
  {
    description:
      "A component containing a button called click me that logs 'clicked' to the console",
    difficulty: "easy",
    handle: "click-me",
    title: "Click me",
    topic: "react",
  },
  {
    description:
      "Create a button that toggles between two states (e.g., on/off).",
    difficulty: "easy",
    handle: "toggle-two-states",
    title: "Toggle two states",
    topic: "react",
  },
  {
    description:
      "Create a list of items from an array and display them using the map function",
    difficulty: "easy",
    handle: "list-of-items",
    title: "List of items",
    topic: "react",
  },
  {
    description: "Build a basic to-do list with add and remove functionality.",
    difficulty: "medium",
    handle: "todo-list-add-remove",
    title: "To-Do List with Add and Remove",
    topic: "react",
  },
  {
    description:
      "Implement a form with controlled components and display the input values on submit.",
    difficulty: "easy",
    handle: "form-with-controlled-components",
    title: "Form with controlled components",
    topic: "react",
  },
  {
    description:
      "Create a component that displays the current date and time, updating every second.",
    difficulty: "easy",
    handle: "current-date-and-time",
    title: "Current date and time component",
    topic: "react",
  },
  {
    description:
      "Create a button that, when clicked, shows an alert with a custom message.",
    difficulty: "easy",
    handle: "alert-button",
    title: "Alert button",
    topic: "react",
  },
  {
    description: "Create a component that stores user input to local storage.",
    difficulty: "easy",
    handle: "local-storage-input",
    title: "Local storage - User input",
    topic: "react",
  },
  {
    description:
      "Create a component that counts the number of hovers over a button.",
    difficulty: "easy",
    handle: "count-button-hovers",
    title: "Button hover count",
    topic: "react",
  },
  {
    description: "Create a component that converts temperature.",
    difficulty: "easy",
    handle: "convert-temperature",
    title: "Temperature conversion",
    topic: "react",
  },
  {
    description:
      "Create a static list of users and display their names and email addresses.",
    difficulty: "easy",
    handle: "user-list",
    title: "User list",
    topic: "react",
  },
  {
    description: "Create a function that adds two numbers.",
    difficulty: "easy",
    handle: "add-two-numbers",
    title: "Add two numbers",
    topic: "javascript",
  },
  {
    description:
      "Build a simple calculator with basic operations (add, subtract, multiply, divide).",
    difficulty: "easy",
    handle: "simple-calculator",
    title: "Simple calculator",
    topic: "javascript",
  },
  {
    description:
      "Create a script that changes the background color of a webpage on button click.",
    difficulty: "easy",
    handle: "change-background-color",
    title: "Change background color",
    topic: "javascript",
  },
  {
    description: "Write a function that checks if a number is even or odd.",
    difficulty: "easy",
    handle: "even-or-odd",
    title: "Even or odd",
    topic: "javascript",
  },
  {
    description: "Create a function that finds the largest number in an array.",
    difficulty: "easy",
    handle: "largest-number-in-array",
    title: "Largest number in array",
    topic: "javascript",
  },
  {
    description: "Build a function that checks if a string is a palindrome.",
    difficulty: "easy",
    handle: "palindrome",
    title: "Palindrome",
    topic: "javascript",
  },
  {
    description: "Write a function to count the number of vowels in a string.",
    difficulty: "easy",
    handle: "number-of-vowels",
    title: "Number of vowels",
    topic: "javascript",
  },
  {
    description:
      "Create a simple JavaScript clock that displays the current time.",
    difficulty: "easy",
    handle: "current-time",
    title: "Current time",
    topic: "javascript",
  },
  {
    description:
      "Implement a function that sorts an array of numbers in ascending order.",
    difficulty: "easy",
    handle: "sort-array-of-numbers-ascending-order",
    title: "Sort array of numbers in ascending order",
    topic: "javascript",
  },
] satisfies Omit<
  ExtractDocument<typeof schema.tables.challenges>,
  "_creationTime"
>[];
