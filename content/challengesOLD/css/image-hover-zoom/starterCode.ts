import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import ImageHoverZoom from './ImageHoverZoom';
import './ImageHoverZoom.css'; // Import the CSS file

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <ImageHoverZoom />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React from 'react';

// Step 1: Create a container div for the image
const ImageHoverZoom: React.FC = () => {
  return (
    <div className="image-container">
      {/* Step 2: Add an image inside the container */}
      <img src="https://via.placeholder.com/300" alt="Placeholder" />
    </div>
  );
};

export default ImageHoverZoom;
`;

const cssCode = `/* Step 1: Add styles for the image container */
.image-container {
  overflow: hidden;
  width: 300px;
  height: 300px;
}

/* Step 2: Add styles for the image and implement hover effect */
.image-container img {
  width: 100%;
  height: 100%;
  transition: transform 0.3s ease-in-out;
  /* Step 3: On hover, scale the image */
}
`;

const imageHoverZoomChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/ImageHoverZoom.tsx": { code: challengeCode, readOnly: false },
    "/ImageHoverZoom.css": { code: cssCode, readOnly: false },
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
    visibleFiles: ["/ImageHoverZoom.tsx", "/ImageHoverZoom.css"],
    activeFile: "/ImageHoverZoom.tsx",
  },
  template: "react-ts",
};

export default imageHoverZoomChallengeConfiguration;
