import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import DynamicTable from './DynamicTable';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200">
      <DynamicTable />
    </div>
  );
};

export default App;
`;

const starterCode = `import React from 'react';

// Dynamic Table Component
const DynamicTable = () => {
  // Step 1: Define columns and rows as sample data
  const columns = []; // TODO: Add column definitions (e.g., ['Name', 'Age', 'Email'])
  const rows = []; // TODO: Add sample row data as objects (e.g., [{ Name: 'John', Age: 30, Email: 'john@example.com' }])

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-4 text-center">Dynamic Table</h1>
      <table className="table-auto w-full border-collapse border border-gray-300">
        <thead>
          <tr>
            {/* TODO: Render column headers dynamically */}
          </tr>
        </thead>
        <tbody>
          {/* TODO: Render rows dynamically */}
        </tbody>
      </table>
    </div>
  );
};

export default DynamicTable;
`;

const solutionCode = `import React from 'react';

// Dynamic Table Component
const DynamicTable = () => {
  // Column and row data
  const columns = ['Name', 'Age', 'Email'];
  const rows = [
    { Name: 'Alice', Age: 25, Email: 'alice@example.com' },
    { Name: 'Bob', Age: 30, Email: 'bob@example.com' },
    { Name: 'Charlie', Age: 35, Email: 'charlie@example.com' },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-4 text-center">Dynamic Table</h1>
      <table className="table-auto w-full border-collapse border border-gray-300">
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th key={index} className="border border-gray-300 px-4 py-2 text-left bg-gray-100">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {columns.map((column, colIndex) => (
                <td key={colIndex} className="border border-gray-300 px-4 py-2">
                  {row[column]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DynamicTable;
`;

const testCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import "@testing-library/jest-dom";
import DynamicTable from './DynamicTable';

describe('DynamicTable Component', () => {
  test('renders table headers correctly', () => {
    render(<DynamicTable />);
    const headers = screen.getAllByRole('columnheader');
    expect(headers).toHaveLength(3);
    expect(headers[0]).toHaveTextContent('Name');
    expect(headers[1]).toHaveTextContent('Age');
    expect(headers[2]).toHaveTextContent('Email');
  });

  test('renders table rows and cells correctly', () => {
    render(<DynamicTable />);
    const rows = screen.getAllByRole('row');
    expect(rows).toHaveLength(4); // 1 header row + 3 data rows

    const cells = screen.getAllByRole('cell');
    expect(cells).toHaveLength(9); // 3 rows * 3 columns
    expect(cells[0]).toHaveTextContent('Alice');
    expect(cells[1]).toHaveTextContent('25');
    expect(cells[2]).toHaveTextContent('alice@example.com');
  });
});
`;

const tailwindCode = `import type { Config } from 'tailwindcss';

const config = {
  content: [],
  theme: {
    extend: {},
  },
  plugins: [],
} satisfies Config;

export default config;
`;

export const Description: React.FC = () => {
  return (
    <div className="space-y-4">
      <p>
        Your mission: Build a dynamic table that renders columns and rows based
        on provided data. Make it reusable and flexible for any dataset.
      </p>
      <p>Here&apos;s what you need to do:</p>
      <ul className="ml-6 list-disc">
        <li>📄 Define columns and rows as arrays of strings and objects.</li>
        <li>
          🎯 Render table headers dynamically based on the column definitions.
        </li>
        <li>🎨 Render table rows dynamically based on the row data.</li>
      </ul>
      <details className="mt-4">
        <summary className="cursor-pointer">💡 Need a Hint?</summary>
        <ul className="ml-4 mt-2 list-inside list-disc">
          <li>
            Use <code className="rounded bg-gray-100 px-1">map</code> to iterate
            over columns and rows for rendering.
          </li>
          <li>
            Use <code className="rounded bg-gray-100 px-1">table-auto</code> and{" "}
            <code className="rounded bg-gray-100 px-1">border</code> classes
            from Tailwind CSS for styling.
          </li>
        </ul>
      </details>
    </div>
  );
};

export const Solutions: React.FC = () => {
  return (
    <div className="space-y-4">
      <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight">
        🎯 Solution Time! 🛠️
      </h3>
      <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-lg border bg-muted p-4">
        <code className="font-mono text-sm">{solutionCode}</code>
      </pre>
    </div>
  );
};

export const challengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/DynamicTable.tsx": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/DynamicTable.tsx"],
    activeFile: "/DynamicTable.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};
