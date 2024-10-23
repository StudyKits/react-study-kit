import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import SearchableDropdown from './SearchableDropdown';
import './tailwind-config.ts';

const App = () => {
  const options = ['Apple', 'Banana', 'Cherry', 'Date', 'Grape', 'Lemon'];

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <SearchableDropdown options={options} />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React, { useState } from 'react';

type SearchableDropdownProps = {
  options: string[];
};

const SearchableDropdown: React.FC<SearchableDropdownProps> = ({ options }) => {
  // Step 1: Track the user's input with useState

  // Step 2: Filter the options based on the search input

  return (
    <div className="p-4">
      <input
        type="text"
        placeholder="Search..."
        className="w-full p-2 border border-gray-300 rounded mb-4"
      />

      {/* Step 3: Render the filtered options */}
    </div>
  );
};

export default SearchableDropdown;
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = { content: [], theme: { extend: {}, }, plugins: [], } satisfies Config

export default config;
`;

const searchableDropdownChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/SearchableDropdown.tsx": { code: challengeCode, readOnly: false },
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
    visibleFiles: ["/SearchableDropdown.tsx"],
    activeFile: "/SearchableDropdown.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default searchableDropdownChallengeConfiguration;
