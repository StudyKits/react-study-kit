// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import ProfileCard from './ProfileCard';

const App = () => {
  const user = {
    name: 'Alex Johnson',
    age: 28,
    location: 'San Francisco',
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-blue-200">
      <ProfileCard {...user} />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ProfileCard from './ProfileCard';

describe('ProfileCard Component', () => {
  test('renders user details dynamically using spread attributes', () => {
    const user = { name: 'Alex Johnson', age: 28, location: 'San Francisco' };
    render(<ProfileCard {...user} />);
    expect(screen.getByText(/Alex Johnson/)).toBeInTheDocument();
    expect(screen.getByText(/28 years old/)).toBeInTheDocument();
    expect(screen.getByText(/San Francisco/)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React from 'react';

const ProfileCard = ({ name, age, location }) => {
  return (
    <div className="p-6 bg-white rounded-lg shadow-md text-center border border-gray-300">
      <h2 className="text-xl font-bold text-gray-800">{name}</h2>
      <p className="text-gray-600">{age} years old</p>
      <p className="text-gray-600">{location}</p>
    </div>
  );
};

export default ProfileCard;
`;

const starterCode = `import React from 'react';

// ProfileCard Component
const ProfileCard = ({ name, age, location }) => {
  // TODO: Use props to display the user's name, age, and location
  return (
    <div className="p-6 bg-white rounded-lg shadow-md text-center border border-gray-300">
      {/* Display name here */}
      {/* Display age here */}
      {/* Display location here */}
    </div>
  );
};

export default ProfileCard;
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
          Learn how to use the spread operator (<code>...</code>) to dynamically
          pass props in JSX. Update the <strong>ProfileCard</strong> component
          to render user details passed using spread attributes.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>
            • Passing multiple props from an object dynamically to a component.
          </li>
          <li>• Simplifying code when dealing with reusable components.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>ProfileCard</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Use the spread operator (<code>...</code>) to pass props
            dynamically.
          </li>
          <li>
            Access and display the props (name, age, location) in the component.
          </li>
        </ul>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Spread Operator</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Dynamic Props</code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/passing-props-to-a-component#using-spread-attributes"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Using Spread Attributes</span>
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
          Spread attributes allow you to pass multiple props dynamically to a
          component using the <code>...</code> operator. Let’s explore how{" "}
          <strong>ProfileCard</strong> uses this concept.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Understanding Spread Attributes</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          The spread operator (<code>...</code>) lets you pass all properties of
          an object as props to a component. For example:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`<ProfileCard {...user} />`}</code>
        </div>

        <h4 className="font-medium">2️⃣ Accessing Props</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Inside the component, you can access each prop using destructuring or
          directly as properties of the props object.
        </p>

        <h4 className="font-medium">3️⃣ Benefits of Spread Attributes</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Spread attributes reduce boilerplate code when passing multiple props
          and make components more reusable.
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

      {/* Pro Tips */}
      <div className="space-y-3">
        <h4 className="font-medium">💡 Pro Tips</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Use spread attributes for objects with known and consistent
            properties.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Avoid spreading props from sources with unknown or dynamic keys, as
            it can lead to unexpected behaviors.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Spreading objects with undefined or excessive properties, which may
            lead to unnecessary re-renders.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Overwriting explicitly passed props with spread props
            unintentionally.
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
    "/ProfileCard.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/ProfileCard.js"],
    activeFile: "/ProfileCard.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
