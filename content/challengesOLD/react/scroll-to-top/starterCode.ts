import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import ScrollToTopButton from './ScrollToTopButton';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <p className="text-4xl">Scroll down to see the button</p>
      <div className="h-[2000px]"></div>
      <ScrollToTopButton />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React, { useState, useEffect } from 'react';

const ScrollToTopButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Step 1: Track scroll position with useEffect
  useEffect(() => {
    const toggleVisibility = () => {
      // Step 2: Show or hide the button based on scroll position
    };

    window.addEventListener('scroll', toggleVisibility);

    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  const scrollToTop = () => {
    // Step 3: Implement smooth scroll to top
  };

  return (
    <div className="fixed bottom-4 right-4">
      {/* Step 4: Conditionally render the button */}
    </div>
  );
};

export default ScrollToTopButton;
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = { content: [], theme: { extend: {}, }, plugins: [], } satisfies Config

export default config;
`;

const scrollToTopChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/ScrollToTopButton.tsx": { code: challengeCode, readOnly: false },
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
    visibleFiles: ["/ScrollToTopButton.tsx"],
    activeFile: "/ScrollToTopButton.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default scrollToTopChallengeConfiguration;
