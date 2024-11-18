import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import AccordionList from './AccordionList';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <AccordionList />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React, { useState } from 'react';

const AccordionList: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const sections = [    { title: 'Section 1', content: 'This is the content for section 1.' },    { title: 'Section 2', content: 'This is the content for section 2.' },    { title: 'Section 3', content: 'This is the content for section 3.' },  ];

  const handleToggle = (index: number) => {
    // Step 1: Toggle the open section
  };

  return (
    <div className="space-y-4">
      {sections.map((section, index) => (
        <div key={index}>
          {/* Step 2: Render the section button */}
          <button className="bg-gray-200 p-4 w-full text-left">
            {section.title}
          </button>

          {/* Step 3: Conditionally render the content based on openIndex */}
        </div>
      ))}
    </div>
  );
};

export default AccordionList;
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = { content: [], theme: { extend: {}, }, plugins: [], } satisfies Config

export default config;
`;

const accordionListChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/AccordionList.tsx": { code: challengeCode, readOnly: false },
    "/tailwind-config.ts": { code: tailwindCode, readOnly: true },
  },
  customSetup: {
    dependencies: {
      react: "^18.2.0",
      "react-dom": "^18.2.0",
      "react-scripts": "latest",
      tailwindcss: "^3.3.0",
      typescript: "latest",
    },
  },
  options: {
    visibleFiles: ["/AccordionList.tsx"],
    activeFile: "/AccordionList.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default accordionListChallengeConfiguration;
