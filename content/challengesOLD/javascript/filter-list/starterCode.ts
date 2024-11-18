import { ChallengeConfiguration } from "@/lib/types";

const starterCode = `export default function filterList(items, searchTerm) {
  // Your code here
  // Hint: You'll need to return only the items that include the searchTerm
}

// Descriptive console log for testing the function
const items = ["apple", "banana", "cherry", "date", "fig"];
console.log("Filter for 'a':", filterList(items, 'a')); // Expected output: ["apple", "banana", "date"]
console.log("Filter for 'ch':", filterList(items, 'ch')); // Expected output: ["cherry"]
console.log("Filter for 'x':", filterList(items, 'x')); // Expected output: []
`;

const testCode = `import filterList from './index';

describe('filterList', () => {
  const items = ["apple", "banana", "cherry", "date", "fig"];
  
  test('filters items containing "a"', () => {
    expect(filterList(items, 'a')).toEqual(["apple", "banana", "date"]);
  });

  test('filters items containing "ch"', () => {
    expect(filterList(items, 'ch')).toEqual(["cherry"]);
  });

  test('returns an empty array when no items match', () => {
    expect(filterList(items, 'x')).toEqual([]);
  });
});
`;

const filterListConfiguration: ChallengeConfiguration = {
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

export default filterListConfiguration;
