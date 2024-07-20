import { ChallengeConfiguration } from "@/lib/types";

const starterCode = `export default function calculator(operation, a, b) {
  // Your code here
}

// Helpful console logs to test your function
console.log(calculator('add', 2, 3)); // Expected output: 5
console.log(calculator('subtract', 5, 3)); // Expected output: 2
console.log(calculator('multiply', 2, 3)); // Expected output: 6
console.log(calculator('divide', 6, 3)); // Expected output: 2
`;

const testCode = `import calculator from './index';

describe('calculator', () => {
  test('adds two numbers correctly', () => {
    expect(calculator('add', 2, 3)).toBe(5);
  });

  test('subtracts two numbers correctly', () => {
    expect(calculator('subtract', 5, 3)).toBe(2);
  });

  test('multiplies two numbers correctly', () => {
    expect(calculator('multiply', 2, 3)).toBe(6);
  });

  test('divides two numbers correctly', () => {
    expect(calculator('divide', 6, 3)).toBe(2);
  });

  test('returns "Invalid operation" for unknown operations', () => {
    expect(calculator('unknown', 2, 3)).toBe('Invalid operation');
  });

  test('returns "Cannot divide by zero" when attempting to divide by zero', () => {
    expect(calculator('divide', 6, 0)).toBe('Cannot divide by zero');
  });
});
`;

const calculatorConfiguration: ChallengeConfiguration = {
  files: {
    "/index.js": {
      code: starterCode,
      readOnly: false,
    },
    "/index.test.js": {
      code: testCode,
      readOnly: true,
    },
  },
  customSetup: {
    dependencies: {
      jest: "^27.0.6",
    },
  },
  options: {
    visibleFiles: ["/index.js"],
    activeFile: "/index.js",
  },
  template: "vanilla",
};

export default calculatorConfiguration;
