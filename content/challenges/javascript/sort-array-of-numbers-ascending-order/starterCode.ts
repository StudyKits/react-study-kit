import { ChallengeConfiguration } from "@/lib/types";

const starterCode = `export default function sortArray(arr) {
  // Your code here
}

// A helpful console log to test your function
console.log(sortArray([5, 3, 8, 1, 2])); // Expected output: [1, 2, 3, 5, 8]
console.log(sortArray([10, -1, 2, 0, 8])); // Expected output: [-1, 0, 2, 8, 10]
`;

const testCode = `import sortArray from './index';

describe('sortArray', () => {
  test('sorts an array of numbers in ascending order', () => {
    expect(sortArray([5, 3, 8, 1, 2])).toEqual([1, 2, 3, 5, 8]);
    expect(sortArray([10, -1, 2, 0, 8])).toEqual([-1, 0, 2, 8, 10]);
  });

  test('handles arrays with negative numbers', () => {
    expect(sortArray([-3, -1, -7, -2])).toEqual([-7, -3, -2, -1]);
    expect(sortArray([-5, 0, 2, -1])).toEqual([-5, -1, 0, 2]);
  });

  test('handles arrays with identical numbers', () => {
    expect(sortArray([7, 7, 7, 7])).toEqual([7, 7, 7, 7]);
    expect(sortArray([1, 1, 1, 1, 1])).toEqual([1, 1, 1, 1, 1]);
  });

  test('handles empty arrays', () => {
    expect(sortArray([])).toEqual([]);
  });

  test('handles arrays with a single element', () => {
    expect(sortArray([5])).toEqual([5]);
  });
});
`;

const sortArrayConfiguration: ChallengeConfiguration = {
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

export default sortArrayConfiguration;
