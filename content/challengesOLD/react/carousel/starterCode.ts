import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import Carousel from './Carousel';
import './tailwind-config.ts';

const App = () => {
  const items = ['Item 1', 'Item 2', 'Item 3', 'Item 4'];

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <Carousel items={items} />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React, { useState } from 'react';

type CarouselProps = {
  items: string[];
};

const Carousel: React.FC<CarouselProps> = ({ items }) => {
  // Step 1: Track the current item index using useState

  return (
    <div className="flex items-center justify-center space-x-4">
      {/* Step 2: Add Previous and Next buttons for navigation */}
      {/* Step 3: Display the current item */}
    </div>
  );
};

export default Carousel;
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = { content: [], theme: { extend: {}, }, plugins: [], } satisfies Config

export default config;
`;

const carouselChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/Carousel.tsx": { code: challengeCode, readOnly: false },
    "/tailwind-config.ts": { code: tailwindCode, readOnly: true },
  },
  customSetup: {
    dependencies: {
      react: "^18.2.0",
      "react-dom": "^18.2.0",
      "react-scripts": "latest",
      tailwindcss: "^3.3.0",
      typescript: "latest",
    },
  },
  options: {
    visibleFiles: ["/Carousel.tsx"],
    activeFile: "/Carousel.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default carouselChallengeConfiguration;
