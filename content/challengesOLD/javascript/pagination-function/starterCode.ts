import { ChallengeConfiguration } from "@/lib/types";

const starterCode = `export default function paginate(items, pageSize, currentPage) {
  // Your code here
  // Hint: You need to calculate the start and end indices for the page
}

// Sample data for testing
const items = ['item1', 'item2', 'item3', 'item4', 'item5', 'item6', 'item7', 'item8'];

// Descriptive console log for testing
console.log("Page 1 (page size 3):", paginate(items, 3, 1)); // Expected: ['item1', 'item2', 'item3']
console.log("Page 2 (page size 3):", paginate(items, 3, 2)); // Expected: ['item4', 'item5', 'item6']
console.log("Page 3 (page size 3):", paginate(items, 3, 3)); // Expected: ['item7', 'item8']
`;

const testCode = `import paginate from './index';

describe('paginate', () => {
  const items = ['item1', 'item2', 'item3', 'item4', 'item5', 'item6', 'item7', 'item8'];

  test('returns correct items for page 1', () => {
    expect(paginate(items, 3, 1)).toEqual(['item1', 'item2', 'item3']);
  });

  test('returns correct items for page 2', () => {
    expect(paginate(items, 3, 2)).toEqual(['item4', 'item5', 'item6']);
  });

  test('returns remaining items for the last page', () => {
    expect(paginate(items, 3, 3)).toEqual(['item7', 'item8']);
  });

  test('returns an empty array when page is out of range', () => {
    expect(paginate(items, 3, 4)).toEqual([]);
  });

  test('handles edge cases with an empty array', () => {
    expect(paginate([], 3, 1)).toEqual([]);
  });
});
`;

const paginationFunctionConfiguration: ChallengeConfiguration = {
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

export default paginationFunctionConfiguration;
