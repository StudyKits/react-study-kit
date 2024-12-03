// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React, { useState } from 'react';
import useInfiniteScroll from './infinite-scroll-hook';

const App = () => {
  const [data, setData] = useState(Array.from({ length: 20 }, (_, i) => i + 1));
  const [loading, setLoading] = useState(false);

  const fetchMoreData = () => {
    setLoading(true);
    setTimeout(() => {
      const newItems = Array.from(
        { length: 20 },
        (_, i) => data.length + i + 1
      );
      setData((prevData) => [...prevData, ...newItems]);
      setLoading(false);
    }, 1500);
  };

  const { lastElementRef } = useInfiniteScroll(fetchMoreData, loading);

  return (
    <div className="flex flex-col items-center min-h-screen bg-gradient-to-br from-blue-100 to-green-200">
      <h1 className="text-2xl font-bold mb-4">Infinite Scrolling</h1>
      <ul className="bg-white p-4 rounded shadow-md w-full max-w-md">
        {data.map((item, index) => (
          <li
            key={index}
            ref={data.length === index + 1 ? lastElementRef : null}
            className="p-2 border-b last:border-0"
          >
            Item {item}
          </li>
        ))}
      </ul>
      {loading && <p className="mt-4">Loading more data...</p>}
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

describe('Infinite Scrolling Hook', () => {
  test('renders initial list of items', () => {
    render(<App />);
    expect(screen.getByText(/Item 1/i)).toBeInTheDocument();
    expect(screen.getByText(/Item 20/i)).toBeInTheDocument();
  });

  test('renders loading indicator', () => {
    render(<App />);
    expect(screen.getByText(/Loading more data.../i)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import { useEffect, useRef } from 'react';

const useInfiniteScroll = (fetchMore, loading) => {
  const observer = useRef(null);

  const lastElementRef = useRef(null);

  useEffect(() => {
    if (loading) return;

    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          fetchMore();
        }
      },
      { threshold: 1.0 }
    );

    if (lastElementRef.current) {
      observer.current.observe(lastElementRef.current);
    }

    return () => observer.current && observer.current.disconnect();
  }, [loading, fetchMore]);

  return { lastElementRef };
};

export default useInfiniteScroll;
`;

const starterCode = `import { useEffect, useRef } from 'react';

const useInfiniteScroll = (fetchMore, loading) => {
  const observer = useRef(null);

  const lastElementRef = useRef(null);

  useEffect(() => {
    if (loading) return;

    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          fetchMore();
        }
      },
      { threshold: 1.0 }
    );

    // TODO: Observe the last element

    return () => observer.current && observer.current.disconnect();
  }, [loading, fetchMore]);

  return { lastElementRef };
};

export default useInfiniteScroll;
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
          Learn how to build a custom hook for infinite scrolling that fetches
          more data as the user scrolls to the bottom of a list.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Social media feeds that load more posts.</li>
          <li>• E-commerce sites displaying more products.</li>
          <li>• Paginated lists that need smooth navigation.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement a custom hook called <code>useInfiniteScroll</code> to:
          <ul className="ml-6 list-disc">
            <li>• Detect when the user scrolls to the bottom of a list.</li>
            <li>• Fetch more data and append it to the list.</li>
            <li>
              • Use the <code>IntersectionObserver</code> API to optimize
              performance.
            </li>
          </ul>
        </p>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              IntersectionObserver
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              Custom Hooks
            </code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• MDN: IntersectionObserver API</span>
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
          Build an infinite scrolling feature using React&apos;s custom hooks
          and the <code>IntersectionObserver</code> API. Learn to detect when
          the user reaches the bottom of the list and load more items
          dynamically.
        </p>
      </div>

      {/* Step Breakdown */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Initialize the Hook</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useRef</code> to store a reference to the
          <code>IntersectionObserver</code> instance and the last element.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">2️⃣ Observe the Last Element</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the <code>observe</code> method to track when the last element is
          visible and call the <code>fetchMore</code> function.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">3️⃣ Fetch More Data</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Dynamically append new items to the list when the observer detects the
          last element is in view.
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
          <li>• Use debouncing to reduce API calls when fetching data.</li>
          <li>
            • Optimize the <code>IntersectionObserver</code> threshold for
            better performance.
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
    "/infinite-scroll-hook.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/infinite-scroll-hook.js"],
    activeFile: "/infinite-scroll-hook.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
