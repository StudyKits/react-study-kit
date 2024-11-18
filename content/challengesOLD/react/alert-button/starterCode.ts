import { ChallengeConfiguration } from "@/lib/types";

const challengeCode = `import React, { useState } from 'react';
import './styles.css';

const AlertButton = () => {
  // Update your code here


  const closeModal = () => {
  // Update your code here to handle closing the modal
  };

  return (
    <div className="alert-button-container">
      <button className="alert-button">
        Click me!
      </button>
        <div className="modal">
          <div className="modal-content">
            <span className="close-button" onClick={closeModal}>&times;</span>
            <p>message</p>
          </div>
        </div>
    </div>
  );
};

export default AlertButton;
`;

const stylesCode = `/* Add some basic styles for your HTML elements */
body {
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 0;
  background-color: #f0f0f0;
}

.alert-button-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}

.alert-button {
  padding: 10px 20px;
  font-size: 16px;
  background-color: #007BFF;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

.alert-button:hover {
  background-color: #0056b3;
}

.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal-content {
  background-color: white;
  padding: 20px;
  border-radius: 5px;
  text-align: center;
}

.close-button {
  position: absolute;
  top: 10px;
  right: 10px;
  font-size: 20px;
  cursor: pointer;
}
`;

const testCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import AlertButton from './App';

describe('AlertButton Component', () => {
  test('shows modal with custom message on button click', () => {
    render(<AlertButton />);
    
    fireEvent.click(screen.getByText('Click me!'));
    
    expect(screen.getByText('This is a custom message!')).toBeInTheDocument();
    
    fireEvent.click(screen.getByText('×'));
    
    expect(screen.queryByText('This is a custom message!')).not.toBeInTheDocument();
  });
});
`;

const alertButtonConfiguration: ChallengeConfiguration = {
  files: {
    "/App.js": {
      code: challengeCode,
      readOnly: false,
    },
    "/styles.css": {
      code: stylesCode,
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
      "@testing-library/user-event": "^13.2.1",
    },
  },
  options: {
    visibleFiles: ["/App.js", "styles.css"],
    activeFile: "/App.js",
  },
  template: "react",
};

export default alertButtonConfiguration;
