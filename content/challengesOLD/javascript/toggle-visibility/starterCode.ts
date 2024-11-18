import { ChallengeConfiguration } from "@/lib/types";

const starterCode = `export default function toggleVisibility(isVisible) {
  // Implement the toggle logic here
  // Hint: You'll need to return the opposite of 'isVisible'
}

// Descriptive console logs to help test your function
console.log("When visibility is true:", toggleVisibility(true));  // Expected output: false
console.log("When visibility is false:", toggleVisibility(false)); // Expected output: true
`;

const testCode = `import toggleVisibility from './index';

describe('toggleVisibility', () => {
  test('toggles visibility from true to false', () => {
    expect(toggleVisibility(true)).toBe(false);
  });

  test('toggles visibility from false to true', () => {
    expect(toggleVisibility(false)).toBe(true);
  });
});
`;

const toggleVisibilityConfiguration: ChallengeConfiguration = {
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

export default toggleVisibilityConfiguration;
