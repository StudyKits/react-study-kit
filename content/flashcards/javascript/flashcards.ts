import { Flashcard } from "@/lib/types";

export const javascripCards: Flashcard[] = [
  {
    id: "1",
    topic: "JavaScript Basics",
    question: "What are the different data types in JavaScript?",
    answer:
      "JavaScript has seven primitive data types: string, number, boolean, null, undefined, symbol, and bigint. It also has the object data type.",
    resources: [
      {
        title: "JavaScript Data Types",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Data_structures",
      },
    ],
  },
  {
    id: "2",
    topic: "JavaScript Functions",
    question:
      "What is the difference between function declarations and function expressions?",
    answer:
      "Function declarations are hoisted, meaning they can be called before they are defined. Function expressions are not hoisted, so they cannot be called before they are assigned.",
    resources: [
      {
        title: "Functions",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions",
      },
    ],
  },
  {
    id: "3",
    topic: "JavaScript Scope",
    question: "What is the difference between var, let, and const?",
    answer:
      "var is function-scoped and can be redeclared and updated. let is block-scoped and can be updated but not redeclared. const is block-scoped and cannot be updated or redeclared.",
    resources: [
      {
        title: "var, let, and const",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/var",
      },
    ],
  },
  {
    id: "4",
    topic: "JavaScript Closures",
    question: "What is a closure in JavaScript?",
    answer:
      "A closure is a function that has access to its own scope, the scope of the outer function, and the global scope. It allows functions to access variables from an enclosing scope even after the outer function has closed.",
    resources: [
      {
        title: "Closures",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures",
      },
    ],
  },
  {
    id: "5",
    topic: "JavaScript Hoisting",
    question: "What is hoisting in JavaScript?",
    answer:
      "Hoisting is a JavaScript mechanism where variables and function declarations are moved to the top of their scope before code execution. However, only the declarations are hoisted, not the initializations.",
    resources: [
      {
        title: "Hoisting",
        url: "https://developer.mozilla.org/en-US/docs/Glossary/Hoisting",
      },
    ],
  },
  {
    id: "6",
    topic: "JavaScript Promises",
    question: "What is a promise in JavaScript?",
    answer:
      "A promise is an object representing the eventual completion or failure of an asynchronous operation. It allows you to associate handlers with an asynchronous action's eventual success or failure.",
    resources: [
      {
        title: "Using Promises",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises",
      },
    ],
  },
  {
    id: "7",
    topic: "JavaScript Async/Await",
    question: "What is async/await in JavaScript?",
    answer:
      "async/await is syntactic sugar built on promises, allowing you to write asynchronous code in a more synchronous fashion. async functions return a promise, and await pauses the function execution until the promise is resolved.",
    resources: [
      {
        title: "async/await",
        url: "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous/Async_await",
      },
    ],
  },
  {
    id: "8",
    topic: "JavaScript Event Loop",
    question: "What is the JavaScript event loop?",
    answer:
      "The event loop is a mechanism that allows JavaScript to perform non-blocking operations by offloading operations to the system kernel whenever possible. It continuously checks the call stack and message queue, executing tasks from the queue when the stack is empty.",
    resources: [
      {
        title: "Concurrency model and the event loop",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/EventLoop",
      },
    ],
  },
  {
    id: "9",
    topic: "JavaScript Callbacks",
    question: "What is a callback function in JavaScript?",
    answer:
      "A callback function is a function passed into another function as an argument, which is then invoked inside the outer function to complete some action or routine.",
    resources: [
      {
        title: "Callback function",
        url: "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
      },
    ],
  },
  {
    id: "10",
    topic: "JavaScript Objects",
    question: "How do you create an object in JavaScript?",
    answer:
      "You can create an object using object literals, the Object constructor, or classes. Object literals are the most common way, using curly braces: const obj = { key: value };",
    resources: [
      {
        title: "Working with objects",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_Objects",
      },
    ],
  },
  {
    id: "11",
    topic: "JavaScript Prototypes",
    question: "What is a prototype in JavaScript?",
    answer:
      "A prototype is an object from which other objects inherit properties. Every JavaScript object has a prototype, accessible via the __proto__ property or the Object.getPrototypeOf method.",
    resources: [
      {
        title: "Inheritance and the prototype chain",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Inheritance_and_the_prototype_chain",
      },
    ],
  },
  {
    id: "12",
    topic: "JavaScript this",
    question: "What is 'this' keyword in JavaScript?",
    answer:
      "'this' refers to the context in which a function is executed. In a method, it refers to the owner object. In a function, it refers to the global object or undefined in strict mode.",
    resources: [
      {
        title: "this",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this",
      },
    ],
  },
  {
    id: "13",
    topic: "JavaScript Arrow Functions",
    question: "What are arrow functions in JavaScript?",
    answer:
      "Arrow functions are a concise way to write functions using the => syntax. They do not have their own 'this' context and are best suited for non-method functions.",
    resources: [
      {
        title: "Arrow function expressions",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions",
      },
    ],
  },
  {
    id: "14",
    topic: "JavaScript Destructuring",
    question: "What is destructuring in JavaScript?",
    answer:
      "Destructuring is a syntax that allows you to unpack values from arrays or properties from objects into distinct variables. It can be used for both arrays and objects.",
    resources: [
      {
        title: "Destructuring assignment",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment",
      },
    ],
  },
  {
    id: "15",
    topic: "JavaScript Spread Operator",
    question: "What is the spread operator in JavaScript?",
    answer:
      "The spread operator (...) allows an iterable such as an array or string to be expanded in places where zero or more arguments or elements are expected. It is used for copying arrays, concatenating arrays, and more.",
    resources: [
      {
        title: "Spread syntax",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax",
      },
    ],
  },
  {
    id: "16",
    topic: "JavaScript Rest Parameter",
    question: "What is the rest parameter in JavaScript?",
    answer:
      "The rest parameter (...) allows you to represent an indefinite number of arguments as an array. It is useful in function definitions to handle multiple arguments.",
    resources: [
      {
        title: "Rest parameters",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters",
      },
    ],
  },
  {
    id: "17",
    topic: "JavaScript Map",
    question: "What is the Map object in JavaScript?",
    answer:
      "The Map object holds key-value pairs and remembers the original insertion order of the keys. Any value (object or primitive) may be used as either a key or a value.",
    resources: [
      {
        title: "Map",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map",
      },
    ],
  },
  {
    id: "18",
    topic: "JavaScript Set",
    question: "What is the Set object in JavaScript?",
    answer:
      "The Set object lets you store unique values of any type, whether primitive values or object references. It is useful for removing duplicate elements from an array.",
    resources: [
      {
        title: "Set",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set",
      },
    ],
  },
  {
    id: "19",
    topic: "JavaScript WeakMap",
    question: "What is the WeakMap object in JavaScript?",
    answer:
      "WeakMap is a collection of key/value pairs where the keys are objects and the values can be arbitrary values. Keys in WeakMap are weakly referenced, meaning that if there are no other references to the object, they can be garbage collected.",
    resources: [
      {
        title: "WeakMap",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap",
      },
    ],
  },
  {
    id: "20",
    topic: "JavaScript WeakSet",
    question: "What is the WeakSet object in JavaScript?",
    answer:
      "WeakSet is similar to Set, but it only stores objects and removes its items automatically when there is no other reference to the object stored. It is used to store a collection of objects without preventing their garbage collection.",
    resources: [
      {
        title: "WeakSet",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakSet",
      },
    ],
  },
  {
    id: "21",
    topic: "JavaScript Type Coercion",
    question: "What is type coercion in JavaScript?",
    answer:
      "Type coercion is the process of converting a value from one type to another (such as string to number). JavaScript performs implicit type coercion automatically, but you can also use explicit type coercion.",
    resources: [
      {
        title: "Type Coercion",
        url: "https://developer.mozilla.org/en-US/docs/Glossary/Type_coercion",
      },
    ],
  },
  {
    id: "22",
    topic: "JavaScript Equality",
    question: "What is the difference between == and === in JavaScript?",
    answer:
      "== compares two values for equality, performing type conversion if necessary. === compares two values for equality without performing type conversion, so the values must be of the same type.",
    resources: [
      {
        title: "Equality comparisons and sameness",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness",
      },
    ],
  },
  {
    id: "23",
    topic: "JavaScript Event Delegation",
    question: "What is event delegation in JavaScript?",
    answer:
      "Event delegation is a technique where you use a single event listener to manage all events of a particular type on child elements. This is done by taking advantage of event bubbling, where an event propagates up the DOM tree.",
    resources: [
      {
        title: "Event delegation",
        url: "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Events#event_delegation",
      },
    ],
  },
  {
    id: "24",
    topic: "JavaScript Currying",
    question: "What is currying in JavaScript?",
    answer:
      "Currying is a technique of evaluating a function with multiple arguments, into a sequence of functions with a single argument. It helps create a higher-order function and makes function composition easier.",
    resources: [
      {
        title: "Currying",
        url: "https://medium.com/@kbrainwave/currying-in-javascript-ce6da2d324fe",
      },
    ],
  },
  {
    id: "25",
    topic: "JavaScript Debouncing",
    question: "What is debouncing in JavaScript?",
    answer:
      "Debouncing is a technique used to ensure that a function is only executed once after a certain period has elapsed since the last time it was invoked. It is useful for optimizing performance in situations where a function is called frequently.",
    resources: [
      {
        title: "Debouncing",
        url: "https://davidwalsh.name/javascript-debounce-function",
      },
    ],
  },
];
