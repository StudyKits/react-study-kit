import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import CardHoverShadow from './CardHoverShadow';
import './CardHoverShadow.css'; // Import the CSS file

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <CardHoverShadow />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React from 'react';

// Step 1: Create a container div for the card
const CardHoverShadow: React.FC = () => {
  return (
    <div className="card">
      <h3>Card Title</h3>
      <p>This is a simple card with a hover shadow effect.</p>
    </div>
  );
};

export default CardHoverShadow;
`;

const cssCode = `/* Step 1: Add basic styles for the card */
.card {
  width: 300px;
  padding: 20px;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: box-shadow 0.3s ease-in-out;
  /* Step 2: Add hover effect to increase the shadow */
}
`;

const cardHoverShadowChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/CardHoverShadow.tsx": { code: challengeCode, readOnly: false },
    "/CardHoverShadow.css": { code: cssCode, readOnly: false },
  },
  customSetup: {
    dependencies: {
      react: "^18.2.0",
      "react-dom": "^18.2.0",
      "react-scripts": "latest",
      tailwindcss: "^3.3.0", // Tailwind can be included but not used in this challenge
      typescript: "latest",
    },
  },
  options: {
    visibleFiles: ["/CardHoverShadow.tsx", "/CardHoverShadow.css"],
    activeFile: "/CardHoverShadow.tsx",
  },
  template: "react-ts",
};

export default cardHoverShadowChallengeConfiguration;
