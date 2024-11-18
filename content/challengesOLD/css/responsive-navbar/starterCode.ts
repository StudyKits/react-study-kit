import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import ResponsiveNavbar from './ResponsiveNavbar';
import './ResponsiveNavbar.css'; // Import the CSS file

const App = () => {
  return (
    <div>
      <ResponsiveNavbar />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React from 'react';

// Create the skeleton for the responsive navbar
const ResponsiveNavbar: React.FC = () => {
  return (
    <nav>
      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </nav>
  );
};

export default ResponsiveNavbar;
`;

const cssCode = `/* Add styles for the navbar container */
nav {
  display: flex;
  justify-content: space-around;
  padding: 10px;
}

/* Step 1: Style the navbar links */
ul {
  display: flex;
  list-style-type: none;
  padding: 0;
}

li {
  margin: 0 15px;
}

a {
  text-decoration: none;
  color: black;
  font-weight: bold;
  /* Add hover effects for the links */
}

/* Step 2: Add media queries for responsiveness */
@media (max-width: 768px) {
  nav {
    /* Adjust the navbar for smaller screens */
  }
  ul {
    /* Switch from horizontal to vertical layout */
  }
  li {
    /* Adjust margin and padding for vertical layout */
  }
}
`;

const responsiveNavbarChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/ResponsiveNavbar.tsx": { code: challengeCode, readOnly: false },
    "/ResponsiveNavbar.css": { code: cssCode, readOnly: false },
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
    visibleFiles: ["/ResponsiveNavbar.tsx", "/ResponsiveNavbar.css"],
    activeFile: "/ResponsiveNavbar.tsx",
  },
  template: "react-ts",
};

export default responsiveNavbarChallengeConfiguration;
