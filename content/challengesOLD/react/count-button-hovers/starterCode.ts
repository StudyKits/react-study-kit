import { ChallengeConfiguration } from "@/lib/types";

const challengeCode = `import React, { useState } from 'react';
import './styles.css';

const App = () => {
  const [hoverCount, setHoverCount] = useState(0);

  const handleMouseEnter = () => {
    // Update your code here
  };

  return (
    <div className="app">
      <button onMouseEnter={handleMouseEnter}>Hover over me</button>
      <p>Hover count: {hoverCount}</p>
    </div>
  );
};

export default App;
`;

const testCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

describe('Hover Count Component', () => {
  test('increments hover count on hover', () => {
    render(<App />);
    
    const button = screen.getByText('Hover over me');
    fireEvent.mouseEnter(button);
    
    expect(screen.getByText('Hover count: 1')).toBeInTheDocument();
    
    fireEvent.mouseEnter(button);
    
    expect(screen.getByText('Hover count: 2')).toBeInTheDocument();
  });
});
`;

const stylesCode = `body {
  font-family: Arial, sans-serif;
}

.app {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  text-align: center;
}

button {
  padding: 10px 20px;
  margin: 20px 0;
  font-size: 16px;
  cursor: pointer;
}
`;

const hoverCountChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.js": {
      code: challengeCode,
      readOnly: false,
    },
    "/App.test.js": {
      code: testCode,
      readOnly: true,
    },
    "/styles.css": {
      code: stylesCode,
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

export default hoverCountChallengeConfiguration;
