import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import BlogLayout from './BlogLayout';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-300">
      <BlogLayout />
    </div>
  );
};

export default App;
`;

const starterCode = `import React from 'react';

// Blog Layout Component
const BlogLayout = () => {
  return (
    <div className="p-6">
      <header className="mb-6">
        {/* TODO: Add a title for the blog */}
      </header>
      <main className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* TODO: Add sections for the main content and sidebar */}
      </main>
      <footer className="mt-6 text-center">
        {/* TODO: Add footer content */}
      </footer>
    </div>
  );
};

export default BlogLayout;
`;

const solutionCode = `import React from 'react';

// Blog Layout Component
const BlogLayout = () => {
  return (
    <div className="p-6">
      <header className="mb-6 text-center">
        <h1 className="text-3xl font-bold text-gray-800">My Blog</h1>
        <p className="text-gray-600">Insights, stories, and more</p>
      </header>
      <main className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <section className="md:col-span-2 bg-white p-4 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-800">Main Content</h2>
          <p className="text-gray-600 mt-2">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam non
            urna eu lectus aliquet sollicitudin non vitae velit.
          </p>
        </section>
        <aside className="bg-white p-4 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-800">Sidebar</h2>
          <ul className="mt-2 space-y-2">
            <li className="text-gray-600">Recent Posts</li>
            <li className="text-gray-600">Categories</li>
            <li className="text-gray-600">Tags</li>
          </ul>
        </aside>
      </main>
      <footer className="mt-6 text-center text-gray-600">
        &copy; 2024 My Blog. All rights reserved.
      </footer>
    </div>
  );
};

export default BlogLayout;
`;

const testCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import "@testing-library/jest-dom";
import BlogLayout from './BlogLayout';

describe('BlogLayout Component', () => {
  test('renders the blog title', () => {
    render(<BlogLayout />);
    expect(screen.getByText('My Blog')).toBeInTheDocument();
  });

  test('renders the main content and sidebar sections', () => {
    render(<BlogLayout />);
    expect(screen.getByText('Main Content')).toBeInTheDocument();
    expect(screen.getByText('Sidebar')).toBeInTheDocument();
  });

  test('renders footer content', () => {
    render(<BlogLayout />);
    expect(screen.getByText(/© 2024 My Blog. All rights reserved./)).toBeInTheDocument();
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
        Your mission: Design a simple blog layout with a main content section, a
        sidebar, and a footer using semantic HTML5 elements.
      </p>
      <p>Here&apos;s what you need to do:</p>
      <ul className="ml-6 list-disc">
        <li>📄 Add a header with a blog title and tagline.</li>
        <li>📚 Create a main content section and a sidebar.</li>
        <li>🎨 Add a footer with copyright information.</li>
      </ul>
      <details className="mt-4">
        <summary className="cursor-pointer">💡 Need a Hint?</summary>
        <ul className="ml-4 mt-2 list-inside list-disc">
          <li>
            Use <code className="rounded bg-gray-100 px-1">grid</code> and{" "}
            <code className="rounded bg-gray-100 px-1">md:grid-cols-*</code> to
            create a responsive layout.
          </li>
          <li>
            Use semantic elements like{" "}
            <code className="rounded bg-gray-100 px-1">header</code>,{" "}
            <code className="rounded bg-gray-100 px-1">main</code>, and{" "}
            <code className="rounded bg-gray-100 px-1">footer</code>.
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
    "/BlogLayout.tsx": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/BlogLayout.tsx"],
    activeFile: "/BlogLayout.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};
