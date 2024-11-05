import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import Pagination from './Pagination';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <Pagination totalPages={5} />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React, { useState } from 'react';

type PaginationProps = {
  totalPages: number;
};

const Pagination: React.FC<PaginationProps> = ({ totalPages }) => {
  // Step 1: Use state to manage the current page

  // Step 2: Handle page changes (Previous/Next buttons and page numbers)

  return (
    <div className="flex items-center space-x-2">
      {/* Step 3: Add Previous button */}
      <button
        className="px-4 py-2 bg-gray-200 text-gray-700 rounded disabled:opacity-50"
        // Disable the button if on the first page
      >
        Previous
      </button>

      {/* Step 4: Render page numbers dynamically */}
      {Array(totalPages).fill(null).map((_, index) => (
        <button
          key={index}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded"
          onClick={() => { /* Handle page click */ }}
        >
          {index + 1}
        </button>
      ))}

      {/* Step 5: Add Next button */}
      <button
        className="px-4 py-2 bg-gray-200 text-gray-700 rounded disabled:opacity-50"
        // Disable the button if on the last page
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
`;

const testCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Pagination from './Pagination';

describe('Pagination Component', () => {
  test('renders page numbers and navigation buttons', () => {
    render(<Pagination totalPages={5} />);

    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('4')).toBeInTheDocument();
    expect(screen.getByText('5')).toBeInTheDocument();
  });

  test('handles page navigation correctly', () => {
    render(<Pagination totalPages={5} />);
    
    const nextButton = screen.getByText('Next');
    fireEvent.click(nextButton);
    
    expect(screen.getByText('2')).toHaveClass('bg-blue-500 text-white');
  });
});
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = { content: [], theme: { extend: {}, }, plugins: [], } satisfies Config

export default config;
`;

const paginationChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true }, // App.tsx is read-only
    "/Pagination.tsx": { code: challengeCode, readOnly: false },
    "/Pagination.test.tsx": { code: testCode, readOnly: true },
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
    visibleFiles: ["/Pagination.tsx"], // User will only interact with Pagination.tsx
    activeFile: "/Pagination.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default paginationChallengeConfiguration;
