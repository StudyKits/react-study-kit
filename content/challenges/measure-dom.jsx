// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import MeasureDOM from './MeasureDOM';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-teal-200">
      <h1 className="text-2xl font-bold mb-4">Measure DOM with useLayoutEffect</h1>
      <MeasureDOM />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import MeasureDOM from './MeasureDOM';

describe('MeasureDOM Component', () => {
  test('renders the component and measures DOM', () => {
    render(<MeasureDOM />);
    const box = screen.getByTestId('box');
    expect(box).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useLayoutEffect, useRef, useState } from 'react';

const MeasureDOM = () => {
  const boxRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    if (boxRef.current) {
      const { offsetWidth, offsetHeight } = boxRef.current;
      setDimensions({ width: offsetWidth, height: offsetHeight });
    }
  }, []);

  return (
    <div className="p-4 bg-white rounded shadow-md w-full max-w-md text-center">
      <div
        ref={boxRef}
        data-testid="box"
        className="w-40 h-40 bg-blue-300 mx-auto mb-4"
      >
        Resizable Box
      </div>
      <p className="text-gray-700">
        Width: {dimensions.width}px, Height: {dimensions.height}px
      </p>
    </div>
  );
};

export default MeasureDOM;
`;

const starterCode = `import React, { useLayoutEffect, useRef, useState } from 'react';

const MeasureDOM = () => {
  const boxRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    // TODO: Measure the dimensions of the box element and set them in state
  }, []);

  return (
    <div className="p-4 bg-white rounded shadow-md w-full max-w-md text-center">
      <div
        ref={boxRef}
        data-testid="box"
        className="w-40 h-40 bg-blue-300 mx-auto mb-4"
      >
        Resizable Box
      </div>
      <p className="text-gray-700">
        Width: {dimensions.width}px, Height: {dimensions.height}px
      </p>
    </div>
  );
};

export default MeasureDOM;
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
          Learn how to measure DOM elements dynamically in React using the
          <code> useLayoutEffect</code> hook. You&apos;ll calculate the
          dimensions of an element and display the values in real-time.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Responsive design adjustments based on element size.</li>
          <li>• Dynamic rendering of content based on DOM measurements.</li>
          <li>• Advanced animations that rely on element dimensions.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement a component that uses <code>useLayoutEffect</code> to
          measure and display the dimensions of a DOM element.
        </p>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">useRef</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              useLayoutEffect
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              DOM Measurements
            </code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/referencing-values-with-refs"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Referencing Values with Refs</span>
          </a>
          <a
            href="https://react.dev/learn/synchronizing-with-effects"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Synchronizing with Effects</span>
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
          Learn how to measure and interact with DOM elements dynamically using
          React&apos;s <code>useLayoutEffect</code> and <code>useRef</code>.
        </p>
      </div>

      {/* Step Breakdown */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Attach a Reference to the DOM</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the <code>useRef</code> hook to attach a reference to the DOM
          element you want to measure.
        </p>

        <h4 className="font-medium">2️⃣ Measure DOM Dimensions</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Inside <code>useLayoutEffect</code>, use the reference to access the
          DOM element and extract its dimensions. Update the component state
          with these measurements.
        </p>

        <h4 className="font-medium">3️⃣ Update Dimensions Dynamically</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Ensure that the dimensions update whenever the component or DOM
          element is resized.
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

      {/* Pro Tips */}
      <div>
        <h4 className="font-medium">💡 Pro Tips</h4>
        <ul className="ml-4 list-disc text-muted-foreground">
          <li>
            • Avoid overusing <code>useLayoutEffect</code> as it can block
            rendering.
          </li>
          <li>
            • Use <code>useEffect</code> for non-layout-related effects.
          </li>
          <li>• Combine with a resize observer for dynamic responsiveness.</li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 list-disc text-muted-foreground">
          <li>• Forgetting to attach the ref to the DOM element.</li>
          <li>
            • Not cleaning up effects in <code>useLayoutEffect</code>.
          </li>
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
    "/MeasureDOM.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/MeasureDOM.js"],
    activeFile: "/MeasureDOM.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
