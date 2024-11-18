import { ChallengeConfiguration } from "@/lib/types";

const starterCode = `export default function addNumbers(a, b) {
  // Your code here
}

// A helpful console log to test your function
console.log(addNumbers(2, 3)); // Expected output: 5
`;

const testCode = `import addNumbers from './index';

describe('addNumbers', () => {
  test('adds two positive numbers correctly', () => {
    expect(addNumbers(2, 3)).toBe(5);
  });

  test('adds a positive number and zero correctly', () => {
    expect(addNumbers(7, 0)).toBe(7);
  });

  test('adds two negative numbers correctly', () => {
    expect(addNumbers(-4, -6)).toBe(-10);
  });

  test('adds a positive and a negative number correctly', () => {
    expect(addNumbers(5, -3)).toBe(2);
  });
});
`;

const addNumbersConfiguration: ChallengeConfiguration = {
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

export default addNumbersConfiguration;
