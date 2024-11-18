import { ChallengeConfiguration } from "@/lib/types";

const challengeCode = `import React, { useState } from 'react';
import './tailwind-config.js';

const Toggle = () => {
  // Update your code here

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <button
        data-testid="button"
        className="px-4 py-2 bg-blue-500 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75"
      >
      </button>
    </div>
  );
};

export default Toggle;
`;

const testCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import "@testing-library/jest-dom";
import ClickMe from './App';

describe('ClickMe Component', () => {
  it('renders a button that toggles between On and Off', () => {
    render(<ClickMe />);

    const button = screen.getByTestId('button');
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent('Off');

    fireEvent.click(button);
    expect(button).toHaveTextContent('On');

    fireEvent.click(button);
    expect(button).toHaveTextContent('Off');
  });
});
`;

const tailwindCode = `tailwind.config = {
  important: true,
};`;

const toggleTwoStatesConfiguration: ChallengeConfiguration = {
  files: {
    "/App.js": {
      code: challengeCode,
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
      "@testing-library/user-event": "^13.2.1",
      tailwindcss: "^3.3.0",
    },
  },
  options: {
    visibleFiles: ["/App.js"],
    activeFile: "/App.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};

export default toggleTwoStatesConfiguration;
