// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import Tabs from './Tabs';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-100 to-purple-200">
      <Tabs />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Tabs from './Tabs';

describe('Tabs Component', () => {
  test('displays the correct content for each tab', () => {
    render(<Tabs />);
    const tab1 = screen.getByText(/Tab 1/);
    const tab2 = screen.getByText(/Tab 2/);
    const tab3 = screen.getByText(/Tab 3/);

    fireEvent.click(tab1);
    expect(screen.getByText(/Content for Tab 1/)).toBeInTheDocument();

    fireEvent.click(tab2);
    expect(screen.getByText(/Content for Tab 2/)).toBeInTheDocument();

    fireEvent.click(tab3);
    expect(screen.getByText(/Content for Tab 3/)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const Tabs = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = ['Tab 1', 'Tab 2', 'Tab 3'];
  const contents = [
    'Content for Tab 1',
    'Content for Tab 2',
    'Content for Tab 3',
  ];

  return (
    <div className="p-6 bg-white rounded-lg shadow-md text-center border border-gray-300">
      <div className="flex space-x-4 justify-center mb-4">
        {tabs.map((tab, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)}
            className={\`px-4 py-2 rounded-lg \${index === activeTab ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'}\`}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="text-gray-700 font-medium">{contents[activeTab]}</div>
    </div>
  );
};

export default Tabs;
`;

const starterCode = `import React, { useState } from 'react';

// Tabs Component
const Tabs = () => {
  // Step 1: Set up state to track the active tab
  const [activeTab, setActiveTab] = useState(0);

  const tabs = ['Tab 1', 'Tab 2', 'Tab 3'];
  const contents = [
    'Content for Tab 1',
    'Content for Tab 2',
    'Content for Tab 3',
  ];

  return (
    <div className="p-6 bg-white rounded-lg shadow-md text-center border border-gray-300">
      <div className="flex space-x-4 justify-center mb-4">
        {tabs.map((tab, index) => (
          <button
            key={index}
            onClick={() => {}}
            className="px-4 py-2 rounded-lg bg-gray-200 text-gray-800"
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="text-gray-700 font-medium">{/* TODO: Display the content for the active tab */}</div>
    </div>
  );
};

export default Tabs;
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
      {/* Quick Overview */}
      <div>
        <h3 className="mb-2 font-medium">📝 Description</h3>
        <p className="text-muted-foreground">
          Learn how to implement dynamic tab switching using the{" "}
          <code>useState</code> hook. Update the <strong>Tabs</strong> component
          to display the content for the active tab and visually highlight it.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Implementing tab-based navigation in dashboards.</li>
          <li>• Switching between categories in e-commerce filters.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>Tabs</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Use <code>useState</code> to track the active tab index.
          </li>
          <li>
            Dynamically update the displayed content based on the active tab.
          </li>
          <li>Visually highlight the active tab.</li>
        </ul>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">useState</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Dynamic Rendering</code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/state-a-components-memory"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: State</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export const Solutions = () => {
  return (
    <div className="space-y-8">
      {/* Introduction */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Solution Walkthrough</h3>
        <p className="text-muted-foreground">
          Dynamic tab switching is implemented using state to track the active
          tab index. Let’s break down how <strong>Tabs</strong> achieves this.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Setting Up State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useState</code> to track the active tab:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const [activeTab, setActiveTab] = useState(0);`}</code>
        </div>

        <h4 className="font-medium">2️⃣ Dynamically Highlighting Tabs</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Update the button class dynamically based on the active tab index:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`className={\`px-4 py-2 rounded-lg \${index === activeTab ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'}\`}`}</code>
        </div>

        <h4 className="font-medium">3️⃣ Rendering Active Content</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the active tab index to render the corresponding content:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`<div>{contents[activeTab]}</div>`}</code>
        </div>
      </div>

      {/* Complete Solution */}
      <div className="space-y-3">
        <h4 className="font-medium">🎨 Complete Solution</h4>
        <div className="ml-4">
          <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-lg border p-4">
            <code className="text-sm">{solutionCode}</code>
          </pre>
        </div>
      </div>

      {/* Pro Tips */}
      <div className="space-y-3">
        <h4 className="font-medium">💡 Pro Tips</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Use arrays for tabs and content to make the component more scalable.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Add animations for smoother transitions between tabs.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to update the state when a tab is clicked.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Not dynamically rendering content based on the active tab.
          </li>
        </ul>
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
    "/Tabs.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/Tabs.js"],
    activeFile: "/Tabs.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
