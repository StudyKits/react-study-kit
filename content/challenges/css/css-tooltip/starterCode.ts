import { ChallengeConfiguration } from "@/lib/types";

const appStarterCode = `import React from "react";
import "./styles.css";
import "./tailwind-config.js";

export default function App() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="tooltip-container">
        Hover over me
        <span className="tooltip-text" data-testid="tooltip-container">
          This is the tooltip text
        </span>
      </div>
    </div>
  );
}
`;

const stylesStarterCode = `/* Add your CSS styles for the tooltip here */
.tooltip-container {
  position: relative;
  display: inline-block;
  cursor: pointer;
}

.tooltip-text {
  width: 120px;
  background-color: #555;
  color: #fff;
  text-align: center;
  border-radius: 6px;
  padding: 5px 0;
  position: absolute;
  z-index: 1;
  bottom: 125%;
  left: 50%;
  margin-left: -60px;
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

test("tooltip does not appear", () => {
  const { getByTestId } = render(<App />);
  const tooltipContainer = getByTestId("tooltip-container");
  expect(tooltipContainer).not.toBeVisible();
});

test("tooltip appears on hover", () => {
  render(<App />);
  const tooltipTextHoverStyles = getStyle(".tooltip-container:hover .tooltip-text");
  expect(tooltipTextHoverStyles.opacity).toBe("1");
});

test("tooltip has transition", () => {
  render(<App />);
  const tooltipTextHoverStyles = getStyle(".tooltip-text");
  expect(tooltipTextHoverStyles.transition).toBeDefined();
  expect(tooltipTextHoverStyles.opacity).toBe("0");
});
`;

const tailwindCode = `tailwind.config = {
  important: true,
};`;

const tooltipConfiguration: ChallengeConfiguration = {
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

export default tooltipConfiguration;
