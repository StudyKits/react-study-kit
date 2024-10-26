import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import Accordion from './Accordion';
import './tailwind-config.ts';

const App = () => {
  const items = [
    { title: 'Section 1', content: 'Content for section 1' },
    { title: 'Section 2', content: 'Content for section 2' },
    { title: 'Section 3', content: 'Content for section 3' },
  ];

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <Accordion items={items} />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React, { useState } from 'react';

type AccordionItem = {
  title: string;
  content: string;
};

type AccordionProps = {
  items: AccordionItem[];
};

const Accordion: React.FC<AccordionProps> = ({ items }) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    // Implement the toggle logic here
  };

  return (
    <div className="w-full max-w-xl mx-auto space-y-4">
      {items.map((item, index) => (
        <div key={index} className="border-b border-gray-300 transition-all duration-300">
          <h3
            className="text-lg font-medium p-4 cursor-pointer bg-gray-100 hover:bg-gray-200 transition-colors duration-300"
            onClick={() => toggleItem(index)}
          >
            {item.title}
          </h3>
          {/* Add conditional rendering with smooth transitions */}
          <div
            className={\`overflow-hidden transition-all duration-300 \${expandedIndex === index ? 'max-h-40' : 'max-h-0'}\`}
          >
            <p className="p-4 bg-gray-100 text-gray-700">{item.content}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Accordion;
`;

const testCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Accordion from './Accordion';

describe('Accordion Component', () => {
  const items = [
    { title: 'Section 1', content: 'Content for section 1' },
    { title: 'Section 2', content: 'Content for section 2' },
    { title: 'Section 3', content: 'Content for section 3' },
  ];

  test('renders the accordion with items', () => {
    render(<Accordion items={items} />);

    items.forEach(item => {
      expect(screen.getByText(item.title)).toBeInTheDocument();
    });
  });

  test('toggles the content when title is clicked', () => {
    render(<Accordion items={items} />);

    const section1Title = screen.getByText('Section 1');
    fireEvent.click(section1Title);

    expect(screen.getByText('Content for section 1')).toBeInTheDocument();

    fireEvent.click(section1Title);

    expect(screen.queryByText('Content for section 1')).not.toBeInTheDocument();
  });
});
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = { content: [], theme: { extend: {}, }, plugins: [], } satisfies Config

export default config;
`;

const accordionChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/Accordion.tsx": { code: challengeCode, readOnly: false },
    "/App.test.tsx": { code: testCode, readOnly: true },
    "/tailwind-config.ts": { code: tailwindCode, readOnly: true },
  },
  customSetup: {
    dependencies: {
      react: "^18.2.0",
      "react-dom": "^18.2.0",
      "react-scripts": "latest",
      "@testing-library/react": "^14.0.0",
      "@testing-library/jest-dom": "^6.0.0",
      "@testing-library/user-event": "^14.0.0",
      tailwindcss: "^3.3.0",
      typescript: "latest",
    },
  },
  options: {
    visibleFiles: ["/Accordion.tsx"],
    activeFile: "/Accordion.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default accordionChallengeConfiguration;
