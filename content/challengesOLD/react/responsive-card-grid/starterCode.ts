import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import CardGrid from './CardGrid';
import './tailwind-config.ts';

const App = () => {
  const products = [
    { name: 'Laptop Pro', description: 'A high-end laptop for professionals.', price: '$1,999' },
    { name: 'Smartphone X', description: 'A sleek smartphone with great features.', price: '$899' },
    { name: 'Wireless Earbuds', description: 'Compact and powerful wireless earbuds.', price: '$199' },
    { name: 'Smartwatch 3', description: 'A smartwatch with fitness tracking.', price: '$299' },
  ];

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <CardGrid products={products} />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React from 'react';

type Product = {
  name: string;
  description: string;
  price: string;
};

type CardGridProps = {
  products: Product[];
};

const CardGrid: React.FC<CardGridProps> = ({ products }) => {
  // Step 1: Render the grid layout for the products

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {/* Step 2: Map through the product data and render each card */}
    </div>
  );
};

export default CardGrid;
`;

const testCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import CardGrid from './CardGrid';

describe('CardGrid Component', () => {
  const products = [
    { name: 'Laptop Pro', description: 'A high-end laptop for professionals.', price: '$1,999' },
    { name: 'Smartphone X', description: 'A sleek smartphone with great features.', price: '$899' },
  ];

  test('renders product titles, descriptions, and prices', () => {
    render(<CardGrid products={products} />);

    expect(screen.getByText('Laptop Pro')).toBeInTheDocument();
    expect(screen.getByText('A high-end laptop for professionals.')).toBeInTheDocument();
    expect(screen.getByText('$1,999')).toBeInTheDocument();

    expect(screen.getByText('Smartphone X')).toBeInTheDocument();
    expect(screen.getByText('A sleek smartphone with great features.')).toBeInTheDocument();
    expect(screen.getByText('$899')).toBeInTheDocument();
  });
});
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = { content: [], theme: { extend: {}, }, plugins: [], } satisfies Config

export default config;
`;

const cardGridChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true }, // App.tsx is read-only
    "/CardGrid.tsx": { code: challengeCode, readOnly: false },
    "/CardGrid.test.tsx": { code: testCode, readOnly: true },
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
    visibleFiles: ["/CardGrid.tsx"], // User will only interact with CardGrid.tsx
    activeFile: "/CardGrid.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default cardGridChallengeConfiguration;
