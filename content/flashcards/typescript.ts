import { Flashcardv2 } from "@/lib/types";

export const typescriptFlashcards: Flashcardv2[] = [
  {
    id: 1,
    question: "What are TypeScript interfaces?",
    answer:
      "Interfaces define contracts in your code and provide explicit names for type checking.",
    code: `interface User {
  id: number;
  name: string;
  email?: string;  // Optional property
  readonly createdAt: Date;  // Read-only property
}

function createUser(user: User): User {
  return user;
}`,
    explanation:
      "Interfaces are a fundamental way to describe object shapes in TypeScript, allowing you to define required, optional, and read-only properties.",
    tips: [
      "Use interfaces for object type definitions",
      "Can be extended by other interfaces",
      "Supports optional and readonly modifiers",
    ],
    resources: [
      {
        title: "TypeScript Handbook: Interfaces",
        url: "https://www.typescriptlang.org/docs/handbook/interfaces.html",
      },
    ],
  },
  {
    id: 2,
    question: "What are TypeScript generics?",
    answer:
      "Generics allow you to write flexible, reusable functions and classes that can work with multiple types while maintaining type safety.",
    code: `function identity<T>(arg: T): T {
  return arg;
}

// Usage
let num = identity<number>(123);
let str = identity('hello'); // Type inference

interface Container<T> {
  value: T;
  getValue(): T;
}`,
    explanation:
      "Generics provide a way to make components work with any data type while still providing compile-time type safety.",
    tips: [
      "Use T, U, K, V as conventional type parameter names",
      "Enables type-safe generic collections",
      "Can have multiple type parameters",
    ],
    resources: [
      {
        title: "TypeScript Handbook: Generics",
        url: "https://www.typescriptlang.org/docs/handbook/generics.html",
      },
    ],
  },
  {
    id: 3,
    question: "What are union and intersection types?",
    answer:
      "Union types allow a value to be one of several types, while intersection types combine multiple types into one.",
    code: `// Union type
type StringOrNumber = string | number;

// Intersection type
interface HasName { name: string; }
interface HasAge { age: number; }
type Person = HasName & HasAge;

function process(input: StringOrNumber) {
  if (typeof input === 'string') {
    return input.toUpperCase();
  }
  return input * 2;
}`,
    explanation:
      "Union types use the | operator to indicate that a value can be one of several types, while intersection types use & to combine multiple types.",
    tips: [
      "Use type guards with union types",
      "Intersection types must satisfy all combined types",
      "Useful for mixing in capabilities to a type",
    ],
    resources: [
      {
        title: "TypeScript Handbook: Union Types",
        url: "https://www.typescriptlang.org/docs/handbook/unions-and-intersections.html",
      },
    ],
  },
  {
    id: 4,
    question: "What are type guards in TypeScript?",
    answer:
      "Type guards are expressions that perform runtime checks to guarantee the type of a value in a scope.",
    code: `function isString(value: unknown): value is string {
  return typeof value === 'string';
}

function processValue(value: string | number) {
  if (isString(value)) {
    // TypeScript knows value is string here
    console.log(value.toUpperCase());
  } else {
    // TypeScript knows value is number here
    console.log(value.toFixed(2));
  }
}`,
    explanation:
      "Type guards help narrow down the type of a value within conditional blocks, enabling type-safe operations.",
    tips: [
      "typeof is a built-in type guard",
      "instanceof works for classes",
      "Can create custom type guard functions",
    ],
    resources: [
      {
        title: "TypeScript Handbook: Type Guards",
        url: "https://www.typescriptlang.org/docs/handbook/advanced-types.html#type-guards-and-differentiating-types",
      },
    ],
  },
  {
    id: 5,
    question: "What are mapped types in TypeScript?",
    answer:
      "Mapped types allow you to create new types based on existing ones by transforming their properties.",
    code: `type Readonly<T> = {
  readonly [P in keyof T]: T[P];
};

type Partial<T> = {
  [P in keyof T]?: T[P];
};

interface User {
  name: string;
  age: number;
}

type ReadonlyUser = Readonly<User>;
type PartialUser = Partial<User>;`,
    explanation:
      "Mapped types provide a way to transform each property in a type according to a rule, creating new utility types.",
    tips: [
      "Built-in mapped types include Partial, Readonly, Record",
      "Can create custom mapped types",
      "Useful for type transformations",
    ],
    resources: [
      {
        title: "TypeScript Handbook: Mapped Types",
        url: "https://www.typescriptlang.org/docs/handbook/advanced-types.html#mapped-types",
      },
    ],
  },
  {
    id: 6,
    question: "What are conditional types in TypeScript?",
    answer:
      "Conditional types select one of two possible types based on a condition expressed as a type relationship test.",
    code: `type NonNullable<T> = T extends null | undefined ? never : T;

type ExtractType<T, U> = T extends U ? T : never;

// Example usage
type StringType = ExtractType<string | number, string>; // string
type NullableString = string | null;
type NonNullString = NonNullable<NullableString>; // string`,
    explanation:
      "Conditional types use the extends keyword with a ternary operator to create types that depend on type relationships.",
    tips: [
      "Useful for creating flexible type definitions",
      "Often used with generics",
      "Can be used with unions and never type",
    ],
    resources: [
      {
        title: "TypeScript Handbook: Conditional Types",
        url: "https://www.typescriptlang.org/docs/handbook/advanced-types.html#conditional-types",
      },
    ],
  },
  {
    id: 7,
    question: "What are TypeScript decorators?",
    answer:
      "Decorators are special declarations that can be attached to class declarations, methods, properties, or parameters to modify their behavior.",
    code: `// Method decorator
function log(target: any, key: string, descriptor: PropertyDescriptor) {
  const original = descriptor.value;
  descriptor.value = function(...args: any[]) {
    console.log(\`Calling \${key} with \${args}\`);
    return original.apply(this, args);
  };
  return descriptor;
}

class Calculator {
  @log
  add(a: number, b: number) {
    return a + b;
  }
}`,
    explanation:
      "Decorators provide a way to add both annotations and metadata to class declarations and members.",
    tips: [
      "Enable experimentalDecorators in tsconfig",
      "Can be used for validation, logging, etc.",
      "Can be stacked (multiple decorators)",
    ],
    resources: [
      {
        title: "TypeScript Docs: Decorators",
        url: "https://www.typescriptlang.org/docs/handbook/decorators.html",
      },
    ],
  },
  {
    id: 8,
    question: "What are TypeScript utility types?",
    answer:
      "Utility types are built-in types that facilitate common type transformations.",
    code: `interface User {
  name: string;
  age: number;
  email: string;
}

type UserPartial = Partial<User>;  // All properties optional
type UserReadonly = Readonly<User>;  // All properties readonly
type NameAndAge = Pick<User, 'name' | 'age'>;  // Selected properties
type UserWithoutEmail = Omit<User, 'email'>;  // Omit properties
type EmailOrUndefined = Extract<string | undefined, string>;  // Extract matching types`,
    explanation:
      "TypeScript provides several utility types that help transform existing types into new types.",
    tips: [
      "Use Partial for optional fields",
      "Use Pick/Omit for property selection",
      "Use Record for dynamic property names",
    ],
    resources: [
      {
        title: "TypeScript Docs: Utility Types",
        url: "https://www.typescriptlang.org/docs/handbook/utility-types.html",
      },
    ],
  },
  {
    id: 9,
    question: "What are template literal types?",
    answer:
      "Template literal types allow you to create new types based on string literal combinations.",
    code: `type Direction = 'top' | 'right' | 'bottom' | 'left';
type Margin = \`margin-\${Direction}\`;  // 'margin-top' | 'margin-right' | etc.

type Status = 'success' | 'error';
type Message = \`API \${Status}\`;  // 'API success' | 'API error'

type PropName = 'prop1' | 'prop2';
type GetterName = \`get\${Capitalize<PropName>}\`;  // 'getProp1' | 'getProp2'`,
    explanation:
      "Template literal types combine literal types to create new string literal types, similar to template literals in JavaScript.",
    tips: [
      "Can use with unions",
      "Supports string manipulation types",
      "Useful for creating consistent string patterns",
    ],
    resources: [
      {
        title: "TypeScript Docs: Template Literal Types",
        url: "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
      },
    ],
  },
  {
    id: 10,
    question: "What are index types in TypeScript?",
    answer:
      "Index types allow you to create types based on the property names of another type.",
    code: `interface Person {
  name: string;
  age: number;
}

type PersonKeys = keyof Person;  // 'name' | 'age'

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const person: Person = { name: 'John', age: 25 };
const name = getProperty(person, 'name');  // type: string`,
    explanation:
      "Index types provide a way to work with the properties of a type in a type-safe way.",
    tips: [
      "Use keyof for property names",
      "Combine with generics for type safety",
      "Useful for generic property access",
    ],
    resources: [
      {
        title: "TypeScript Docs: Index Types",
        url: "https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html",
      },
    ],
  },
  {
    id: 11,
    question: "What are discriminated unions in TypeScript?",
    answer:
      "Discriminated unions are union types with a common discriminant property that allows TypeScript to narrow down the type.",
    code: `type Circle = {
  kind: 'circle';
  radius: number;
};

type Square = {
  kind: 'square';
  sideLength: number;
};

type Shape = Circle | Square;

function getArea(shape: Shape): number {
  switch (shape.kind) {
    case 'circle':
      return Math.PI * shape.radius ** 2;
    case 'square':
      return shape.sideLength ** 2;
  }
}`,
    explanation:
      "Discriminated unions make it easier to work with union types by providing a common property that identifies the specific type.",
    tips: [
      "Use literal type for discriminant",
      "Enables exhaustive checking",
      "Improves type inference",
    ],
    resources: [
      {
        title: "TypeScript Docs: Discriminated Unions",
        url: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions",
      },
    ],
  },
  {
    id: 12,
    question: "What are abstract classes in TypeScript?",
    answer:
      "Abstract classes serve as base classes that cannot be instantiated directly and may contain abstract methods.",
    code: `abstract class Animal {
  abstract makeSound(): void;
  
  move(): void {
    console.log('Moving...');
  }
}

class Dog extends Animal {
  makeSound(): void {
    console.log('Woof!');
  }
}

// Error: Cannot create instance of abstract class
// const animal = new Animal();

const dog = new Dog();  // OK`,
    explanation:
      "Abstract classes provide a way to define common behavior while requiring implementing classes to provide specific implementations.",
    tips: [
      "Cannot instantiate abstract classes",
      "Must implement abstract methods",
      "Can contain concrete methods",
    ],
    resources: [
      {
        title: "TypeScript Docs: Abstract Classes",
        url: "https://www.typescriptlang.org/docs/handbook/2/classes.html#abstract-classes-and-members",
      },
    ],
  },
  {
    id: 13,
    question: "What are type assertions in TypeScript?",
    answer:
      "Type assertions allow you to tell TypeScript that you know more about the type of a value than it does.",
    code: `// Using angle-bracket syntax
let someValue: any = "this is a string";
let strLength: number = (<string>someValue).length;

// Using as syntax
let someValue: any = "this is a string";
let strLength: number = (someValue as string).length;

// Const assertions
const colors = ['red', 'green', 'blue'] as const;
// Type is readonly ['red', 'green', 'blue']`,
    explanation:
      "Type assertions provide a way to override TypeScript's inferred types, but they don't perform runtime type checking.",
    tips: [
      "Use as syntax in JSX",
      "Don't use to bypass type checking",
      "Consider const assertions for immutable values",
    ],
    resources: [
      {
        title: "TypeScript Docs: Type Assertions",
        url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-assertions",
      },
    ],
  },
  {
    id: 14,
    question: "What are type predicates in TypeScript?",
    answer:
      "Type predicates are functions that return a boolean and help TypeScript narrow down types.",
    code: `function isString(value: unknown): value is string {
  return typeof value === 'string';
}

function processValue(value: unknown) {
  if (isString(value)) {
    // TypeScript knows value is a string here
    console.log(value.toUpperCase());
  }
}

interface Cat { meow(): void }
interface Dog { bark(): void }

function isCat(animal: Cat | Dog): animal is Cat {
  return 'meow' in animal;
}`,
    explanation:
      "Type predicates allow you to create custom type guards that help TypeScript understand type narrowing in your code.",
    tips: [
      "Return type must be parameterName is Type",
      "Useful for custom type guards",
      "Helps with type narrowing",
    ],
    resources: [
      {
        title: "TypeScript Docs: Type Predicates",
        url: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates",
      },
    ],
  },
  {
    id: 15,
    question: "What are namespace and module augmentation in TypeScript?",
    answer:
      "Namespace and module augmentation allow you to extend existing types and modules with new functionality.",
    code: `// Extending an existing module
declare module 'lodash' {
  interface LoDashStatic {
    customFunction(arg: string): number;
  }
}

// Extending an existing interface
interface String {
  padZeros(length: number): string;
}

String.prototype.padZeros = function(length: number): string {
  return this.padStart(length, '0');
};`,
    explanation:
      "Module and interface augmentation provide ways to add new declarations to existing types and modules.",
    tips: [
      "Use declare module for external modules",
      "Can extend built-in types",
      "Useful for adding type definitions",
    ],
    resources: [
      {
        title: "TypeScript Docs: Module Augmentation",
        url: "https://www.typescriptlang.org/docs/handbook/declaration-merging.html#module-augmentation",
      },
    ],
  },
  {
    id: 16,
    question: "What are infer types in TypeScript?",
    answer:
      "The infer keyword allows you to extract type information from conditional types.",
    code: `type ReturnType<T> = T extends (...args: any[]) => infer R ? R : any;

type GetArrayElement<T> = T extends (infer U)[] ? U : never;

// Examples
type Func = () => string;
type FuncReturn = ReturnType<Func>;  // string

type NumberArray = number[];
type Element = GetArrayElement<NumberArray>;  // number`,
    explanation:
      "infer allows you to extract and reference types within conditional types, useful for creating complex type transformations.",
    tips: [
      "Use with conditional types",
      "Helpful for type inference",
      "Can infer multiple types",
    ],
    resources: [
      {
        title: "TypeScript Docs: Inferring Types",
        url: "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types",
      },
    ],
  },
  {
    id: 17,
    question: "What are satisfies operators in TypeScript?",
    answer:
      "The satisfies operator allows you to verify that a value matches a type without widening its type inference.",
    code: `type Colors = 'red' | 'green' | 'blue';
type RGB = [number, number, number];

const palette = {
  red: [255, 0, 0],
  green: [0, 255, 0],
  blue: [0, 0, 255]
} satisfies Record<Colors, RGB>;

// Type is preserved
palette.red[0];  // number
// Error: Property 'yellow' does not exist
palette.yellow;`,
    explanation:
      "satisfies provides type checking while preserving the precise inferred type of a value.",
    tips: [
      "Preserves literal types",
      "Better than type assertions",
      "Enables better type inference",
    ],
    resources: [
      {
        title: "TypeScript Docs: satisfies Operator",
        url: "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html#the-satisfies-operator",
      },
    ],
  },
  {
    id: 18,
    question: "What are const type parameters in TypeScript?",
    answer:
      "Const type parameters allow you to infer literal types in generic functions.",
    code: `function firstElement<const T extends readonly any[]>(arr: T) {
  return arr[0] as T[number];
}

// Infers literal type
const result = firstElement(['a', 'b'] as const);  // type: 'a'

function makeRecord<const T extends string>(
  keys: readonly T[]
) {
  return Object.fromEntries(
    keys.map(key => [key, 0])
  ) as Record<T, number>;
}`,
    explanation:
      "Const type parameters preserve literal types in generic type inference, providing more precise types.",
    tips: [
      "Use with readonly arrays",
      "Preserves literal types",
      "Combines well with as const",
    ],
    resources: [
      {
        title: "TypeScript Docs: Const Type Parameters",
        url: "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-0.html#const-type-parameters",
      },
    ],
  },
  {
    id: 19,
    question: "What are template parameter types in TypeScript?",
    answer:
      "Template parameter types allow you to create generic types that depend on string literal patterns.",
    code: `type PropType<T, Path extends string> = 
  Path extends \`\${infer Key}.\${infer Rest}\`
    ? Key extends keyof T
      ? PropType<T[Key], Rest>
      : never
    : Path extends keyof T
      ? T[Path]
      : never;

interface User {
  info: {
    name: string;
    age: number;
  };
}

type NameType = PropType<User, 'info.name'>;  // string`,
    explanation:
      "Template parameter types combine template literal types with conditional types to create powerful type transformations.",
    tips: [
      "Use with recursive types",
      "Combine with infer",
      "Useful for deep property access",
    ],
    resources: [
      {
        title: "TypeScript Docs: Template Literal Types",
        url: "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
      },
    ],
  },
  {
    id: 20,
    question: "What are symbol and unique symbol types in TypeScript?",
    answer:
      "Symbols are unique identifiers, and unique symbol is a subtype of symbol that refers to a specific symbol value.",
    code: `// Regular symbol
const sym: symbol = Symbol();

// Unique symbol
declare const uniqueSym: unique symbol;
const mySymbol = Symbol() as const;  // Type is unique symbol

// Usage in types
interface Obj {
  [sym]: string;        // Regular symbol
  [uniqueSym]: number;  // Unique symbol
}

// Symbol as computed property
const key = Symbol('description');
const obj = {
  [key]: 'value'
};`,
    explanation:
      "Unique symbols provide a way to create truly unique property keys and ensure type safety with symbol values.",
    tips: [
      "Use unique symbol for singleton types",
      "Declare with const assertions",
      "Useful for branded types",
    ],
    resources: [
      {
        title: "TypeScript Docs: Symbols",
        url: "https://www.typescriptlang.org/docs/handbook/symbols.html",
      },
    ],
  },
];
