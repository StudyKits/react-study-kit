// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import useStarWarsCharacters from './useStarWarsCharacters';

const App = () => {
  const { characters, nextPage, prevPage, loading, error } = useStarWarsCharacters();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-yellow-300">
      <h1 className="text-4xl font-bold mb-6">Star Wars Characters</h1>
      {loading && <p className="text-yellow-500">Loading characters from a galaxy far, far away...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {characters.map((character, index) => (
          <li key={index} className="p-4 bg-gray-700 rounded shadow">
            <h2 className="text-xl font-semibold">{character.name}</h2>
            <p>Birth Year: {character.birth_year}</p>
            <p>Gender: {character.gender}</p>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex space-x-4">
        <button onClick={prevPage} className="px-4 py-2 bg-gray-600 hover:bg-gray-500 rounded">
          Previous Page
        </button>
        <button onClick={nextPage} className="px-4 py-2 bg-gray-600 hover:bg-gray-500 rounded">
          Next Page
        </button>
      </div>
    </div>
  );
};

export default App;
`;

const appTestCode = `import { renderHook, act } from '@testing-library/react-hooks';
import useStarWarsCharacters from './useStarWarsCharacters';

describe('useStarWarsCharacters Custom Hook', () => {
  test('fetches characters and navigates pages', async () => {
    const { result, waitForNextUpdate } = renderHook(() => useStarWarsCharacters());

    expect(result.current.loading).toBe(true);

    await waitForNextUpdate();

    expect(result.current.loading).toBe(false);
    expect(result.current.characters.length).toBeGreaterThan(0);

    act(() => {
      result.current.nextPage();
    });

    await waitForNextUpdate();

    expect(result.current.loading).toBe(false);
  });
});
`;

const solutionCode = `import { useState, useEffect } from 'react';

const useStarWarsCharacters = () => {
  const [characters, setCharacters] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCharacters = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(\`https://swapi.dev/api/people/?page=\${page}\`);
        if (!response.ok) {
          throw new Error('Failed to fetch characters');
        }
        const data = await response.json();
        setCharacters(data.results);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, [page]);

  const nextPage = () => setPage((prev) => prev + 1);
  const prevPage = () => setPage((prev) => (prev > 1 ? prev - 1 : 1));

  return { characters, nextPage, prevPage, loading, error };
};

export default useStarWarsCharacters;
`;

const starterCode = `import { useState, useEffect } from 'react';

const useStarWarsCharacters = () => {
  const [characters, setCharacters] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // TODO: Implement the logic to fetch Star Wars characters from the API
  }, [page]);

  const nextPage = () => {
    // TODO: Implement the logic for navigating to the next page
  };

  const prevPage = () => {
    // TODO: Implement the logic for navigating to the previous page
  };

  return { characters, nextPage, prevPage, loading, error };
};

export default useStarWarsCharacters;
`;

const tailwindCode = `module.exports = {
  content: [],
  theme: {
    extend: {
      colors: {
        yellow: {
          300: '#FFEA70',
          500: '#FFD700',
        },
        gray: {
          700: '#2E2E2E',
          900: '#1A1A1A',
        },
      },
    },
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
      <h3 className="mb-2 font-medium">📝 Description</h3>
      <p className="text-muted-foreground">
        Create a custom hook, <code>useStarWarsCharacters</code>, that fetches
        paginated data from the Star Wars API.
      </p>

      <h3 className="mb-2 font-medium">🌌 Real World Applications</h3>
      <ul className="ml-6 space-y-2 text-muted-foreground">
        <li>• Handling paginated data in APIs.</li>
        <li>• Managing state for API calls and navigation.</li>
        <li>• Reusing logic for similar API-based hooks.</li>
      </ul>

      <h3 className="mb-2 font-medium">🎯 Your Task</h3>
      <p className="ml-6 text-sm text-muted-foreground">
        Implement <code>useStarWarsCharacters</code> to fetch Star Wars
        characters with pagination controls.
      </p>

      <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
      <div className="ml-6 grid grid-cols-2 gap-2">
        <div className="flex items-center gap-2">
          <span className="text-emerald-600">•</span>
          <code className="rounded bg-muted px-1 py-0.5 text-sm">useState</code>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-emerald-600">•</span>
          <code className="rounded bg-muted px-1 py-0.5 text-sm">
            useEffect
          </code>
        </div>
      </div>
    </div>
  );
};

export const Solutions = () => {
  return (
    <div className="space-y-8">
      <h3 className="mb-2 font-medium">🎯 Solution Walkthrough</h3>
      <p className="text-muted-foreground">
        Learn to build a custom hook to handle API data fetching and pagination.
      </p>

      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Set Up State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useState</code> to manage <code>characters</code>,{" "}
          <code>page</code>, <code>loading</code>, and <code>error</code>.
        </p>

        <h4 className="font-medium">2️⃣ Use useEffect for API Calls</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Fetch data using <code>fetch</code> inside a <code>useEffect</code>.
          Depend on the <code>page</code> state to trigger re-fetching.
        </p>

        <h4 className="font-medium">3️⃣ Add Pagination Controls</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Implement <code>nextPage</code> and <code>prevPage</code> functions to
          update the <code>page</code> state.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">🎨 Complete Solution</h4>
        <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-lg border p-4">
          <code className="text-sm">{solutionCode}</code>
        </pre>
      </div>

      <h4 className="font-medium">🌟 Pro Tips</h4>
      <ul className="ml-4 list-disc text-muted-foreground">
        <li>• Handle edge cases for empty results or invalid pages.</li>
        <li>
          • Use <code>try-catch</code> blocks to manage errors gracefully.
        </li>
        <li>
          • Memoize pagination functions if needed to avoid unnecessary
          re-renders.
        </li>
      </ul>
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
    "/useStarWarsCharacters.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/useStarWarsCharacters.js"],
    activeFile: "/useStarWarsCharacters.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
