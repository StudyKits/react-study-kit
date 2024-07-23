import { ChallengeConfiguration } from "@/lib/types";

const starterCode = `export default function isEvenOrOdd(number) {
  // Your code here
}

// A helpful console log to test your function
console.log(isEvenOrOdd(2)); // Expected output: "even"
console.log(isEvenOrOdd(3)); // Expected output: "odd"
`;

const testCode = `import isEvenOrOdd from './index';

describe('isEvenOrOdd', () => {
  test('returns "even" for even numbers', () => {
    expect(isEvenOrOdd(2)).toBe('even');
    expect(isEvenOrOdd(0)).toBe('even');
    expect(isEvenOrOdd(-4)).toBe('even');
  });

  test('returns "odd" for odd numbers', () => {
    expect(isEvenOrOdd(3)).toBe('odd');
    expect(isEvenOrOdd(1)).toBe('odd');
    expect(isEvenOrOdd(-5)).toBe('odd');
  });

  test('handles edge cases', () => {
    expect(isEvenOrOdd(0)).toBe('even');
    expect(isEvenOrOdd(-1)).toBe('odd');
  });
});
`;

const isEvenOrOddConfiguration: ChallengeConfiguration = {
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

export default isEvenOrOddConfiguration;
