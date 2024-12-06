// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import Accordion from './Accordion';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-100 to-indigo-200">
      <Accordion />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Accordion from './Accordion';

describe('Accordion Component', () => {
  test('toggles the active panel correctly', () => {
    render(<Accordion />);
    const firstPanelHeader = screen.getByText(/Section 1/);
    const secondPanelHeader = screen.getByText(/Section 2/);

    // Check that the first panel toggles
    fireEvent.click(firstPanelHeader);
    expect(screen.getByText(/Content for Section 1/)).toBeInTheDocument();

    // Check that the second panel toggles and the first collapses
    fireEvent.click(secondPanelHeader);
    expect(screen.getByText(/Content for Section 2/)).toBeInTheDocument();
    expect(screen.queryByText(/Content for Section 1/)).not.toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const Accordion = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const togglePanel = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <div className="w-80 bg-white shadow-md rounded">
      {[
        { title: 'Section 1', content: 'Content for Section 1' },
        { title: 'Section 2', content: 'Content for Section 2' },
        { title: 'Section 3', content: 'Content for Section 3' },
      ].map((panel, index) => (
        <div key={index} className="border-b">
          <button
            className="w-full text-left px-4 py-2 font-medium text-gray-800 bg-gray-100"
            onClick={() => togglePanel(index)}
          >
            {panel.title}
          </button>
          {activeIndex === index && (
            <div className="px-4 py-2 bg-gray-50">{panel.content}</div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Accordion;
`;

const starterCode = `import React, { useState } from 'react';

// Accordion Component
const Accordion = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const togglePanel = (index) => {
    // TODO: Set the activeIndex based on the clicked panel
  };

  return (
    <div className="w-80 bg-white shadow-md rounded">
      {[
        { title: 'Section 1', content: 'Content for Section 1' },
        { title: 'Section 2', content: 'Content for Section 2' },
        { title: 'Section 3', content: 'Content for Section 3' },
      ].map((panel, index) => (
        <div key={index} className="border-b">
          <button
            className="w-full text-left px-4 py-2 font-medium text-gray-800 bg-gray-100"
            onClick={() => {}}
          >
            {panel.title}
          </button>
          {/* TODO: Conditionally render the content for the active panel */}
        </div>
      ))}
    </div>
  );
};

export default Accordion;
`;

const tailwindCode = `module.exports = {
  content: [],
  theme: {
    extend: {},
  },
  plugins: [],
};
`;

// ============================================================================
// Components
// ============================================================================

export const Description = () => {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="mb-2 font-medium">📝 Description</h3>
        <p className="text-muted-foreground">
          Build an accordion component where users can toggle panels to show or
          hide content.
        </p>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• FAQ sections in web applications.</li>
          <li>• Collapsible menus or categories.</li>
          <li>• Reducing content clutter on a page.</li>
        </ul>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>Accordion</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Toggle the visibility of content when the panel header is clicked.
          </li>
          <li>Ensure only one panel is open at a time.</li>
          <li>Hide the content if the same panel is clicked again.</li>
        </ul>
      </div>
    </div>
  );
};

export const Solutions = () => {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="mb-2 font-medium">🎯 Solution Walkthrough</h3>
        <p className="text-muted-foreground">
          Managing the state of an accordion requires conditionally rendering
          the content based on user interaction. Here&apos;s how to approach it:
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Managing Active State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use state to track the currently active panel index:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const [activeIndex, setActiveIndex] = useState(null);`}</code>
        </div>
        <h4 className="font-medium">2️⃣ Toggling Panels</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Toggle the panel by checking if the clicked panel is already active:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const togglePanel = (index) => {
  setActiveIndex(index === activeIndex ? null : index);
};`}</code>
        </div>
        <h4 className="font-medium">3️⃣ Conditional Rendering</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Render the panel&apos;s content only if it matches the active index:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`{activeIndex === index && (
  <div>{panel.content}</div>
)}`}</code>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// Challenge Configuration
// ============================================================================

export const challengeConfiguration = {
  files: {
    "/App.test.js": { code: appTestCode, readOnly: true },
    "/App.js": { code: appCode, readOnly: true },
    "/Accordion.js": { code: starterCode, readOnly: false },
    "/tailwind-config.js": { code: tailwindCode, readOnly: true },
  },
  customSetup: {
    dependencies: {
      "@testing-library/jest-dom": "^6.0.0",
      "@testing-library/react": "^14.0.0",
      "@testing-library/user-event": "^14.0.0",
      react: "^18.2.0",
      "react-dom": "^18.2.0",
      "react-scripts": "latest",
      tailwindcss: "^3.3.0",
    },
  },
  options: {
    visibleFiles: ["/Accordion.js", "/App.js"],
    activeFile: "/Accordion.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
