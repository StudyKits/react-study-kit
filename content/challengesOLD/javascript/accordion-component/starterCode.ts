import { ChallengeConfiguration } from "@/lib/types";

const starterCode = `export default function Accordion(sections) {
  // Your code here
  // Hint: You will need to manage the active section and only show one at a time
}

// Sample sections for testing
const sections = [
  { title: "Section 1", content: "Content of section 1" },
  { title: "Section 2", content: "Content of section 2" },
  { title: "Section 3", content: "Content of section 3" },
];

// Descriptive console log for testing
console.log("Accordion with no sections:", Accordion([])); // Expected: []
console.log("Accordion with multiple sections:", Accordion(sections)); // Expected: Render accordion with only one section expanded at a time
`;

const testCode = `import Accordion from './index';

describe('Accordion', () => {
  const sections = [
    { title: "Section 1", content: "Content of section 1" },
    { title: "Section 2", content: "Content of section 2" },
    { title: "Section 3", content: "Content of section 3" },
  ];

  test('renders without crashing', () => {
    expect(() => Accordion(sections)).not.toThrow();
  });

  test('only one section is expanded at a time', () => {
    const accordion = Accordion(sections);
    expect(accordion.activeSection).toBe("Section 1");
    accordion.toggleSection("Section 2");
    expect(accordion.activeSection).toBe("Section 2");
  });
});
`;

const accordionComponentConfiguration: ChallengeConfiguration = {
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

export default accordionComponentConfiguration;
