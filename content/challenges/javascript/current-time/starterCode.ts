import { ChallengeConfiguration } from "@/lib/types";

const starterCode = `export default function startClock() {
  // Your code here
}

// A helpful function to update the clock every second
function updateClock() {
  const now = new Date();
  const timeString = now.toLocaleTimeString();
  document.getElementById("clock").innerText = timeString;
}

startClock();
`;

const testCode = `import { render } from '@testing-library/react';
import '@testing-library/jest-dom';
import startClock from './index';

describe('startClock', () => {
  test('renders the clock and displays the current time', () => {
    document.body.innerHTML = '<div id="clock"></div>';
    startClock();
    const clockElement = document.getElementById('clock');
    expect(clockElement).toBeInTheDocument();
    // We can't test the exact time, but we can check if the text content is changing
    const initialTime = clockElement.textContent;
    setTimeout(() => {
      expect(clockElement.textContent).not.toBe(initialTime);
    }, 1000);
  });
});
`;

const startClockConfiguration: ChallengeConfiguration = {
  files: {
    "/index.js": {
      code: starterCode,
      readOnly: false,
    },
    "/index.test.js": {
      code: testCode,
      readOnly: true,
    },
  },
  customSetup: {
    dependencies: {
      "@testing-library/react": "^12.1.2",
      "@testing-library/jest-dom": "^5.11.9",
    },
  },
  options: {
    visibleFiles: ["/index.js"],
    activeFile: "/index.js",
  },
  template: "vanilla",
};

export default startClockConfiguration;
