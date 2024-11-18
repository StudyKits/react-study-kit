import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import AccessibleForm from './AccessibleForm';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <AccessibleForm />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React, { useId } from 'react';

const AccessibleForm: React.FC = () => {
  // Step 1: Generate unique IDs using useId

  return (
    <form className="space-y-4">
      {/* Step 2: Create a label and input with matching IDs */}
      <div className="flex flex-col">
        <label htmlFor={/* id goes here */} className="mb-2">
          First Name
        </label>
        <input id={/* id goes here */} type="text" className="border p-2 rounded" />
      </div>

      <div className="flex flex-col">
        <label htmlFor={/* id goes here */} className="mb-2">
          Last Name
        </label>
        <input id={/* id goes here */} type="text" className="border p-2 rounded" />
      </div>

      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Submit
      </button>
    </form>
  );
};

export default AccessibleForm;
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = { content: [], theme: { extend: {}, }, plugins: [], } satisfies Config

export default config;
`;

const useIdChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/AccessibleForm.tsx": { code: challengeCode, readOnly: false },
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
    visibleFiles: ["/AccessibleForm.tsx"],
    activeFile: "/AccessibleForm.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default useIdChallengeConfiguration;
