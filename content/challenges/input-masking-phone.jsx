// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import PhoneNumberInput from './PhoneNumberInput';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-blue-200">
      <PhoneNumberInput />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import PhoneNumberInput from './PhoneNumberInput';

describe('PhoneNumberInput Component', () => {
  test('formats input into phone number style', () => {
    render(<PhoneNumberInput />);

    const input = screen.getByPlaceholderText(/Enter phone number/i);

    fireEvent.change(input, { target: { value: '1234567890' } });
    expect(input.value).toBe('(123) 456-7890');

    fireEvent.change(input, { target: { value: '123' } });
    expect(input.value).toBe('(123');
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const PhoneNumberInput = () => {
  const [phoneNumber, setPhoneNumber] = useState('');

  const formatPhoneNumber = (value) => {
    const numbers = value.replace(/\D/g, ''); // Remove non-numeric characters
    const parts = [];

    if (numbers.length > 0) parts.push('(' + numbers.slice(0, 3));
    if (numbers.length > 3) parts.push(') ' + numbers.slice(3, 6));
    if (numbers.length > 6) parts.push('-' + numbers.slice(6, 10));

    return parts.join('');
  };

  const handleChange = (e) => {
    setPhoneNumber(formatPhoneNumber(e.target.value));
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-md w-96">
      <label htmlFor="phone-input" className="block text-gray-700 font-medium mb-2">
        Phone Number
      </label>
      <input
        type="text"
        id="phone-input"
        value={phoneNumber}
        onChange={handleChange}
        placeholder="Enter phone number"
        className="w-full p-2 border rounded"
      />
    </div>
  );
};

export default PhoneNumberInput;
`;

const starterCode = `import React, { useState } from 'react';

const PhoneNumberInput = () => {
  const [phoneNumber, setPhoneNumber] = useState('');

  const formatPhoneNumber = (value) => {
    // TODO: Implement formatting logic
    // Use regex to format the number into (123) 456-7890
  };

  const handleChange = (e) => {
    // TODO: Update state with formatted phone number
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-md w-96">
      <label htmlFor="phone-input" className="block text-gray-700 font-medium mb-2">
        Phone Number
      </label>
      <input
        type="text"
        id="phone-input"
        value={phoneNumber}
        onChange={handleChange}
        placeholder="Enter phone number"
        className="w-full p-2 border rounded"
      />
    </div>
  );
};

export default PhoneNumberInput;
`;

const tailwindCode = `module.exports = {
  content: [],
  theme: {
    extend: {},
  },
  plugins: [],
};
`;

// ============================================================================
// Components
// ============================================================================

export const Description = () => {
  return (
    <div className="space-y-8">
      {/* Quick Overview */}
      <div>
        <h3 className="mb-2 font-medium">📝 Description</h3>
        <p className="text-muted-foreground">
          Build an input field that dynamically formats user input into a phone
          number format (e.g., `(123) 456-7890`). This challenge helps you
          practice state management and input validation.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Formatting user input for phone numbers in forms.</li>
          <li>• Ensuring consistent data entry in phone-related fields.</li>
          <li>• Improving user experience with input assistance.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement the following features:
        </p>
        <ul className="ml-6 space-y-2 text-sm text-muted-foreground">
          <li>1. Format input dynamically as the user types.</li>
          <li>2. Maintain the state of the formatted input.</li>
          <li>3. Use regex to handle formatting logic.</li>
        </ul>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">useState</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Regex</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Event Handling</code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/managing-state"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• Managing State in React</span>
          </a>
          <a
            href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_Expressions"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• Regex Guide on MDN</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export const Solutions = () => {
  return (
    <div className="space-y-8">
      {/* Introduction */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Solution Walkthrough</h3>
        <p className="text-muted-foreground">
          Learn how to dynamically format input into a phone number style.
          We&apos;ll use state management and regular expressions for the
          formatting logic.
        </p>
      </div>

      {/* Explanation */}
      <div>
        <h4 className="font-medium">1️⃣ Understanding State Management</h4>
        <p className="ml-4 text-muted-foreground">
          We use <code>useState</code> to track the phone number as the user
          types. The state updates dynamically with every keystroke.
        </p>
      </div>

      <div>
        <h4 className="font-medium">2️⃣ Cleaning Input</h4>
        <p className="ml-4 text-muted-foreground">
          The input is cleaned by removing all non-numeric characters using the
          regular expression <code>/\\D/g</code>.
        </p>
      </div>

      <div>
        <h4 className="font-medium">3️⃣ Formatting the Phone Number</h4>
        <p className="ml-4 text-muted-foreground">
          The cleaned number is split into parts: the area code, first three
          digits, and the last four digits. These parts are then combined into
          the desired format.
        </p>
      </div>

      {/* Complete Solution */}
      <div className="space-y-3">
        <h4 className="font-medium">🎨 Complete Solution</h4>
        <div className="ml-4">
          <pre className="overflow-x-auto whitespace-pre-wrap break-words">
            <code className="text-sm">{solutionCode}</code>
          </pre>
        </div>
      </div>

      {/* Pro Tips */}
      <div>
        <h4 className="font-medium">💡 Pro Tips</h4>
        <ul className="ml-6 space-y-2 text-sm text-muted-foreground">
          <li>
            • Use a library like `react-input-mask` for more complex use cases.
          </li>
          <li>• Consider accessibility when designing input fields.</li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Watch Out For</h4>
        <ul className="ml-6 space-y-2 text-sm text-muted-foreground">
          <li>• Forgetting to clean non-numeric characters.</li>
          <li>
            • Allowing inputs longer than the standard phone number length.
          </li>
        </ul>
      </div>
    </div>
  );
};

// ============================================================================
// Challenge Configuration
// ============================================================================

export const challengeConfiguration = {
  files: {
    "/App.test.js": { code: appTestCode, readOnly: true },
    "/App.js": { code: appCode, readOnly: true },
    "/PhoneNumberInput.js": { code: starterCode, readOnly: false },
    "/tailwind-config.js": { code: tailwindCode, readOnly: true },
  },
  customSetup: {
    dependencies: {
      "@testing-library/jest-dom": "^6.0.0",
      "@testing-library/react": "^14.0.0",
      "@testing-library/user-event": "^14.0.0",
      react: "^18.2.0",
      "react-dom": "^18.2.0",
      "react-scripts": "latest",
      tailwindcss: "^3.3.0",
    },
  },
  options: {
    visibleFiles: ["/PhoneNumberInput.js"],
    activeFile: "/PhoneNumberInput.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
