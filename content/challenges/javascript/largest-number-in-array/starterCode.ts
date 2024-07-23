import { ChallengeConfiguration } from "@/lib/types";

const starterCode = `export default function findLargestNumber(arr) {
  // Your code here
}

// A helpful console log to test your function
console.log(findLargestNumber([1, 2, 3, 4, 5])); // Expected output: 5
console.log(findLargestNumber([-10, -20, -30, -5])); // Expected output: -5
`;

const testCode = `import findLargestNumber from './index';

describe('findLargestNumber', () => {
  test('finds the largest number in a positive array', () => {
    expect(findLargestNumber([1, 2, 3, 4, 5])).toBe(5);
    expect(findLargestNumber([10, 20, 30, 40, 50])).toBe(50);
  });

  test('finds the largest number in a mixed array', () => {
    expect(findLargestNumber([-10, -20, 30, 40, 5])).toBe(40);
    expect(findLargestNumber([0, -1, 5, -10])).toBe(5);
  });

  test('finds the largest number in a negative array', () => {
    expect(findLargestNumber([-10, -20, -30, -5])).toBe(-5);
    expect(findLargestNumber([-100, -200, -300, -50])).toBe(-50);
  });

  test('handles an array with a single element', () => {
    expect(findLargestNumber([10])).toBe(10);
  });

  test('handles an empty array', () => {
    expect(findLargestNumber([])).toBeUndefined();
  });
});
`;

const findLargestNumberConfiguration: ChallengeConfiguration = {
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

export default findLargestNumberConfiguration;
