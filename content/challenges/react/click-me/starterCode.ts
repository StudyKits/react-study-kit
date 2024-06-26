import { ChallengeConfiguration } from "@/lib/types";

const challengeCode = `import React from 'react';

import './tailwind-config.js';

const ClickMe = () => {
    return (
      <button data-testid="button" onClick={() => console.log('Clicked!')}>
        Click me!
      </button>
   );
};
  
export default ClickMe;
`;

const testCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import "@testing-library/jest-dom";
import ClickMe from './App';

describe('ClickMe Component', () => {
  it('renders a button and responds to click events', () => {
    render(<ClickMe />);

    const button = screen.getByTestId('button');
    expect(button).toBeInTheDocument();

    const consoleSpy = jest.spyOn(console, 'log');
    fireEvent.click(button);
    expect(consoleSpy).toHaveBeenCalledWith('Clicked!');
    consoleSpy.mockRestore();
  });
});
`;

const tailwindCode = `tailwind.config = {
  important: true,
};`;

const clickMeConfiguration: ChallengeConfiguration = {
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
    activeFile: ".App.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};

export default clickMeConfiguration;
