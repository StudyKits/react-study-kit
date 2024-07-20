import { ChallengeConfiguration } from "@/lib/types";

const starterCode = `export default function isPalindrome(str) {
  // Your code here
}

// A helpful console log to test your function
console.log(isPalindrome("racecar")); // Expected output: true
console.log(isPalindrome("hello")); // Expected output: false
`;

const testCode = `import isPalindrome from './index';

describe('isPalindrome', () => {
  test('returns true for palindromes', () => {
    expect(isPalindrome("racecar")).toBe(true);
    expect(isPalindrome("madam")).toBe(true);
    expect(isPalindrome("level")).toBe(true);
    expect(isPalindrome("A man, a plan, a canal, Panama")).toBe(true); // Ignore case and punctuation
  });

  test('returns false for non-palindromes', () => {
    expect(isPalindrome("hello")).toBe(false);
    expect(isPalindrome("world")).toBe(false);
    expect(isPalindrome("palindrome")).toBe(false);
  });

  test('handles edge cases', () => {
    expect(isPalindrome("")).toBe(true); // An empty string is considered a palindrome
    expect(isPalindrome("a")).toBe(true); // A single character is a palindrome
  });
});
`;

const isPalindromeConfiguration: ChallengeConfiguration = {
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

export default isPalindromeConfiguration;
