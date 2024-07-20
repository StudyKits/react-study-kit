import { ChallengeConfiguration } from "@/lib/types";

const challengeCode = `import React, { useState, useEffect } from 'react';
import './styles.css';

const LocalStorageInput = () => {
  const [input, setInput] = useState("");

  // Use the useEffect hook to load the input value from local storage when the component mounts
  useEffect(() => {
    // Your code here
  }, []);

  // Update the input value and save it to local storage
  const handleChange = (e) => {
    // Your code here
  };

  return (
    <div className="local-storage-input-container">
      <input
        type="text"
        value={input}
        onChange={handleChange}
        placeholder="Type something..."
        data-testid="user-input"
      />
    </div>
  );
};

export default LocalStorageInput;
`;

const stylesCode = `/* Add some basic styles for your HTML elements */
body {
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 0;
  background-color: #f0f0f0;
}

.local-storage-input-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}

input {
  padding: 10px;
  font-size: 16px;
  border: 1px solid #ccc;
  border-radius: 5px;
}
`;

const testCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import LocalStorageInput from './App';

describe('LocalStorageInput Component', () => {
  test('saves and loads input from local storage', () => {
    // Clear localStorage before each test
    localStorage.clear();
    
    render(<LocalStorageInput />);
    
    const input = screen.getAllByTestId('user-input')[0];
    
    fireEvent.change(input, { target: { value: 'Test Input' } });
    
    expect(localStorage.getItem('userInput')).toBe('Test Input');
  });
});
`;

const localStorageInputConfiguration: ChallengeConfiguration = {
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

export default localStorageInputConfiguration;
