import { ChallengeConfiguration } from "@/lib/types";

const appStarterCode = `import React from 'react';
import './styles.css';

export default function App() {
  return (
    <div className="container">
      <div className="content-box">
        This is the content box.
      </div>
    </div>
  );
};
`;

const stylesStarterCode = `/* Update the styles according to the box model challenge */
.container {
  width: 300px;
  height: 200px;
  background-color: lightgray;
}

.content-box {
  /* Add padding, border, and margin here */
  width: 200px; /* content width */
  height: 100px; /* content height */
  padding: 0px; /* padding around the content */
  border: 0px solid #333; /* border around the padding */
  margin: 0px; /* margin around the border */
}`;

const testCode = `import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import BoxModel from './App';

test('renders content box with correct styles', () => {
  const { getByText } = render(<BoxModel />);
  const contentBox = getByText(/This is the content box/i);

  // Check the styles
  expect(contentBox).toHaveStyle({
    width: '200px',
    height: '100px',
    padding: '20px',
    border: '5px solid #333',
    margin: '10px',
  });
});`;

const boxModelConfiguration: ChallengeConfiguration = {
  files: {
    "/App.js": {
      code: appStarterCode,
      readOnly: false,
    },
    "/styles.css": {
      code: stylesStarterCode,
      readOnly: false,
    },
    "/App.test.js": {
      code: testCode,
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
    },
  },
  options: {
    visibleFiles: ["/App.js", "/styles.css"],
    activeFile: ".App.js",
    // externalResources: ["https://cdn.tailwindcss.com"]
  },
  template: "react",
};

export default boxModelConfiguration;
