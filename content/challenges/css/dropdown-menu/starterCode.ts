import { ChallengeConfiguration } from "@/lib/types";

const appStarterCode = `import React from "react";
import "./styles.css";
import "./tailwind-config.js";

export default function App() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="dropdown">
        <button className="dropbtn">Dropdown</button>
        <div className="dropdown-content">
          <a href="#">Link 1</a>
          <a href="#">Link 2</a>
          <a href="#">Link 3</a>
        </div>
      </div>
    </div>
  );
}
`;

const stylesStarterCode = `/* Add your CSS styles for the dropdown here */

/* Dropdown Button */
.dropdown {
  position: relative;
  display: inline-block;
}

/* Dropdown Content */
.dropdown-content {
  display: block;
  position: absolute;
  background-color: #f9f9f9;
  min-width: 160px;
  box-shadow: 0px 8px 16px 0px rgba(0,0,0,0.2);
  z-index: 1;
}

/* Dropdown Content Links */
.dropdown-content a {
  color: black;
  padding: 12px 16px;
  text-decoration: none;
  display: block;
}
`;

const testCode = `import React from "react";
import { render } from "@testing-library/react";
import '@testing-library/jest-dom/extend-expect';
import App from "./App";

const getStyle = (selector) => {
  const stylesheets = Array.from(document.styleSheets);
  for (const sheet of stylesheets) {
    const rules = sheet.cssRules || sheet.rules;
    for (const rule of rules) {
      if (rule.selectorText === \`\${selector}\`) {
        return rule.style;
      }
    }
  }

  return null;
};

test("dropdown menu is hidden by default", () => {
  const { container } = render(<App />);
  const dropdownContent = container.querySelector(".dropdown-content");
  expect(dropdownContent).not.toBeVisible();
});

test("dropdown menu has hover styles defined", async () => {
  const dropdownHoverStyle = getStyle(".dropdown:hover .dropdown-content");
  expect(dropdownHoverStyle.display).toBeDefined();
  expect(dropdownHoverStyle.display).not.toBe("none");
});
`;

const tailwindCode = `tailwind.config = {
  important: true,
};`;

const dropdownConfiguration: ChallengeConfiguration = {
  files: {
    "/App.js": {
      code: appStarterCode,
      readOnly: true,
    },
    "/styles.css": {
      code: stylesStarterCode,
      readOnly: false,
    },
    "/App.test.js": {
      code: testCode,
      readOnly: true,
    },
    "/tailwind-config.js": {
      code: tailwindCode,
      readOnly: true,
    },
  },
  customSetup: {
    dependencies: {
      react: "latest",
      "react-dom": "latest",
      "react-scripts": "latest",
      "@testing-library/react": "^12.1.2",
      "@testing-library/jest-dom": "^5.14.1",
      jest: "^27.0.0",
      tailwindcss: "^3.3.0",
    },
  },
  options: {
    visibleFiles: ["/styles.css"],
    activeFile: "/styles.css",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};

export default dropdownConfiguration;
