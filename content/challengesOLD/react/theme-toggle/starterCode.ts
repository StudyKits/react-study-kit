import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import { ThemeProvider, ThemedComponent } from './ThemeToggle';
import './tailwind-config.ts';

const App = () => {
  return (
    <ThemeProvider>
      <ThemedComponent />
    </ThemeProvider>
  );
};

export default App;
`;

const challengeCode = `import React, { createContext, useReducer, useContext } from 'react';

// Step 1: Create a context to hold the current theme and the function to toggle it

// Step 2: Define a reducer function to handle toggling the theme

// Step 3: Create a provider component that passes down the theme and dispatch

// Step 4: Use the context to access the current theme and toggle function

// Step 5: Implement a button to toggle between light and dark modes

const ThemeToggleButton: React.FC = () => {
  // Access theme and dispatch from context
  return (
    <button>
      {/* Toggle Theme Button */}
    </button>
  );
};

// Themed component that adjusts style based on the current theme
const ThemedComponent: React.FC = () => {
  return (
    <div>
      <ThemeToggleButton />
    </div>
  );
};

export { ThemeProvider, ThemedComponent };
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = { content: [], theme: { extend: {}, }, plugins: [], } satisfies Config

export default config;
`;

const themeToggleChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/ThemeToggle.tsx": { code: challengeCode, readOnly: false },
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
    visibleFiles: ["/ThemeToggle.tsx"],
    activeFile: "/ThemeToggle.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default themeToggleChallengeConfiguration;
