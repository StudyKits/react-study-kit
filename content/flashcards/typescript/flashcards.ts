import { Flashcard } from "@/lib/types";

export const typescriptCards: Flashcard[] = [
  {
    id: "1",
    topic: "TypeScript Basics",
    question: "What is TypeScript and how does it differ from JavaScript?",
    answer:
      "TypeScript is a superset of JavaScript that adds static types. It helps catch errors during development through type-checking, unlike JavaScript, which is dynamically typed.",
    resources: [
      {
        title: "TypeScript Handbook",
        url: "https://www.typescriptlang.org/docs/handbook/intro.html",
      },
    ],
  },
  {
    id: "2",
    topic: "TypeScript Types",
    question: "What are some basic types in TypeScript?",
    answer:
      "Basic types include `number`, `string`, `boolean`, `array`, `tuple`, `enum`, `any`, and `void`.",
    resources: [
      {
        title: "Basic Types",
        url: "https://www.typescriptlang.org/docs/handbook/basic-types.html",
      },
    ],
  },
  {
    id: "3",
    topic: "TypeScript Interfaces",
    question: "What is an interface in TypeScript?",
    answer:
      "An interface defines a contract for the structure of an object, specifying which properties and methods an object should have.",
    resources: [
      {
        title: "Interfaces",
        url: "https://www.typescriptlang.org/docs/handbook/interfaces.html",
      },
    ],
  },
  {
    id: "4",
    topic: "TypeScript Classes",
    question: "How does TypeScript enhance classes compared to JavaScript?",
    answer:
      "TypeScript introduces type annotations and access modifiers like `public`, `private`, and `protected` to classes, providing more robust object-oriented programming features.",
    resources: [
      {
        title: "Classes",
        url: "https://www.typescriptlang.org/docs/handbook/classes.html",
      },
    ],
  },
  {
    id: "5",
    topic: "TypeScript Generics",
    question: "What are generics in TypeScript?",
    answer:
      "Generics allow you to write flexible, reusable code by creating components that can work with any type, while still preserving type information.",
    resources: [
      {
        title: "Generics",
        url: "https://www.typescriptlang.org/docs/handbook/generics.html",
      },
    ],
  },
  {
    id: "6",
    topic: "TypeScript Enums",
    question: "What is an enum in TypeScript?",
    answer:
      "An enum is a way to define a set of named constants. TypeScript provides both numeric and string enums.",
    resources: [
      {
        title: "Enums",
        url: "https://www.typescriptlang.org/docs/handbook/enums.html",
      },
    ],
  },
  {
    id: "7",
    topic: "TypeScript Type Assertions",
    question: "What are type assertions and when should you use them?",
    answer:
      "Type assertions are used to tell the TypeScript compiler to treat a value as a specific type. They are useful when you know more about the type of a value than TypeScript does.",
    resources: [
      {
        title: "Type Assertions",
        url: "https://www.typescriptlang.org/docs/handbook/type-assertions.html",
      },
    ],
  },
  {
    id: "8",
    topic: "TypeScript Union Types",
    question: "What are union types in TypeScript?",
    answer:
      "Union types allow a variable to hold multiple types. You can use the `|` operator to specify multiple possible types for a variable.",
    resources: [
      {
        title: "Union Types",
        url: "https://www.typescriptlang.org/docs/handbook/unions-and-intersections.html#union-types",
      },
    ],
  },
  {
    id: "9",
    topic: "TypeScript Intersection Types",
    question: "What are intersection types and how are they used?",
    answer:
      "Intersection types combine multiple types into one. They are used to create a new type that has all the properties of the original types.",
    resources: [
      {
        title: "Intersection Types",
        url: "https://www.typescriptlang.org/docs/handbook/unions-and-intersections.html#intersection-types",
      },
    ],
  },
  {
    id: "10",
    topic: "TypeScript Type Inference",
    question: "What is type inference in TypeScript?",
    answer:
      "Type inference allows TypeScript to automatically deduce the type of a variable or expression based on its value, which reduces the need for explicit type annotations.",
    resources: [
      {
        title: "Type Inference",
        url: "https://www.typescriptlang.org/docs/handbook/type-inference.html",
      },
    ],
  },
  {
    id: "11",
    topic: "TypeScript Decorators",
    question: "What are decorators in TypeScript?",
    answer:
      "Decorators are a special kind of declaration that can be attached to a class, method, accessor, property, or parameter. They are used to modify the behavior of the class or its members.",
    resources: [
      {
        title: "Decorators",
        url: "https://www.typescriptlang.org/docs/handbook/decorators.html",
      },
    ],
  },
  {
    id: "12",
    topic: "TypeScript Modules",
    question: "How do TypeScript modules differ from JavaScript modules?",
    answer:
      "TypeScript modules use the same syntax as JavaScript modules but provide type information for imports and exports. TypeScript modules also support features like namespaces and module augmentation.",
    resources: [
      {
        title: "Modules",
        url: "https://www.typescriptlang.org/docs/handbook/modules.html",
      },
    ],
  },
  {
    id: "13",
    topic: "TypeScript Namespaces",
    question: "What is a namespace in TypeScript?",
    answer:
      "Namespaces are a way to group related code in TypeScript. They help organize code and avoid name conflicts, especially in large applications.",
    resources: [
      {
        title: "Namespaces",
        url: "https://www.typescriptlang.org/docs/handbook/namespaces.html",
      },
    ],
  },
  {
    id: "14",
    topic: "TypeScript Utility Types",
    question: "What are some common utility types in TypeScript?",
    answer:
      "Common utility types include `Partial`, `Readonly`, `Record`, `Pick`, and `Omit`. They provide ways to transform existing types into new ones.",
    resources: [
      {
        title: "Utility Types",
        url: "https://www.typescriptlang.org/docs/handbook/utility-types.html",
      },
    ],
  },
  {
    id: "15",
    topic: "TypeScript Conditional Types",
    question: "What are conditional types in TypeScript?",
    answer:
      "Conditional types enable type logic based on a condition, similar to ternary operators in JavaScript. They can be used to create types based on conditional checks.",
    resources: [
      {
        title: "Conditional Types",
        url: "https://www.typescriptlang.org/docs/handbook/conditional-types.html",
      },
    ],
  },
  {
    id: "16",
    topic: "TypeScript Mapped Types",
    question: "What are mapped types in TypeScript?",
    answer:
      "Mapped types allow you to create new types by transforming properties of an existing type. They can be used to apply changes to all properties of a type.",
    resources: [
      {
        title: "Mapped Types",
        url: "https://www.typescriptlang.org/docs/handbook/mapped-types.html",
      },
    ],
  },
  {
    id: "17",
    topic: "TypeScript Type Guards",
    question: "What are type guards and how are they used in TypeScript?",
    answer:
      "Type guards are mechanisms to narrow down the type of a variable at runtime. They help ensure that a variable conforms to a specific type before performing operations on it.",
    resources: [
      {
        title: "Type Guards",
        url: "https://www.typescriptlang.org/docs/handbook/advanced-types.html#type-guards",
      },
    ],
  },
  {
    id: "18",
    topic: "TypeScript Index Signatures",
    question: "What are index signatures in TypeScript?",
    answer:
      "Index signatures allow you to define types for object properties when you do not know their names ahead of time. They specify the type of property values for a given property name pattern.",
    resources: [
      {
        title: "Index Signatures",
        url: "https://www.typescriptlang.org/docs/handbook/indexed-access-types.html#indexed-access-types",
      },
    ],
  },
  {
    id: "19",
    topic: "TypeScript Type Aliases",
    question: "What is a type alias in TypeScript?",
    answer:
      "A type alias creates a new name for a type. It can be used to simplify complex types or create custom types that represent a combination of other types.",
    resources: [
      {
        title: "Type Aliases",
        url: "https://www.typescriptlang.org/docs/handbook/advanced-types.html#type-aliases",
      },
    ],
  },
  {
    id: "20",
    topic: "TypeScript Intersection Types",
    question: "How do intersection types work in TypeScript?",
    answer:
      "Intersection types combine multiple types into one. They allow a type to satisfy multiple type constraints, combining properties and methods from different types.",
    resources: [
      {
        title: "Intersection Types",
        url: "https://www.typescriptlang.org/docs/handbook/unions-and-intersections.html#intersection-types",
      },
    ],
  },
  {
    id: "21",
    topic: "TypeScript Type Inference",
    question: "How does TypeScript's type inference work with functions?",
    answer:
      "TypeScript can infer the return type of a function based on the return statements within it. If explicit return types are not provided, TypeScript uses inference to determine the type.",
    resources: [
      {
        title: "Function Types",
        url: "https://www.typescriptlang.org/docs/handbook/functions.html#function-types",
      },
    ],
  },
  {
    id: "22",
    topic: "TypeScript Tuple Types",
    question:
      "What are tuples in TypeScript and how are they different from arrays?",
    answer:
      "Tuples are a special type of array where each element can have a different type. Unlike arrays, tuples have a fixed number of elements with specific types.",
    resources: [
      {
        title: "Tuple Types",
        url: "https://www.typescriptlang.org/docs/handbook/tuple-types.html",
      },
    ],
  },
  {
    id: "23",
    topic: "TypeScript Readonly Properties",
    question: "What does the `readonly` modifier do in TypeScript?",
    answer:
      "The `readonly` modifier makes properties immutable. Once assigned, these properties cannot be changed.",
    resources: [
      {
        title: "Readonly Properties",
        url: "https://www.typescriptlang.org/docs/handbook/interfaces.html#readonly-properties",
      },
    ],
  },
  {
    id: "24",
    topic: "TypeScript Type Narrowing",
    question:
      "What are some common techniques for type narrowing in TypeScript?",
    answer:
      "Common techniques include using type guards (e.g., `typeof`, `instanceof`), type assertions, and conditional checks to narrow down a variable's type.",
    resources: [
      {
        title: "Type Narrowing",
        url: "https://www.typescriptlang.org/docs/handbook/advanced-types.html#type-narrowing",
      },
    ],
  },
  {
    id: "25",
    topic: "TypeScript Optional Chaining",
    question: "What is optional chaining and how is it used in TypeScript?",
    answer:
      "Optional chaining allows you to safely access nested properties without having to check for `null` or `undefined` at each level. Use `?.` to access properties.",
    resources: [
      {
        title: "Optional Chaining",
        url: "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html#optional-chaining",
      },
    ],
  },
];
