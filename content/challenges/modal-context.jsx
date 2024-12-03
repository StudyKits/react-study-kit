// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import { ModalProvider } from './ModalContext';
import Modal from './Modal';

const App = () => {
  return (
    <ModalProvider>
      <div className="p-4">
        <h1 className="text-xl font-bold">useContext Modal Example</h1>
        <button
          className="mt-4 p-2 bg-blue-500 text-white rounded"
          onClick={() => alert('TODO: Open modal using useContext!')}
        >
          Open Modal
        </button>
        <Modal />
      </div>
    </ModalProvider>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { ModalProvider } from './ModalContext';
import Modal from './Modal';

describe('Modal Context Challenge', () => {
  test('renders modal content when open', () => {
    render(
      <ModalProvider>
        <Modal />
      </ModalProvider>
    );

    const button = screen.getByText(/Open Modal/i);
    fireEvent.click(button);

    expect(screen.getByText(/This is the modal content!/i)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { createContext, useContext, useState } from 'react';

// Create ModalContext
const ModalContext = createContext();

export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
};

export const ModalProvider = ({ children }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <ModalContext.Provider value={{ isModalOpen, openModal, closeModal }}>
      {children}
    </ModalContext.Provider>
  );
};
`;

const modalCode = `import React from 'react';
import { useModal } from './ModalContext';

const Modal = () => {
  const { isModalOpen, closeModal } = useModal();

  if (!isModalOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-4 rounded">
        <p>This is the modal content!</p>
        <button
          className="mt-4 p-2 bg-blue-500 text-white rounded"
          onClick={closeModal}
        >
          Close Modal
        </button>
      </div>
    </div>
  );
};

export default Modal;
`;

const starterCode = `import React, { createContext, useContext } from 'react';

// TODO: Create ModalContext and the useModal hook
const ModalContext = createContext();

export const useModal = () => {
  // TODO: Replace the placeholder with the correct implementation
  return useContext(ModalContext);
};

export const ModalProvider = ({ children }) => {
  // TODO: Implement modal open/close state and methods
  const placeholderValue = {
    isModalOpen: false,
    openModal: () => alert('TODO: Open modal'),
    closeModal: () => alert('TODO: Close modal'),
  };

  return (
    <ModalContext.Provider value={placeholderValue}>
      {children}
    </ModalContext.Provider>
  );
};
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
          Learn how to use the <code>useContext</code> hook to share and manage
          state across multiple components. In this challenge, you will build a
          modal that uses global state managed by a custom context.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Centralized state management for modals or popups.</li>
          <li>• Sharing global state across deeply nested components.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement a <strong>ModalContext</strong> to manage the modal&apos;s
          open and close state. Then build a modal component that uses this
          context.
        </p>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              useContext
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              State Management
            </code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/context"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Context</span>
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
          Learn how to create and use <code>useContext</code> to manage global
          state for a modal component.
        </p>
      </div>

      {/* Step-by-Step Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Create a Context</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>createContext()</code> to define a <code>ModalContext</code>{" "}
          that will hold and share the state.
        </p>

        <h4 className="font-medium">2️⃣ Implement a Provider</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Wrap your application in a <code>ModalProvider</code>. Use{" "}
          <code>useState</code> to manage whether the modal is open or closed
          and provide open/close functions.
        </p>

        <h4 className="font-medium">3️⃣ Access Context with a Hook</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Create a custom hook, <code>useModal</code>, to consume the
          context&apos;s values in any child component.
        </p>

        <h4 className="font-medium">4️⃣ Build the Modal</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Create the modal component that conditionally renders content based on
          the context&apos;s state.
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
      <div>
        <h4 className="font-medium">✨ Pro Tips</h4>
        <ul className="ml-4 list-disc text-muted-foreground">
          <li>
            • Always check for null context values to avoid runtime errors.
          </li>
          <li>
            • Context is great for global state, but avoid overusing it for
            performance reasons.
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
    "/ModalContext.js": { code: starterCode, readOnly: false },
    "/Modal.js": { code: modalCode, readOnly: false },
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
    visibleFiles: ["/ModalContext.js", "/Modal.js"],
    activeFile: "/ModalContext.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
