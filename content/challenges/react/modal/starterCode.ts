import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React, { useState } from 'react';
import Modal from './Modal';

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDelete = () => {
    // Simulate the delete action
    console.log('Item deleted!');
    setIsModalOpen(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <button
        className="bg-red-500 text-white px-4 py-2 rounded"
        onClick={() => setIsModalOpen(true)}
      >
        Delete Item
      </button>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h2 className="text-xl font-bold mb-4">Confirm Delete</h2>
        <p className="text-gray-700 mb-6">Are you sure you want to delete this item? This action cannot be undone.</p>
        <div className="flex justify-end">
          <button
            className="bg-gray-300 text-gray-800 px-4 py-2 rounded mr-2"
            onClick={() => setIsModalOpen(false)}
          >
            Cancel
          </button>
          <button
            className="bg-red-600 text-white px-4 py-2 rounded"
            onClick={handleDelete}
          >
            Confirm
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default App;
`;

const challengeCode = `import React from 'react';

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

// Define the Modal component
const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
  // Step 1: Conditionally render the modal based on the 'isOpen' prop

  return (
    // Step 2: Add a wrapper with background overlay
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 transition-opacity duration-300">
      {/* Step 3: Add modal content and a close button */}
      <div
        className="bg-white rounded-lg p-8 w-full max-w-lg mx-4 shadow-lg relative"
        // Prevent the modal from closing when clicking inside it
        onClick={(e) => e.stopPropagation()}
      >
        {/* Render the children (modal content) here */}
        {children}
      </div>
    </div>
  );
};

export default Modal;
`;

const testCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Modal from './Modal';

describe('Modal Component', () => {
  test('opens and closes the modal correctly', () => {
    const onClose = jest.fn();
    render(
      <Modal isOpen={true} onClose={onClose}>
        <p>Modal Content</p>
      </Modal>
    );

    expect(screen.getByText('Modal Content')).toBeInTheDocument();
    
    const closeButton = screen.getByText('×');
    fireEvent.click(closeButton);

    expect(onClose).toHaveBeenCalled();
  });
});
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = { content: [], theme: { extend: {}, }, plugins: [], } satisfies Config

export default config;
`;

const modalChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true }, // App.tsx is read-only
    "/Modal.tsx": { code: challengeCode, readOnly: false },
    "/Modal.test.tsx": { code: testCode, readOnly: true },
    "/tailwind-config.ts": { code: tailwindCode, readOnly: true },
  },
  customSetup: {
    dependencies: {
      react: "^18.2.0",
      "react-dom": "^18.2.0",
      "react-scripts": "latest",
      "@testing-library/react": "^14.0.0",
      "@testing-library/jest-dom": "^6.0.0",
      "@testing-library/user-event": "^14.0.0",
      tailwindcss: "^3.3.0",
      typescript: "latest",
    },
  },
  options: {
    visibleFiles: ["/Modal.tsx"], // User will only interact with Modal.tsx
    activeFile: "/Modal.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default modalChallengeConfiguration;
