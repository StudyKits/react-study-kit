import { ChallengeConfiguration } from "@/lib/types";

const starterCode = `export default function countVowels(str) {
  // Your code here
}

// A helpful console log to test your function
console.log(countVowels("hello")); // Expected output: 2
console.log(countVowels("world")); // Expected output: 1
`;

const testCode = `import countVowels from './index';

describe('countVowels', () => {
  test('counts vowels in a simple word', () => {
    expect(countVowels("hello")).toBe(2);
    expect(countVowels("world")).toBe(1);
    expect(countVowels("aeiou")).toBe(5);
  });

  test('counts vowels in a sentence', () => {
    expect(countVowels("A quick brown fox jumps over the lazy dog")).toBe(11);
    expect(countVowels("The quick brown fox")).toBe(5);
  });

  test('handles edge cases', () => {
    expect(countVowels("")).toBe(0);
    expect(countVowels("rhythm")).toBe(0); // No vowels
  });

  test('is case insensitive', () => {
    expect(countVowels("HELLO")).toBe(2);
    expect(countVowels("WORLD")).toBe(1);
    expect(countVowels("AEIOU")).toBe(5);
  });
});
`;

const countVowelsConfiguration: ChallengeConfiguration = {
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

export default countVowelsConfiguration;
