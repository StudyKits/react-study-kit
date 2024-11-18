import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import ModalParent from './ModalParent';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <ModalParent />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React, { useImperativeHandle, useState, forwardRef, useRef } from 'react';

// Step 1: Create a modal component that opens and closes
const Modal = forwardRef((props, ref) => {
  const [isOpen, setIsOpen] = useState(false);

  // Step 2: Use useImperativeHandle to expose openModal and closeModal methods
  
  return isOpen ? (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded shadow-lg">
        <p>This is the modal content.</p>
        <button className="mt-4 bg-red-500 text-white px-4 py-2 rounded">Close Modal</button>
      </div>
    </div>
  ) : null;
});

// Parent component
const ModalParent: React.FC = () => {
  const modalRef = useRef<{ openModal: () => void; closeModal: () => void } | null>(null);

  // Step 3: Implement the button to trigger openModal via ref
  
  return (
    <div className="flex flex-col items-center space-y-4">
      <button className="bg-blue-500 text-white px-4 py-2 rounded">
        Open Modal
      </button>

      {/* Step 4: Attach the ref to the Modal component */}
      <Modal ref={modalRef} />
    </div>
  );
};

export default ModalParent;
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = { content: [], theme: { extend: {}, }, plugins: [], } satisfies Config

export default config;
`;

const useImperativeHandleChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/ModalParent.tsx": { code: challengeCode, readOnly: false },
    "/tailwind-config.ts": { code: tailwindCode, readOnly: true },
  },
  customSetup: {
    dependencies: {
      react: "^18.2.0",
      "react-dom": "^18.2.0",
      "react-scripts": "latest",
      tailwindcss: "^3.3.0",
      typescript: "latest",
    },
  },
  options: {
    visibleFiles: ["/ModalParent.tsx"],
    activeFile: "/ModalParent.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default useImperativeHandleChallengeConfiguration;
