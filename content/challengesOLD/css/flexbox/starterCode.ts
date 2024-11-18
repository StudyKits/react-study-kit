import { ChallengeConfiguration } from "@/lib/types";

const appStarterCode = `import React from 'react';
import './styles.css';

export default function App() {
  return (
    <div className="container">
      <div className="box">Box 1</div>
      <div className="box">Box 2</div>
      <div className="box">Box 3</div>
    </div>
  );
};
`;

const stylesStarterCode = `/* Update the styles according to the flexbox challenge */
.container {
  display: flex;
  /* Add your flexbox properties here */
  justify-content: flex-start; /* Align items horizontally (center, space-between, space-around, etc.) */
  align-items: stretch; /* Align items vertically (center, flex-start, flex-end, etc.) */
}

.box {
  /* Set your box styles here */
  width: 100px;
  height: 100px;
  background-color: lightblue;
  margin: 10px;
}
`;

const testCode = `import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import App from './App';

test('renders boxes with correct flexbox styles', () => {
  const { container } = render(<App />);
  const boxes = container.querySelectorAll('.box');

  // Check the flexbox styles
  expect(container.firstChild).toHaveStyle({
    display: 'flex',
    justifyContent: 'center', // adjust this according to your challenge
    alignItems: 'center', // adjust this according to your challenge
  });

  boxes.forEach(box => {
    expect(box).toHaveStyle({
      width: '100px',
      height: '100px',
      backgroundColor: 'lightblue',
      margin: '10px',
    });
  });
});
`;

const flexboxConfiguration: ChallengeConfiguration = {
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

export default flexboxConfiguration;
