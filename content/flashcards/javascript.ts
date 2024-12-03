import { Flashcardv2 } from "@/lib/types";

export const javascriptFlashcards: Flashcardv2[] = [
  {
    id: 1,
    question: "What is closure in JavaScript?",
    answer:
      "A closure is the combination of a function and the lexical environment within which that function was declared.",
    code: `function createCounter() {
  let count = 0;  // Private variable
  return {
    increment: () => ++count,
    getCount: () => count
  };
}
const counter = createCounter();
counter.increment(); // 1`,
    explanation:
      "Closures allow functions to maintain access to variables from their outer scope even after the outer function has returned.",
    tips: [
      "Used for data privacy and encapsulation",
      "Helps create factory functions",
      "Can lead to memory leaks if not used carefully",
    ],
    resources: [
      {
        title: "MDN: Closures",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures",
      },
    ],
  },
  {
    id: 2,
    question: "What is the event loop in JavaScript?",
    answer:
      "The event loop is JavaScript's mechanism for handling asynchronous operations and callbacks.",
    code: `console.log('Start');
setTimeout(() => {
  console.log('Timeout');
}, 0);
Promise.resolve().then(() => {
  console.log('Promise');
});
console.log('End');
// Output: Start, End, Promise, Timeout`,
    explanation:
      "The event loop continuously checks the call stack and callback queue, executing synchronous code immediately and managing asynchronous operations through the callback queue and microtask queue.",
    tips: [
      "Microtasks (Promises) have priority over macrotasks (setTimeout)",
      "The call stack must be empty before the event loop processes the queue",
      "Helps prevent blocking the main thread",
    ],
    resources: [
      {
        title: "JavaScript Event Loop Explained",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/EventLoop",
      },
    ],
  },
  {
    id: 3,
    question: "What are Promises in JavaScript?",
    answer:
      "Promises are objects representing the eventual completion (or failure) of an asynchronous operation.",
    code: `const promise = new Promise((resolve, reject) => {
  // Async operation
  if (success) {
    resolve(result);
  } else {
    reject(error);
  }
});

promise
  .then(result => console.log(result))
  .catch(error => console.error(error));`,
    explanation:
      "Promises provide a cleaner way to handle asynchronous operations compared to callbacks, with better error handling and chaining capabilities.",
    tips: [
      "Use async/await for cleaner asynchronous code",
      "Promise.all() for parallel operations",
      "Always include error handling",
    ],
    resources: [
      {
        title: "MDN: Promise",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
      },
    ],
  },
  {
    id: 4,
    question: "What is prototypal inheritance in JavaScript?",
    answer:
      "Prototypal inheritance is JavaScript's mechanism for sharing properties and methods between objects.",
    code: `function Animal(name) {
  this.name = name;
}
Animal.prototype.speak = function() {
  return \`\${this.name} makes a sound.\`;
};

function Dog(name) {
  Animal.call(this, name);
}
Dog.prototype = Object.create(Animal.prototype);`,
    explanation:
      "Objects in JavaScript have a prototype object, which acts as a template object that they inherit methods and properties from.",
    tips: [
      "Use Object.create() for prototypal inheritance",
      "Modern JavaScript often uses classes instead",
      "Every object has a prototype except null",
    ],
    resources: [
      {
        title: "MDN: Inheritance and the prototype chain",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Inheritance_and_the_prototype_chain",
      },
    ],
  },
  {
    id: 5,
    question: "What are the different types of scope in JavaScript?",
    answer:
      "JavaScript has global scope, function scope, and block scope (introduced with let and const).",
    code: `var globalVar = 'I am global';

function example() {
  var functionVar = 'I am function-scoped';
  if (true) {
    let blockVar = 'I am block-scoped';
    const alsoBlockScoped = 'Me too';
  }
}`,
    explanation:
      "Scope determines the accessibility of variables and functions in different parts of your code.",
    tips: [
      "Use let and const for block scoping",
      "Avoid global scope when possible",
      "Function scope creates closure",
    ],
    resources: [
      {
        title: "MDN: Scope",
        url: "https://developer.mozilla.org/en-US/docs/Glossary/Scope",
      },
    ],
  },
  {
    id: 6,
    question: "What is destructuring in JavaScript?",
    answer:
      "Destructuring is a JavaScript expression that allows you to extract data from arrays or objects into distinct variables.",
    code: `// Array destructuring
const [first, second] = [1, 2];

// Object destructuring
const { name, age } = person;

// With default values
const { title = 'Default' } = options;

// Nested destructuring
const { address: { street } } = user;`,
    explanation:
      "Destructuring provides a concise way to extract multiple values from data stored in objects and arrays.",
    tips: [
      "Can provide default values",
      "Works with nested structures",
      "Useful in function parameters",
    ],
    resources: [
      {
        title: "MDN: Destructuring assignment",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment",
      },
    ],
  },
  {
    id: 7,
    question: "What is hoisting in JavaScript?",
    answer:
      "Hoisting is JavaScript's default behavior of moving declarations to the top of the current scope.",
    code: `console.log(myVar); // undefined
    var myVar = 5;
    
    function hoistedFunction() {
      console.log('This function is hoisted!');
    }`,
    explanation:
      "In JavaScript, variable and function declarations are hoisted to the top of their containing scope, but initializations are not.",
    tips: [
      "Only declarations are hoisted, not initializations",
      "let and const are hoisted but not initialized",
      "Functions are fully hoisted, allowing them to be called before declaration",
    ],
    resources: [
      {
        title: "MDN: Hoisting",
        url: "https://developer.mozilla.org/en-US/docs/Glossary/Hoisting",
      },
    ],
  },
  {
    id: 8,
    question: "What is the difference between == and === in JavaScript?",
    answer:
      "== checks for value equality with type coercion, while === checks for both value and type equality without coercion.",
    code: `console.log(5 == '5');  // true
    console.log(5 === '5'); // false`,
    explanation:
      "The == operator performs type conversion before comparison, while === does not, making it a stricter equality check.",
    tips: [
      "Prefer === for strict equality checks",
      "Avoid == to prevent unexpected type coercion",
      "Use !== for strict inequality",
    ],
    resources: [
      {
        title: "MDN: Equality comparisons and sameness",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness",
      },
    ],
  },
  {
    id: 9,
    question: "What is the difference between var, let, and const?",
    answer:
      "var is function-scoped, while let and const are block-scoped. const is used for variables that should not be reassigned.",
    code: `var x = 1;
    let y = 2;
    const z = 3;
    
    if (true) {
      var x = 4; // Same variable
      let y = 5; // Different variable
      const z = 6; // Different variable
    }`,
    explanation:
      "var declarations are hoisted and function-scoped, while let and const are block-scoped and not hoisted in the same way.",
    tips: [
      "Use let for variables that will change",
      "Use const for constants and to prevent reassignment",
      "Avoid var to prevent scope-related bugs",
    ],
    resources: [
      {
        title: "MDN: var, let, const",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let",
      },
    ],
  },
  {
    id: 10,
    question: "What is the spread operator in JavaScript?",
    answer:
      "The spread operator (...) allows an iterable to expand in places where multiple arguments or elements are expected.",
    code: `const arr1 = [1, 2, 3];
    const arr2 = [...arr1, 4, 5]; // [1, 2, 3, 4, 5]
    
    const obj1 = { a: 1, b: 2 };
    const obj2 = { ...obj1, c: 3 }; // { a: 1, b: 2, c: 3 }`,
    explanation:
      "The spread operator is used to expand arrays and objects, making it easier to copy, concatenate, or merge them.",
    tips: [
      "Use for copying arrays or objects",
      "Use for merging arrays or objects",
      "Can be used in function calls to pass arguments",
    ],
    resources: [
      {
        title: "MDN: Spread syntax",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax",
      },
    ],
  },
  {
    id: 11,
    question: "What is the rest parameter in JavaScript?",
    answer:
      "The rest parameter syntax allows a function to accept an indefinite number of arguments as an array.",
    code: `function sum(...numbers) {
      return numbers.reduce((acc, num) => acc + num, 0);
    }
    
    console.log(sum(1, 2, 3)); // 6`,
    explanation:
      "The rest parameter collects all remaining arguments into an array, making it useful for variadic functions.",
    tips: [
      "Use for functions that accept variable numbers of arguments",
      "Must be the last parameter in a function",
      "Can be used with destructuring",
    ],
    resources: [
      {
        title: "MDN: Rest parameters",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters",
      },
    ],
  },
  {
    id: 12,
    question: "What are Map and Set in JavaScript?",
    answer:
      "Map and Set are built-in objects that provide unique value collections. Map holds key-value pairs, while Set holds unique values.",
    code: `// Map example
const map = new Map();
map.set('key', 'value');
map.get('key'); // 'value'

// Set example
const set = new Set([1, 2, 2, 3]);
console.log([...set]); // [1, 2, 3]`,
    explanation:
      "Map and Set provide alternatives to plain objects and arrays when you need unique values or key-value pairs with any type of key.",
    tips: [
      "Use Map when you need non-string keys",
      "Use Set for unique value collections",
      "Both are iterable and have size property",
    ],
    resources: [
      {
        title: "MDN: Map",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map",
      },
    ],
  },
  {
    id: 13,
    question: "What are WeakMap and WeakSet?",
    answer:
      "WeakMap and WeakSet are special versions of Map and Set that don't prevent their entries from being garbage collected.",
    code: `const weakMap = new WeakMap();
let obj = { data: 42 };
weakMap.set(obj, 'metadata');

// If obj is later set to null and no other references exist,
// both obj and its associated data in weakMap can be garbage collected`,
    explanation:
      "These collections hold 'weak' references to objects, allowing them to be garbage collected if no other references exist.",
    tips: [
      "Use for preventing memory leaks",
      "Keys must be objects",
      "Cannot be iterated over",
    ],
    resources: [
      {
        title: "MDN: WeakMap",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap",
      },
    ],
  },
  {
    id: 14,
    question: "What are generator functions in JavaScript?",
    answer:
      "Generator functions are special functions that can be paused and resumed, yielding multiple values over time.",
    code: `function* numberGenerator() {
  yield 1;
  yield 2;
  yield 3;
}

const gen = numberGenerator();
console.log(gen.next().value); // 1
console.log(gen.next().value); // 2`,
    explanation:
      "Generators provide a powerful way to define iterative algorithms by writing functions that can pause and resume their execution.",
    tips: [
      "Use function* syntax to define",
      "yield pauses execution",
      "Useful for handling streams of data",
    ],
    resources: [
      {
        title: "MDN: Generator",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Generator",
      },
    ],
  },
  {
    id: 15,
    question: "What is the Proxy object in JavaScript?",
    answer:
      "Proxy objects enable custom behavior for fundamental operations like property lookup, assignment, and enumeration.",
    code: `const handler = {
  get: (target, prop) => {
    return prop in target ? target[prop] : 'Not found';
  }
};

const obj = new Proxy({name: 'John'}, handler);
console.log(obj.name);    // 'John'
console.log(obj.age);     // 'Not found'`,
    explanation:
      "Proxies allow you to intercept and customize operations performed on objects, such as getting properties, setting properties, etc.",
    tips: [
      "Use for validation, logging, default values",
      "Can trap fundamental operations",
      "Useful for creating APIs",
    ],
    resources: [
      {
        title: "MDN: Proxy",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy",
      },
    ],
  },
  {
    id: 16,
    question: "What is the Reflect API?",
    answer:
      "Reflect is a built-in object that provides methods for interceptable JavaScript operations, often used with Proxy.",
    code: `// Instead of obj.hasOwnProperty()
Reflect.has(obj, 'property');

// Instead of Object.defineProperty()
Reflect.defineProperty(obj, 'name', {
  value: 'John',
  writable: true
});`,
    explanation:
      "Reflect provides a more procedural way to handle JavaScript operations that were previously handled by methods on Object.",
    tips: [
      "All methods are static",
      "Pairs well with Proxy handlers",
      "Provides more reliable function application",
    ],
    resources: [
      {
        title: "MDN: Reflect",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect",
      },
    ],
  },
  {
    id: 17,
    question: "What are decorators in JavaScript?",
    answer:
      "Decorators are special kinds of declarations that can be attached to class declarations, methods, or properties to modify their behavior.",
    code: `function readonly(target, key, descriptor) {
  descriptor.writable = false;
  return descriptor;
}

class Example {
  @readonly
  pi() { return 3.14; }
}`,
    explanation:
      "Decorators provide a way to add both annotations and metadata to class declarations and members (currently a Stage 3 proposal).",
    tips: [
      "Can modify class behavior at design time",
      "Useful for cross-cutting concerns",
      "Similar to annotations in other languages",
    ],
    resources: [
      {
        title: "TC39: Decorator Proposal",
        url: "https://github.com/tc39/proposal-decorators",
      },
    ],
  },
  {
    id: 18,
    question: "What is the temporal dead zone (TDZ)?",
    answer:
      "The temporal dead zone is the period between entering scope and being declared where let and const variables cannot be accessed.",
    code: `{
  // TDZ starts here
  console.log(x); // ReferenceError
  let x = 1;      // TDZ ends here
}`,
    explanation:
      "Variables declared with let and const are not initialized until their definition is evaluated, accessing them before leads to a ReferenceError.",
    tips: [
      "Affects let and const declarations",
      "Helps catch programming mistakes",
      "Different from var hoisting",
    ],
    resources: [
      {
        title: "MDN: Temporal Dead Zone",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let#temporal_dead_zone_tdz",
      },
    ],
  },
  {
    id: 19,
    question: "What are JavaScript Modules?",
    answer:
      "Modules are a way to split JavaScript code into separate files, enabling better organization and dependency management.",
    code: `// math.js
export const add = (a, b) => a + b;
export default class Calculator {}

// main.js
import Calculator, { add } from './math.js';
import * as mathUtils from './math.js';`,
    explanation:
      "Modules provide a way to encapsulate code, export specific values, and import them where needed, with their own scope.",
    tips: [
      "Use export to expose values",
      "Use import to consume values",
      "Each module has its own scope",
    ],
    resources: [
      {
        title: "MDN: JavaScript Modules",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
      },
    ],
  },
  {
    id: 20,
    question: "What is the Optional Chaining operator?",
    answer:
      "The optional chaining operator (?.) enables safe access to nested object properties, returning undefined if any part of the chain is null or undefined.",
    code: `const user = {
  address: {
    street: 'Main St'
  }
};

// Instead of: user && user.address && user.address.street
console.log(user?.address?.street);

// With methods
obj?.method?.();`,
    explanation:
      "Optional chaining simplifies accessing nested properties and methods, preventing errors when intermediate values are null or undefined.",
    tips: [
      "Shortens null checks",
      "Works with method calls",
      "Can be used with array indices",
    ],
    resources: [
      {
        title: "MDN: Optional Chaining",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
      },
    ],
  },
];
