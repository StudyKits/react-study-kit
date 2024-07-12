import { ChallengeConfiguration } from "@/lib/types";

const appStarterCode = `import React from "react";
import "./styles.css";
import "./tailwind-config.js";

export default function App() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <button className="styled-button">Hover me</button>
    </div>
  );
}
`;

const stylesStarterCode = `/* Add your CSS styles for the button here */
.styled-button {
  background-color: #4CAF50;
  border: none;
  color: white;
  padding: 15px 32px;
  text-align: center;
  text-decoration: none;
  display: inline-block;
  font-size: 16px;
  margin: 4px 2px;
  cursor: pointer;
  transition: background-color 0.3s ease, color 0.3s ease, box-shadow 0.3s ease;
}
`;

const testCode = `import React from "react";
import { render } from "@testing-library/react";
import App from "./App";

const getHoverStyle = (selector) => {
  const stylesheets = Array.from(document.styleSheets);
  for (const sheet of stylesheets) {
    const rules = sheet.cssRules || sheet.rules;
    for (const rule of rules) {
      if (rule.selectorText === \`\${selector}:hover\`) {
        return rule.style;
      }
    }
  }

  return null;
}

test("button has hover styles defined", () => {
  const { getByText } = render(<App />);
  const button = getByText(/Hover me/i);

  const {
    "background-color": hoverBackgroundColor,
    "box-shadow": hoverBoxShadow,
    color: hoverTextColor
  } = getHoverStyle(".styled-button");

  expect(hoverBackgroundColor).toBeDefined();
  expect(hoverTextColor).toBeDefined();
  expect(hoverBoxShadow).toBeDefined();
});
`;

const tailwindCode = `tailwind.config = {
  important: true,
};`;

const buttonHoverConfiguration: ChallengeConfiguration = {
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

export default buttonHoverConfiguration;
