import { ChallengeConfiguration } from "@/lib/types";

const starterCode = `export default function generateRandomId(length) {
  // Your code here
  // Hint: Use characters from 'A-Z', 'a-z', '0-9'
}

// Descriptive console log for testing
console.log("Generated ID (length 8):", generateRandomId(8)); // Expected: Random alphanumeric string of 8 characters
console.log("Generated ID (length 5):", generateRandomId(5)); // Expected: Random alphanumeric string of 5 characters
`;

const testCode = `import generateRandomId from './index';

describe('generateRandomId', () => {
  test('generates an ID of the specified length', () => {
    expect(generateRandomId(8)).toHaveLength(8);
    expect(generateRandomId(5)).toHaveLength(5);
  });

  test('generates unique IDs', () => {
    const id1 = generateRandomId(8);
    const id2 = generateRandomId(8);
    expect(id1).not.toBe(id2);
  });

  test('returns an empty string for length 0', () => {
    expect(generateRandomId(0)).toBe('');
  });
});
`;

const randomIdGeneratorConfiguration: ChallengeConfiguration = {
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

export default randomIdGeneratorConfiguration;
