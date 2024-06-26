import { ChallengeConfiguration } from "@/lib/types";

const starterCode = `export default function findMax(arr) {
  // code here
}

const numbers = [3, 6, 2, 8, 1];

// A helpful console log to test your function
console.log(findMax(numbers)); // Expected output: 8
`;

const testCode = `import findMax from './index';

describe('findMax', () => {
  test('find max of numbers', () => {
const numbers = [3, 6, 2, 8, 1];

    expect(findMax(numbers)).toBe(8);
  });
});
`;

const findMaxConfiguration: ChallengeConfiguration = {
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

export default findMaxConfiguration;
