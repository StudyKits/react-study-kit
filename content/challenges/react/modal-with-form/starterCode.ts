import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React, { useState } from 'react';
import ModalWithForm from './ModalWithForm';
import './tailwind-config.ts';

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded"
        onClick={() => setIsModalOpen(true)}
      >
        Open Modal
      </button>

      <ModalWithForm isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React, { useState } from 'react';

type ModalWithFormProps = {
  isOpen: boolean;
  onClose: () => void;
};

const ModalWithForm: React.FC<ModalWithFormProps> = ({ isOpen, onClose }) => {
  // Step 1: Set up form state (name, email, feedback)

  // Step 2: Handle input changes and form submission

  // Step 3: Conditionally render the modal based on isOpen

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Submit Feedback</h2>
        {/* Step 4: Implement the form with name, email, and feedback fields */}
        <form>
          {/* Form content here */}
        </form>
      </div>
    </div>
  );
};

export default ModalWithForm;
`;

const testCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ModalWithForm from './ModalWithForm';

describe('ModalWithForm Component', () => {
  test('renders the form inside the modal', () => {
    render(<ModalWithForm isOpen={true} onClose={() => {}} />);
    expect(screen.getByText('Submit Feedback')).toBeInTheDocument();
    expect(screen.getByLabelText('Name')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Feedback')).toBeInTheDocument();
  });

  test('closes the modal on form submission', () => {
    const onClose = jest.fn();
    render(<ModalWithForm isOpen={true} onClose={onClose} />);

    fireEvent.submit(screen.getByRole('button', { name: 'Submit' }));
    expect(onClose).toHaveBeenCalled();
  });
});
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = { content: [], theme: { extend: {}, }, plugins: [], } satisfies Config

export default config;
`;

const modalWithFormChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true }, // App.tsx is read-only
    "/ModalWithForm.tsx": { code: challengeCode, readOnly: false },
    "/ModalWithForm.test.tsx": { code: testCode, readOnly: true },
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
    visibleFiles: ["/ModalWithForm.tsx"], // User will only interact with ModalWithForm.tsx
    activeFile: "/ModalWithForm.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default modalWithFormChallengeConfiguration;
