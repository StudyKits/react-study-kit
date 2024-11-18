import { ChallengeConfiguration } from "@/lib/types";

const starterCode = `export default function calculateTotal(cart) {
  // Your code here
}

const cart = [
  { name: "Shirt", price: 20 },
  { name: "Pants", price: 30 },
  { name: "Shoes", price: 50 }
];

// A helpful console log to test your function
console.log(calculateTotal(cart));
`;

const testCode = `import calculateTotal from './index';

describe('calculateTotal', () => {
  test('calculates total cost of items in cart', () => {
    const cart = [
      { name: "Item1", price: 10 },
      { name: "Item2", price: 15 },
      { name: "Item3", price: 25 }
    ];

    expect(calculateTotal(cart)).toBe(50);
  });
});
`;

const calculateTotalConfiguration: ChallengeConfiguration = {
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

export default calculateTotalConfiguration;
