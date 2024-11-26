import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import FlexboxNavbar from './FlexboxNavbar';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-300">
      <FlexboxNavbar />
      <div className="p-6 text-center text-gray-700">
        <p>Welcome to the Flexbox Navbar Challenge! 🎉</p>
        <p>Click on the links above to see the navbar in action.</p>
      </div>
    </div>
  );
};

export default App;
`;

const starterCode = `import React from 'react';

// Flexbox Navbar Component
const FlexboxNavbar = () => {
  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto flex items-center justify-between p-4">
        <h1 className="text-xl font-bold text-gray-800">Brand</h1>
        <ul className="flex space-x-4">
          {/* TODO: Add navigation links */}
        </ul>
      </div>
    </nav>
  );
};

export default FlexboxNavbar;
`;

const solutionCode = `import React from 'react';

// Flexbox Navbar Component
const FlexboxNavbar = () => {
  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto flex items-center justify-between p-4">
        <h1 className="text-xl font-bold text-gray-800">Brand</h1>
        <ul className="flex space-x-4">
          <li>
            <a href="#" className="text-gray-700 hover:text-blue-500">
              Home
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-700 hover:text-blue-500">
              About
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-700 hover:text-blue-500">
              Services
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-700 hover:text-blue-500">
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default FlexboxNavbar;
`;

const testCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import "@testing-library/jest-dom";
import FlexboxNavbar from './FlexboxNavbar';

describe('FlexboxNavbar Component', () => {
  test('renders the brand name', () => {
    render(<FlexboxNavbar />);
    expect(screen.getByText('Brand')).toBeInTheDocument();
  });

  test('renders all navigation links', () => {
    render(<FlexboxNavbar />);
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(4);
    expect(links[0]).toHaveTextContent('Home');
    expect(links[1]).toHaveTextContent('About');
    expect(links[2]).toHaveTextContent('Services');
    expect(links[3]).toHaveTextContent('Contact');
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
        Your mission: Create a responsive navigation bar using Flexbox. This
        will be your first step toward mastering CSS layout techniques!
      </p>
      <p>Here&apos;s what you need to do:</p>
      <ul className="ml-6 list-disc">
        <li>📄 Add a brand name on the left.</li>
        <li>
          📚 Create navigation links (e.g., Home, About, Services, Contact).
        </li>
        <li>
          🎨 Style the navbar to make it visually appealing and interactive.
        </li>
      </ul>
      <details className="mt-4">
        <summary className="cursor-pointer">💡 Need a Hint?</summary>
        <ul className="ml-4 mt-2 list-inside list-disc">
          <li>
            Use <code className="rounded bg-gray-100 px-1">flex</code> and{" "}
            <code className="rounded bg-gray-100 px-1">justify-between</code> to
            space out the brand and links.
          </li>
          <li>
            Use <code className="rounded bg-gray-100 px-1">space-x-4</code> for
            even spacing between links.
          </li>
          <li>Hover states make the links more interactive!</li>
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
    "/FlexboxNavbar.tsx": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/FlexboxNavbar.tsx"],
    activeFile: "/FlexboxNavbar.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};
