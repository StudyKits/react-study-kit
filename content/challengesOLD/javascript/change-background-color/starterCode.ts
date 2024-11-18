import { ChallengeConfiguration } from "@/lib/types";

const starterCode = `export default function changeBackgroundColor() {
  // Your code here
}

// A helpful console log to test your function (this would not change the background, but is just for reference)
console.log("Script loaded");
`;

const testCode = `import { fireEvent, screen } from '@testing-library/dom';
import '@testing-library/jest-dom/extend-expect';
import changeBackgroundColor from './index';

describe('changeBackgroundColor', () => {
  test('changes the background color on button click', () => {
    document.body.innerHTML = \`
      <button id="colorButton">Change Color</button>
    \`;

    const button = screen.getByText('Change Color');
    changeBackgroundColor();
    fireEvent.click(button);

    // Check if the background color has changed (assuming your implementation sets a specific color)
    expect(document.body.style.backgroundColor).toBe('blue');
  });
});
`;

const changeBackgroundColorConfiguration: ChallengeConfiguration = {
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
      "@testing-library/dom": "^8.0.0",
      "@testing-library/jest-dom": "^5.0.0",
    },
  },
  options: {
    visibleFiles: ["/index.js"],
    activeFile: "/index.js",
  },
  template: "vanilla",
};

export default changeBackgroundColorConfiguration;
