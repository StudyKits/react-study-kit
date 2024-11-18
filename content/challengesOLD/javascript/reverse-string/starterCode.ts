import { ChallengeConfiguration } from "@/lib/types";

const starterCode = `export default function reverseString(str) {
  // Your code here
}

// A helpful console log to test your function
console.log(reverseString("hello")); // Expected output: "olleh"
`;

const testCode = `import reverseString from './index';

describe('reverseString', () => {
  test('reverses a regular string correctly', () => {
    expect(reverseString('hello')).toBe('olleh');
  });

  test('reverses an empty string correctly', () => {
    expect(reverseString('')).toBe('');
  });

  test('reverses a string with spaces correctly', () => {
    expect(reverseString('hello world')).toBe('dlrow olleh');
  });

  test('reverses a string with special characters correctly', () => {
    expect(reverseString('hello!')).toBe('!olleh');
  });

  test('reverses a string with numbers correctly', () => {
    expect(reverseString('12345')).toBe('54321');
  });
});
`;

const reverseStringConfiguration: ChallengeConfiguration = {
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

export default reverseStringConfiguration;
