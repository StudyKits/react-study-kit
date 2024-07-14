import { ChallengeConfiguration } from "@/lib/types";

const challengeCode = `import React, { useState, useEffect } from 'react';
import './styles.css';

const CurrentDateAndTime = () => {
  // Update your code here to display the current date and time

  return (
    <div className="date-time-display">
      {/* Display dateTime here */}
    </div>
  );
};

export default CurrentDateAndTime;
`;

const stylesCode = `/* Add some basic styles for your HTML elements */
body {
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 0;
  background-color: #f0f0f0;
}

.date-time-display {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  font-size: 24px;
  color: #333;
}
`;

const testCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import CurrentDateAndTime from './App';

describe('CurrentDateAndTime Component', () => {
  test('displays current date and time', () => {
    render(<CurrentDateAndTime />);
    const initialDateTime = new Date().toLocaleString();

    expect(screen.getByText(initialDateTime)).toBeInTheDocument();
  });

  test('updates every second', async () => {
    render(<CurrentDateAndTime />);
    const initialDateTime = new Date().toLocaleString();

    expect(screen.getByText(initialDateTime)).toBeInTheDocument();
    await new Promise((r) => setTimeout(r, 1000));

    const updatedDateTime = new Date().toLocaleString();
    expect(screen.getByText(updatedDateTime)).toBeInTheDocument();
  });
});
`;

const CurrentDateAndTimeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.js": {
      code: challengeCode,
      readOnly: false,
    },
    "/styles.css": {
      code: stylesCode,
      readOnly: true,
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
      "@testing-library/user-event": "^13.2.1",
    },
  },
  options: {
    visibleFiles: ["/App.js"],
    activeFile: "/App.js",
  },
  template: "react",
};

export default CurrentDateAndTimeConfiguration;
