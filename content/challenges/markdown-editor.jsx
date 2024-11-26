// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import MarkdownEditor from './MarkdownEditor';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-gray-300">
      <MarkdownEditor />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import MarkdownEditor from './MarkdownEditor';

describe('MarkdownEditor Component', () => {
  test('renders input and preview correctly', () => {
    render(<MarkdownEditor />);

    const textarea = screen.getByPlaceholderText(/Enter Markdown/i);
    const preview = screen.getByTestId('markdown-preview');

    fireEvent.change(textarea, { target: { value: '# Hello World' } });
    expect(preview.innerHTML).toContain('<h1>Hello World</h1>');

    fireEvent.change(textarea, { target: { value: '**Bold Text**' } });
    expect(preview.innerHTML).toContain('<strong>Bold Text</strong>');
  });
});
`;

const solutionCode = `import React, { useState } from 'react';
import marked from 'marked';

const MarkdownEditor = () => {
  const [markdown, setMarkdown] = useState('');

  const handleInputChange = (e) => {
    setMarkdown(e.target.value);
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md w-4/5 max-w-4xl">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Markdown Editor</h2>
      <textarea
        className="w-full p-4 border rounded-lg mb-4 resize-none h-40"
        placeholder="Enter Markdown here..."
        value={markdown}
        onChange={handleInputChange}
      />
      <div
        className="prose prose-sm max-w-none border-t pt-4"
        data-testid="markdown-preview"
        dangerouslySetInnerHTML={{ __html: marked(markdown) }}
      />
    </div>
  );
};

export default MarkdownEditor;
`;

const starterCode = `import React, { useState } from 'react';
import marked from 'marked';

const MarkdownEditor = () => {
  const [markdown, setMarkdown] = useState('');

  const handleInputChange = (e) => {
    // TODO: Update the state with the input value
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md w-4/5 max-w-4xl">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Markdown Editor</h2>
      <textarea
        className="w-full p-4 border rounded-lg mb-4 resize-none h-40"
        placeholder="Enter Markdown here..."
        value={markdown}
        onChange={handleInputChange}
      />
      <div
        className="prose prose-sm max-w-none border-t pt-4"
        data-testid="markdown-preview"
        // TODO: Render the converted markdown here
      />
    </div>
  );
};

export default MarkdownEditor;
`;

const tailwindCode = `module.exports = {
  content: [],
  theme: {
    extend: {},
  },
  plugins: [require('@tailwindcss/typography')],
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
          Build a markdown editor that allows users to enter Markdown text in a
          textarea and preview the rendered HTML in real time.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Creating documentation tools with live previews.</li>
          <li>• Building markdown-based blog or note editors.</li>
          <li>• Learning about data transformation in React.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement a textarea that updates its state and displays the converted
          Markdown in real time. Utilize the following:
        </p>
        <ul className="ml-6 space-y-2 text-sm text-muted-foreground">
          <li>
            1. Manage textarea state with <code>useState</code>.
          </li>
          <li>
            2. Convert Markdown to HTML using the <code>marked</code> library.
          </li>
          <li>
            3. Render the converted HTML dynamically in a preview section.
          </li>
        </ul>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">useState</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">DangerouslySetInnerHTML</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Markdown Parsing</code>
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
            <span>• Managing State in React</span>
          </a>
          <a
            href="https://marked.js.org/using_advanced#browser"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• Marked.js Documentation</span>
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
          Learn how to build a markdown editor by combining React state
          management with the <code>marked</code> library for Markdown parsing.
        </p>
      </div>

      {/* Explanation */}
      <div>
        <h4 className="font-medium">1️⃣ Managing State</h4>
        <p className="ml-4 text-muted-foreground">
          Use <code>useState</code> to store the user&apos;s input in a
          controlled textarea. Every keystroke updates the state, ensuring React
          is always aware of the current input value.
        </p>
      </div>

      <div>
        <h4 className="font-medium">2️⃣ Parsing Markdown</h4>
        <p className="ml-4 text-muted-foreground">
          The <code>marked</code> library takes the user&apos;s input and
          converts it into safe, valid HTML. This makes rendering Markdown a
          breeze.
        </p>
      </div>

      <div>
        <h4 className="font-medium">3️⃣ Rendering HTML</h4>
        <p className="ml-4 text-muted-foreground">
          Render the converted Markdown using the{" "}
          <code>dangerouslySetInnerHTML</code> attribute. Ensure the output is
          styled using Tailwind&apos;s <code>@tailwindcss/typography</code>{" "}
          plugin for a polished look.
        </p>
      </div>

      {/* Complete Solution */}
      <div className="space-y-3">
        <h4 className="font-medium">🎨 Complete Solution</h4>
        <div className="ml-4">
          <pre className="overflow-x-auto whitespace-pre-wrap break-words">
            <code className="text-sm">{solutionCode}</code>
          </pre>
        </div>
      </div>

      {/* Pro Tips */}
      <div>
        <h4 className="font-medium">💡 Pro Tips</h4>
        <ul className="ml-6 space-y-2 text-sm text-muted-foreground">
          <li>• Sanitize the HTML output for security if needed.</li>
          <li>• Consider adding syntax highlighting for code blocks.</li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Watch Out For</h4>
        <ul className="ml-6 space-y-2 text-sm text-muted-foreground">
          <li>• Overlooking input sanitization for untrusted Markdown.</li>
          <li>• Forgetting to debounce the input updates for performance.</li>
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
    "/MarkdownEditor.js": { code: starterCode, readOnly: false },
    "/tailwind-config.js": { code: tailwindCode, readOnly: true },
  },
  customSetup: {
    dependencies: {
      "@testing-library/jest-dom": "^6.0.0",
      "@testing-library/react": "^14.0.0",
      "@testing-library/user-event": "^14.0.0",
      marked: "^4.0.0",
      react: "^18.2.0",
      "react-dom": "^18.2.0",
      "react-scripts": "latest",
      tailwindcss: "^3.3.0",
      "@tailwindcss/typography": "^0.5.0",
    },
  },
  options: {
    visibleFiles: ["/MarkdownEditor.js"],
    activeFile: "/MarkdownEditor.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
