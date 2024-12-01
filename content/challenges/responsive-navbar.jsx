// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import ResponsiveNavbar from './responsive-navbar';

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <ResponsiveNavbar />
      <div className="mt-16 p-4">
        <h1 className="text-3xl font-bold">Responsive Navbar Example</h1>
        <p className="mt-4 text-gray-600">
          Resize the browser to see how the navbar toggles between states.
        </p>
      </div>
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import ResponsiveNavbar from './responsive-navbar';

describe('ResponsiveNavbar Component', () => {
  test('toggles the menu visibility on button click', () => {
    render(<ResponsiveNavbar />);
    const toggleButton = screen.getByRole('button', { name: /menu/i });
    fireEvent.click(toggleButton);
    expect(screen.getByText(/home/i)).toBeVisible();
    fireEvent.click(toggleButton);
    expect(screen.queryByText(/home/i)).not.toBeVisible();
  });

  test('renders navigation links', () => {
    render(<ResponsiveNavbar />);
    const links = screen.getAllByRole('link');
    expect(links.length).toBe(3);
    expect(screen.getByText(/home/i)).toBeInTheDocument();
    expect(screen.getByText(/about/i)).toBeInTheDocument();
    expect(screen.getByText(/contact/i)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState, useRef } from 'react';

const ResponsiveNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef(null);

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-blue-600 text-white shadow-md z-10">
      <div className="flex items-center justify-between p-4 max-w-7xl mx-auto">
        <div className="text-xl font-bold">My Website</div>
        <button
          className="block md:hidden bg-blue-700 px-3 py-2 rounded"
          onClick={toggleMenu}
        >
          Menu
        </button>
        <div
          ref={navRef}
          className={\`flex flex-col md:flex-row md:items-center md:space-x-6 transition-all md:static \${isOpen ? 'absolute top-16 w-full bg-blue-600 p-4' : 'hidden md:flex'}\`}
        >
          <a href="#" className="block py-2 md:py-0 hover:text-blue-300">
            Home
          </a>
          <a href="#" className="block py-2 md:py-0 hover:text-blue-300">
            About
          </a>
          <a href="#" className="block py-2 md:py-0 hover:text-blue-300">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
};

export default ResponsiveNavbar;
`;

const starterCode = `import React, { useState, useRef } from 'react';

const ResponsiveNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef(null);

  const toggleMenu = () => {
    // TODO: Update the state to toggle the menu visibility
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-blue-600 text-white shadow-md z-10">
      <div className="flex items-center justify-between p-4 max-w-7xl mx-auto">
        <div className="text-xl font-bold">My Website</div>
        <button
          className="block md:hidden bg-blue-700 px-3 py-2 rounded"
          onClick={toggleMenu}
        >
          Menu
        </button>
        <div
          ref={navRef}
          className={\`flex flex-col md:flex-row md:items-center md:space-x-6 transition-all md:static \${isOpen ? 'absolute top-16 w-full bg-blue-600 p-4' : 'hidden md:flex'}\`}
        >
          {/* TODO: Add navigation links */}
        </div>
      </div>
    </nav>
  );
};

export default ResponsiveNavbar;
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
          Create a responsive navigation bar using <code>useState</code> and{" "}
          <code>useRef</code>. The navbar should toggle visibility for mobile
          and desktop views.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Creating user-friendly navigation for web applications.</li>
          <li>• Enhancing user experience with responsive designs.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Build a navbar that:
        </p>
        <ul className="ml-6 list-disc text-muted-foreground">
          <li>• Toggles visibility for mobile users.</li>
          <li>
            • Includes navigation links for &ldquo;Home,&rdquo;
            &ldquo;About,&rdquo; and &ldquo;Contact.&rdquo;
          </li>
        </ul>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              useState
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">useRef</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              Responsive Design
            </code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/state-and-lifecycle"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: State and Lifecycle</span>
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
          Learn to create a responsive navigation bar that adjusts for mobile
          and desktop views using React hooks like <code>useState</code> and{" "}
          <code>useRef</code>.
        </p>
      </div>

      {/* Step Breakdown */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Manage State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useState</code> to manage the visibility of the menu for
          mobile users.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">2️⃣ Use Refs</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Utilize <code>useRef</code> for direct DOM access, ensuring proper
          rendering of the navigation bar.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">3️⃣ Responsive Design</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Apply Tailwind CSS to make the navbar visually appealing and
          responsive across devices.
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

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 list-disc text-muted-foreground">
          <li>• Forgetting to update the menu visibility state.</li>
          <li>• Not using proper classNames for responsive design.</li>
          <li>• Overcomplicating the component without ref usage.</li>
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
    "/responsive-navbar.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/responsive-navbar.js"],
    activeFile: "/responsive-navbar.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
