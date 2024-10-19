import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import Dropdown from './Dropdown';
import './tailwind-config.ts';

const App = () => {
  const options = ['Option 1', 'Option 2', 'Option 3'];

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <Dropdown options={options} />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React, { useState } from 'react';

type DropdownProps = {
  options: string[];
};

const Dropdown: React.FC<DropdownProps> = ({ options }) => {
  // Step 1: Use state to manage whether the dropdown is open or closed

  // Step 2: Handle option selection and store the selected option

  // Step 3: Use conditional rendering to show or hide the dropdown options

  return (
    <div className="relative">
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded"
        onClick={() => { /* Step 4: Toggle the dropdown */ }}
      >
        {/* Display selected option or 'Select an option' */}
      </button>

      {/* Conditionally render the options here */}
      {false && (
        <ul className="absolute mt-2 bg-white border border-gray-300 rounded shadow-lg w-48">
          {options.map((option, index) => (
            <li
              key={index}
              className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
              onClick={() => { /* Step 5: Handle option click */ }}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dropdown;
`;

const testCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Dropdown from './Dropdown';

describe('Dropdown Component', () => {
  const options = ['Option 1', 'Option 2', 'Option 3'];

  test('renders the dropdown button', () => {
    render(<Dropdown options={options} />);
    expect(screen.getByText('Select an option')).toBeInTheDocument();
  });

  test('opens and closes the dropdown', () => {
    render(<Dropdown options={options} />);
    const button = screen.getByText('Select an option');

    fireEvent.click(button);
    expect(screen.getByText('Option 1')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Option 1'));
    expect(button).toHaveTextContent('Selected: Option 1');
  });
});
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = { content: [], theme: { extend: {}, }, plugins: [], } satisfies Config

export default config;
`;

const dropdownChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true }, // App.tsx is read-only
    "/Dropdown.tsx": { code: challengeCode, readOnly: false },
    "/Dropdown.test.tsx": { code: testCode, readOnly: true },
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
    visibleFiles: ["/Dropdown.tsx"], // User will only interact with Dropdown.tsx
    activeFile: "/Dropdown.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default dropdownChallengeConfiguration;
