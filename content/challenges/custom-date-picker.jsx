// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import CustomDatePicker from './custom-date-picker';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-100 to-purple-200">
      <h1 className="text-2xl font-bold mb-4">Custom Date Picker</h1>
      <CustomDatePicker />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import CustomDatePicker from './custom-date-picker';

describe('CustomDatePicker Component', () => {
  test('renders date picker input and updates value on change', () => {
    render(<CustomDatePicker />);
    const dateInput = screen.getByLabelText(/Select Date:/i);

    fireEvent.change(dateInput, { target: { value: '2024-11-26' } });

    expect(dateInput.value).toBe('2024-11-26');
    expect(screen.getByText(/Selected Date: 2024-11-26/)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const CustomDatePicker = () => {
  const [selectedDate, setSelectedDate] = useState('');

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
  };

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-sm">
      <label htmlFor="date-picker" className="block mb-2 text-gray-700">
        Select Date:
      </label>
      <input
        type="date"
        id="date-picker"
        value={selectedDate}
        onChange={handleDateChange}
        className="w-full p-2 border rounded mb-4"
      />
      {selectedDate && (
        <p className="text-gray-700">Selected Date: {selectedDate}</p>
      )}
    </div>
  );
};

export default CustomDatePicker;
`;

const starterCode = `import React, { useState } from 'react';

const CustomDatePicker = () => {
  const [selectedDate, setSelectedDate] = useState('');

  const handleDateChange = (e) => {
    // TODO: Update the state with the selected date
  };

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-sm">
      <label htmlFor="date-picker" className="block mb-2 text-gray-700">
        Select Date:
      </label>
      <input
        type="date"
        id="date-picker"
        value={selectedDate}
        onChange={handleDateChange}
        className="w-full p-2 border rounded mb-4"
      />
      {/* TODO: Display the selected date dynamically */}
    </div>
  );
};

export default CustomDatePicker;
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
          Create a custom date picker component using a controlled input field
          to manage and display the selected date.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Event scheduling and management systems.</li>
          <li>• Booking systems with date inputs.</li>
          <li>• Forms requiring date selection, such as appointments.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement a controlled <strong>date input field</strong> that updates
          and displays the selected date dynamically.
        </p>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              useState
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              Controlled Components
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              Input Events
            </code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/state-a-component"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Managing State</span>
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
          Learn how to build a controlled date picker component using React’s
          <code> useState</code>. This allows the user to select and display a
          date dynamically.
        </p>
      </div>

      {/* Step Breakdown */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Create a Controlled Input</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use a <code>type=&quot;date&quot;</code> input field. Manage its value
          through a state variable. React&apos;s <code>onChange</code> event
          will help update the state.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">2️⃣ Update State Dynamically</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          When the user selects a date, update the state using the event
          object’s <code>target.value</code>. This keeps the UI and state in
          sync.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">3️⃣ Display the Selected Date</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Conditionally render the selected date below the input field. Ensure
          it updates as the user interacts with the input.
        </p>
      </div>

      {/* Complete Solution */}
      <div className="space-y-3">
        <h4 className="font-medium">🎨 Complete Solution</h4>
        <div className="ml-4">
          <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-lg border p-4">
            <code className="text-sm">{solutionCode}</code>
          </pre>
        </div>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 list-disc text-muted-foreground">
          <li>
            • Forgetting to set the <code>value</code> attribute for the input
            field.
          </li>
          <li>
            • Not initializing state properly, causing errors when reading{" "}
            <code>target.value</code>.
          </li>
          <li>• Displaying the selected date without proper formatting.</li>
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
    "/custom-date-picker.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/custom-date-picker.js"],
    activeFile: "/custom-date-picker.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
