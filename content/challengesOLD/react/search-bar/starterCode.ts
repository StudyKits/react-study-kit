import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import SearchBar from './SearchBar';
import './tailwind-config.ts';

const App = () => {
  const items = ['Apple', 'Banana', 'Orange', 'Grapes', 'Mango'];

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <SearchBar items={items} />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React from 'react';

type SearchBarProps = {
  items: string[];
};

const SearchBar: React.FC<SearchBarProps> = ({ items }) => {
  // Step 1: Use state to track the search query

  // Step 2: Filter items based on the search query

  return (
    <div className="w-full max-w-lg mx-auto">
      <input
        type="text"
        // Step 3: Bind the input value to the state
        placeholder="Search..."
        className="w-full p-2 border border-gray-300 rounded mb-4"
      />

      <ul className="bg-white border border-gray-300 rounded shadow min-h-[150px]">
        {/* Step 4: Conditionally render the filtered items or "no items found" */}
      </ul>
    </div>
  );
};

export default SearchBar;
`;

const testCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import SearchBar from './SearchBar';

describe('SearchBar Component', () => {
  const items = ['Apple', 'Banana', 'Orange', 'Grapes', 'Mango'];

  test('renders the search bar and filters items', () => {
    render(<SearchBar items={items} />);

    const input = screen.getByPlaceholderText('Search...');
    fireEvent.change(input, { target: { value: 'App' } });

    expect(screen.getByText('Apple')).toBeInTheDocument();
    expect(screen.queryByText('Banana')).not.toBeInTheDocument();
  });

  test('displays "no items found" when no match is found', () => {
    render(<SearchBar items={items} />);

    const input = screen.getByPlaceholderText('Search...');
    fireEvent.change(input, { target: { value: 'zzz' } });

    expect(screen.getByText('No items found')).toBeInTheDocument();
  });
});
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = { content: [], theme: { extend: {}, }, plugins: [], } satisfies Config

export default config;
`;

const searchBarChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true }, // App.tsx is read-only
    "/SearchBar.tsx": { code: challengeCode, readOnly: false },
    "/SearchBar.test.tsx": { code: testCode, readOnly: true },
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
    visibleFiles: ["/SearchBar.tsx"], // User will only interact with SearchBar.tsx
    activeFile: "/SearchBar.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default searchBarChallengeConfiguration;
