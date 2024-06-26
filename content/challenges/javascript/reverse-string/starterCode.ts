import { ChallengeConfiguration } from "@/lib/types";

const starterCode = `export default function reverseString(str) {
  // your code here
}

const text = "Hello, world!";

// A helpful console log to test your function
console.log(reverseString(text));
`;

const testCode = `import reverseString from './index';

describe('reverseString', () => {
  test('calculates total cost of items in cart', () => {
    const text = "Hello, world!";

    expect(reverseString(text)).toBe("!dlrow ,olleH");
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
