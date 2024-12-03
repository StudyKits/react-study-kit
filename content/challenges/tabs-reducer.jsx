// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import TabsReducer from './TabsReducer';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-100 to-purple-200">
      <h1 className="text-2xl font-bold mb-4">Tabs Navigation with useReducer</h1>
      <TabsReducer />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import TabsReducer from './TabsReducer';

describe('TabsReducer Component', () => {
  test('renders tabs and switches content on click', () => {
    render(<TabsReducer />);
    const tab1 = screen.getByText(/Tab 1/i);
    const tab2 = screen.getByText(/Tab 2/i);

    expect(screen.getByText(/Content for Tab 1/i)).toBeInTheDocument();

    fireEvent.click(tab2);
    expect(screen.getByText(/Content for Tab 2/i)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useReducer } from 'react';

const tabs = [
  { id: 'tab1', label: 'Tab 1', content: 'Content for Tab 1' },
  { id: 'tab2', label: 'Tab 2', content: 'Content for Tab 2' },
  { id: 'tab3', label: 'Tab 3', content: 'Content for Tab 3' },
];

const tabReducer = (state, action) => {
  switch (action.type) {
    case 'SET_ACTIVE_TAB':
      return { ...state, activeTab: action.payload };
    default:
      return state;
  }
};

const TabsReducer = () => {
  const [state, dispatch] = useReducer(tabReducer, { activeTab: tabs[0].id });

  const handleTabClick = (tabId) => {
    dispatch({ type: 'SET_ACTIVE_TAB', payload: tabId });
  };

  const activeTabContent = tabs.find(tab => tab.id === state.activeTab).content;

  return (
    <div className="w-full max-w-md p-4 bg-white rounded shadow">
      <div className="flex space-x-4 border-b pb-2 mb-4">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab.id)}
            className={\`px-4 py-2 rounded \${state.activeTab === tab.id ? 'bg-indigo-500 text-white' : 'bg-gray-200'}\`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="text-gray-700">{activeTabContent}</div>
    </div>
  );
};

export default TabsReducer;
`;

const starterCode = `import React, { useReducer } from 'react';

const tabs = [
  { id: 'tab1', label: 'Tab 1', content: 'Content for Tab 1' },
  { id: 'tab2', label: 'Tab 2', content: 'Content for Tab 2' },
  { id: 'tab3', label: 'Tab 3', content: 'Content for Tab 3' },
];

const tabReducer = (state, action) => {
  // TODO: Handle tab switching logic using reducer
};

const TabsReducer = () => {
  const [state, dispatch] = useReducer(tabReducer, { activeTab: tabs[0].id });

  const handleTabClick = (tabId) => {
    // TODO: Dispatch the action to switch tabs
  };

  const activeTabContent = tabs.find(tab => tab.id === state.activeTab).content;

  return (
    <div className="w-full max-w-md p-4 bg-white rounded shadow">
      <div className="flex space-x-4 border-b pb-2 mb-4">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab.id)}
            className={\`px-4 py-2 rounded \${state.activeTab === tab.id ? 'bg-indigo-500 text-white' : 'bg-gray-200'}\`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="text-gray-700">{activeTabContent}</div>
    </div>
  );
};

export default TabsReducer;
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
          Build a tab navigation system using React&apos;s{" "}
          <code>useReducer</code> hook for state management.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Creating navigation systems for dashboards.</li>
          <li>• Managing complex state transitions in UI components.</li>
          <li>• Building modular and reusable tabbed interfaces.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement the tab navigation system using <code>useReducer</code>.
          Each tab should update the active content dynamically.
        </p>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              useReducer
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              State Management
            </code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/managing-state"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Managing State with Reducers</span>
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
          Learn how to implement tab navigation using <code>useReducer</code>.
          This method is useful for managing state transitions in a scalable
          way.
        </p>
      </div>

      {/* Step Breakdown */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Define Tabs and Reducer</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Define a list of tabs and a reducer function to handle state
          transitions. The reducer manages which tab is currently active.
        </p>

        <h4 className="font-medium">2️⃣ Dispatch Actions</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Dispatch actions to update the active tab. Use the{" "}
          <code>onClick</code> event on buttons to trigger these actions.
        </p>

        <h4 className="font-medium">3️⃣ Dynamically Render Content</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the active tab&apos;s state to determine which content to display.
        </p>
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
      <div>
        <h4 className="font-medium">🌟 Pro Tips</h4>
        <ul className="ml-4 list-disc text-muted-foreground">
          <li>• Use reducers for predictable state transitions.</li>
          <li>• Keep reducer functions small and focused.</li>
          <li>• Modularize your tab components for reusability.</li>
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
    "/TabsReducer.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/TabsReducer.js"],
    activeFile: "/TabsReducer.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
