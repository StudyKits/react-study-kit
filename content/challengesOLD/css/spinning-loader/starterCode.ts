import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import SpinningLoader from './SpinningLoader';
import './SpinningLoader.css'; // Import the CSS file

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <SpinningLoader />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React from 'react';

// Step 1: Create a div that will act as the loader
const SpinningLoader: React.FC = () => {
  return (
    <div className="spinner">
      {/* Step 2: Style this div in the CSS file to create a spinning loader */}
    </div>
  );
};

export default SpinningLoader;
`;

const cssCode = `/* Step 1: Add styles for the spinner */
.spinner {
  width: 64px;
  height: 64px;
  border: 8px solid #3498db; /* Blue border */
  border-top: 8px solid transparent; /* Transparent border for spinning effect */
  border-radius: 50%;
  /* Step 2: Add animation to make the spinner rotate */
}
`;

const spinningLoaderChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/SpinningLoader.tsx": { code: challengeCode, readOnly: false },
    "/SpinningLoader.css": { code: cssCode, readOnly: false },
  },
  customSetup: {
    dependencies: {
      react: "^18.2.0",
      "react-dom": "^18.2.0",
      "react-scripts": "latest",
      tailwindcss: "^3.3.0", // Tailwind is included but not used for the spinner
      typescript: "latest",
    },
  },
  options: {
    visibleFiles: ["/SpinningLoader.tsx", "/SpinningLoader.css"],
    activeFile: "/SpinningLoader.tsx",
  },
  template: "react-ts",
};

export default spinningLoaderChallengeConfiguration;
