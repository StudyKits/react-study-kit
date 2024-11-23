import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import GridGallery from './GridGallery';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-teal-200">
      <GridGallery />
    </div>
  );
};

export default App;
`;

const starterCode = `import React from 'react';

// Grid Gallery Component
const GridGallery = () => {
  // Sample image data
  const images = [
    // TODO: Add image URLs or placeholders here
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-4 text-center">Grid Gallery</h1>
      <div className="grid grid-cols-2 gap-4">
        {/* TODO: Render images inside the grid */}
      </div>
    </div>
  );
};

export default GridGallery;
`;

const solutionCode = `import React from 'react';

// Grid Gallery Component
const GridGallery = () => {
  // Sample image data
  const images = [
    'https://via.placeholder.com/150',
    'https://via.placeholder.com/150',
    'https://via.placeholder.com/150',
    'https://via.placeholder.com/150',
    'https://via.placeholder.com/150',
    'https://via.placeholder.com/150',
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-4 text-center">Grid Gallery</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((src, index) => (
          <div key={index} className="overflow-hidden rounded-lg shadow-md">
            <img
              src={src}
              alt={\`Gallery item \${index + 1}\`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default GridGallery;
`;

const testCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import "@testing-library/jest-dom";
import GridGallery from './GridGallery';

describe('GridGallery Component', () => {
  test('renders the grid gallery title', () => {
    render(<GridGallery />);
    expect(screen.getByText('Grid Gallery')).toBeInTheDocument();
  });

  test('renders images in the grid', () => {
    render(<GridGallery />);
    const images = screen.getAllByRole('img');
    expect(images).toHaveLength(6);
    images.forEach((img, index) => {
      expect(img).toHaveAttribute('src', 'https://via.placeholder.com/150');
      expect(img).toHaveAttribute('alt', \`Gallery item \${index + 1}\`);
    });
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
        Your mission: Create a responsive grid gallery that displays a set of
        images beautifully. Let&apos;s bring some design magic to life!
      </p>
      <p>Here&apos;s what you need to do:</p>
      <ul className="ml-6 list-disc">
        <li>📄 Create a grid layout to display images.</li>
        <li>
          📚 Use sample image URLs to populate the gallery (e.g., placeholders).
        </li>
        <li>
          🎨 Make the layout responsive, adjusting the number of columns for
          smaller and larger screens.
        </li>
      </ul>
      <details className="mt-4">
        <summary className="cursor-pointer">💡 Need a Hint?</summary>
        <ul className="ml-4 mt-2 list-inside list-disc">
          <li>
            Use <code className="rounded bg-gray-100 px-1">grid</code> and{" "}
            <code className="rounded bg-gray-100 px-1">grid-cols-*</code>{" "}
            classes from Tailwind CSS to define your grid.
          </li>
          <li>
            Use <code className="rounded bg-gray-100 px-1">gap-*</code> to add
            spacing between the grid items.
          </li>
          <li>
            Responsive columns can be achieved using{" "}
            <code className="rounded bg-gray-100 px-1">md:grid-cols-*</code>.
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
    "/GridGallery.tsx": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/GridGallery.tsx"],
    activeFile: "/GridGallery.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};
