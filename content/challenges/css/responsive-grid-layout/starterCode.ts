import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import ResponsiveGrid from './ResponsiveGrid';
import './ResponsiveGrid.css'; // Import the CSS file

const App = () => {
  return (
    <div>
      <ResponsiveGrid />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React from 'react';

// Create the basic structure for the grid layout
const ResponsiveGrid: React.FC = () => {
  return (
    <div className="grid-container">
      {/* Step 1: Add multiple cards here for the grid layout */}
      <div className="card">Card 1</div>
      <div className="card">Card 2</div>
      <div className="card">Card 3</div>
      <div className="card">Card 4</div>
      <div className="card">Card 5</div>
      <div className="card">Card 6</div>
    </div>
  );
};

export default ResponsiveGrid;
`;

const cssCode = `/* Add basic grid layout styles */
.grid-container {
  display: grid;
  gap: 20px;
  padding: 20px;
  grid-template-columns: repeat(3, 1fr);
}

/* Step 1: Style the individual cards */
.card {
  padding: 20px;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  /* Add hover effect for cards */
}

/* Step 2: Add media queries to adjust the grid layout */
@media (max-width: 768px) {
  .grid-container {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .grid-container {
    grid-template-columns: 1fr;
  }
}
`;

const responsiveGridLayoutChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/ResponsiveGrid.tsx": { code: challengeCode, readOnly: false },
    "/ResponsiveGrid.css": { code: cssCode, readOnly: false },
  },
  customSetup: {
    dependencies: {
      react: "^18.2.0",
      "react-dom": "^18.2.0",
      "react-scripts": "latest",
      tailwindcss: "^3.3.0", // Tailwind is included but not used in this challenge
      typescript: "latest",
    },
  },
  options: {
    visibleFiles: ["/ResponsiveGrid.tsx", "/ResponsiveGrid.css"],
    activeFile: "/ResponsiveGrid.tsx",
  },
  template: "react-ts",
};

export default responsiveGridLayoutChallengeConfiguration;
