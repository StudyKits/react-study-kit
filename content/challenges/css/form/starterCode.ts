import { ChallengeConfiguration } from "@/lib/types";

const appStarterCode = `import React from "react";
import "./styles.css";
import "./tailwind-config.js";

export default function App() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <form className="form-container">
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input type="text" id="name" name="name" />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input type="password" id="password" name="password" />
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
`;

const stylesStarterCode = `/* Add your CSS styles for the form here */
.form-container {
  margin: 0 auto;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background-color: #f9f9f9;
}

.form-group {
  margin-bottom: 15px;
}

label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
}

input[type="text"],
input[type="email"],
input[type="password"] {
  width: 100%;
}

button[type="submit"] {
  width: 100%;
  cursor: pointer;
  transition: background-color 0.3s ease;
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

test("renders form elements correctly", () => {
  const { getByLabelText, getByText } = render(<App />);
  expect(getByLabelText(/name/i)).toBeInTheDocument();
  expect(getByLabelText(/email/i)).toBeInTheDocument();
  expect(getByLabelText(/password/i)).toBeInTheDocument();
  expect(getByText(/submit/i)).toBeInTheDocument();
});

test("form container has a maximum width and is centered", () => {
  const { container } = render(<App />);
  const formContainer = container.querySelector('.form-container');
  expect(formContainer).toHaveStyle('max-width: 400px');
  expect(formContainer).toHaveStyle('margin: 0 auto');
});

test("input fields have padding, border-radius, and border", () => {
  const { getByLabelText } = render(<App />);
  const input = getByLabelText(/name/i);
  expect(input).toHaveStyle('padding: 10px');
  expect(input).toHaveStyle('border-radius: 4px');
  expect(input).toHaveStyle('border: 1px solid #ccc');
});

test("submit button has background color, padding, border-radius, and hover effects", () => {
  const { getByText } = render(<App />);
  const button = getByText(/submit/i);
  expect(button).toHaveStyle('background-color: #4CAF50');
  expect(button).toHaveStyle('padding: 10px');
  expect(button).toHaveStyle('border-radius: 4px');

  const buttonHoverStyle = getStyle('button[type="submit"]:hover');
  expect(buttonHoverStyle["background-color"]).toBeDefined();
});
`;
const tailwindCode = `tailwind.config = {
  important: true,
};`;

const formStyleConfiguration: ChallengeConfiguration = {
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

export default formStyleConfiguration;
