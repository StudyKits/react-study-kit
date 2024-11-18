import { ChallengeConfiguration } from "@/lib/types";

const appStarterCode = `import React from 'react';
import './styles.css';

export default function App() {
  return (
    <div className="container">
      <div className="grid-item">Item 1</div>
      <div className="grid-item">Item 2</div>
      <div className="grid-item">Item 3</div>
      <div className="grid-item">Item 4</div>
      <div className="grid-item">Item 5</div>
      <div className="grid-item">Item 6</div>
    </div>
  );
};
`;

const stylesStarterCode = `/* Update the styles according to the grid layout challenge */
.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-gap: 0px;
  padding: 0px;
  background-color: red;
}

.grid-item {
  background-color: lightblue;
  border: 2px solid #333;
  padding: 20px;
  text-align: start;
}
`;

const testCode = `import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import App from './App';

test('renders grid items with correct styles', () => {
  const { getByText } = render(<App />);
  const gridItem = getByText(/Item 1/i);

  // Check the styles
  expect(gridItem).toHaveStyle({
    backgroundColor: 'lightblue',
    border: '2px solid #333',
    padding: '20px',
    textAlign: 'center',
  });
});
`;

const gridLayoutConfiguration: ChallengeConfiguration = {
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
    activeFile: "/App.js",
  },
  template: "react",
};

export default gridLayoutConfiguration;
