import { ChallengeConfiguration } from "@/lib/types";

const appStarterCode = `import React from "react";
import "./styles.css";
import "./tailwind-config.js";

export default function App() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="cards-container">
        <div className="card">Card 1</div>
        <div className="card">Card 2</div>
        <div className="card">Card 3</div>
        <div className="card">Card 4</div>
      </div>
    </div>
  );
}
`;

const stylesStarterCode = `/* Add your CSS styles for the cards container and individual cards here */
.cards-container {
  gap: 16px;
}

.card {
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  width: 200px;
  padding: 16px;
  margin: 8px;
  transition: transform 0.2s;
}

.card:hover {
  transform: scale(1.05);
}

@media (max-width: 768px) {
  .card {
  }
}

@media (max-width: 480px) {
  .card {
  }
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

test("card layout wraps", () => {
  render(<App />);
  const cardsContainerStyle = getStyle(".cards-container");
  expect(cardsContainerStyle.display).toBe("flex");
  expect(cardsContainerStyle["flex-wrap"]).toBe("wrap");
});
`;

const tailwindCode = `tailwind.config = {
  important: true,
};`;

const responsiveCardLayoutConfiguration: ChallengeConfiguration = {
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

export default responsiveCardLayoutConfiguration;
