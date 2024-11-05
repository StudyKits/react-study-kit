import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import StickySidebar from './StickySidebar';
import './StickySidebar.css'; // Import the CSS file

const App = () => {
  return (
    <div className="page-container">
      <StickySidebar />
      <div className="main-content">
        <p>This is the main content area. Scroll to see the sticky sidebar effect.</p>
        {/* Add more content here to enable scrolling */}
        <p>Lorem ipsum dolor sit amet...</p>
        <p>Lorem ipsum dolor sit amet...</p>
        <p>Lorem ipsum dolor sit amet...</p>
        <p>Lorem ipsum dolor sit amet...</p>
        <p>Lorem ipsum dolor sit amet...</p>
      </div>
    </div>
  );
};

export default App;
`;

const challengeCode = `import React from 'react';

// Create the basic structure for the sticky sidebar
const StickySidebar: React.FC = () => {
  return (
    <div className="sidebar">
      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </div>
  );
};

export default StickySidebar;
`;

const cssCode = `/* Add basic styles for the page layout */
.page-container {
  display: flex;
  gap: 20px;
  padding: 20px;
}

/* Step 1: Style the sticky sidebar */
.sidebar {
  width: 200px;
  padding: 20px;
  background-color: #f8f8f8;
  position: sticky;
  top: 20px;
  height: 100vh;
  /* Add box shadow and other styles for the sidebar */
}

/* Step 2: Style the main content area */
.main-content {
  flex-grow: 1;
  padding: 20px;
  background-color: #fff;
  /* Add content overflow styles */
}
`;

const stickySidebarChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/StickySidebar.tsx": { code: challengeCode, readOnly: false },
    "/StickySidebar.css": { code: cssCode, readOnly: false },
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
    visibleFiles: ["/StickySidebar.tsx", "/StickySidebar.css"],
    activeFile: "/StickySidebar.tsx",
  },
  template: "react-ts",
};

export default stickySidebarChallengeConfiguration;
