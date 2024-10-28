import { ChallengeConfiguration } from "@/lib/types";

const starterCode = `export default function sortByProperty(arr, property) {
  // Your code here
  // Hint: You will need to use array's sort method, and compare objects based on the given property
}

// Sample array of objects for testing
const items = [
  { name: 'Apple', price: 10 },
  { name: 'Banana', price: 5 },
  { name: 'Cherry', price: 15 },
];

// Descriptive console log for testing the function
console.log("Sort by price (ascending):", sortByProperty(items, 'price')); 
console.log("Sort by name (alphabetical):", sortByProperty(items, 'name'));
`;

const testCode = `import sortByProperty from './index';

describe('sortByProperty', () => {
  const items = [
    { name: 'Apple', price: 10 },
    { name: 'Banana', price: 5 },
    { name: 'Cherry', price: 15 },
  ];

  test('sorts by price (ascending)', () => {
    const sorted = sortByProperty(items, 'price');
    expect(sorted[0].price).toBe(5);
    expect(sorted[2].price).toBe(15);
  });

  test('sorts by name (alphabetical)', () => {
    const sorted = sortByProperty(items, 'name');
    expect(sorted[0].name).toBe('Apple');
    expect(sorted[2].name).toBe('Cherry');
  });

  test('handles edge cases with empty array', () => {
    expect(sortByProperty([], 'name')).toEqual([]);
  });

  test('returns original array when property is invalid', () => {
    const invalidSort = sortByProperty(items, 'invalidProperty');
    expect(invalidSort).toEqual(items);
  });
});
`;

const sortByPropertyConfiguration: ChallengeConfiguration = {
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

export default sortByPropertyConfiguration;
