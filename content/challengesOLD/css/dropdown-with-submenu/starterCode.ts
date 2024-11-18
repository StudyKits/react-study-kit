import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import DropdownWithSubmenu from './DropdownWithSubmenu';
import './DropdownWithSubmenu.css'; // Import the CSS file

const App = () => {
  return (
    <div>
      <DropdownWithSubmenu />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React from 'react';

// Create the basic structure for the dropdown with submenu
const DropdownWithSubmenu: React.FC = () => {
  return (
    <nav>
      <ul className="dropdown-menu">
        <li>
          <a href="#">Home</a>
        </li>
        <li className="has-submenu">
          <a href="#">Services</a>
          <ul className="submenu">
            <li><a href="#">Web Development</a></li>
            <li><a href="#">Mobile Development</a></li>
            <li><a href="#">SEO</a></li>
          </ul>
        </li>
        <li>
          <a href="#">Contact</a>
        </li>
      </ul>
    </nav>
  );
};

export default DropdownWithSubmenu;
`;

const cssCode = `/* Add basic styles for the dropdown menu */
.dropdown-menu {
  list-style-type: none;
  padding: 0;
  display: flex;
  gap: 20px;
}

.dropdown-menu li {
  position: relative;
}

/* Step 1: Style the submenu */
.submenu {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  background-color: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 10px;
  list-style-type: none;
  margin: 0;
}

.submenu li {
  margin-bottom: 5px;
}

/* Step 2: Show the submenu on hover */
.has-submenu:hover .submenu {
  display: block;
}
`;

const dropdownWithSubmenuChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/DropdownWithSubmenu.tsx": { code: challengeCode, readOnly: false },
    "/DropdownWithSubmenu.css": { code: cssCode, readOnly: false },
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
    visibleFiles: ["/DropdownWithSubmenu.tsx", "/DropdownWithSubmenu.css"],
    activeFile: "/DropdownWithSubmenu.tsx",
  },
  template: "react-ts",
};

export default dropdownWithSubmenuChallengeConfiguration;
