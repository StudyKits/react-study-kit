import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import InputWithCharacterLimit from './InputWithCharacterLimit';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <InputWithCharacterLimit />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React, { useState } from 'react';

const InputWithCharacterLimit: React.FC = () => {
  const [inputValue, setInputValue] = useState('');
  const characterLimit = 100;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Step 1: Limit the input value to 100 characters

  };

  return (
    <div className="flex flex-col items-center space-y-4">
      {/* Step 2: Create the input field and bind the value */}
      <input
        type="text"
        value={inputValue}
        onChange={handleChange}
        className="border p-2 rounded w-64"
        placeholder="Type something..."
      />

      {/* Step 3: Display the number of characters left */}
      <p>{/* Characters left */} characters left</p>
    </div>
  );
};

export default InputWithCharacterLimit;
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = { content: [], theme: { extend: {}, }, plugins: [], } satisfies Config

export default config;
`;

const inputCharacterLimitChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/InputWithCharacterLimit.tsx": { code: challengeCode, readOnly: false },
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
    visibleFiles: ["/InputWithCharacterLimit.tsx"],
    activeFile: "/InputWithCharacterLimit.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default inputCharacterLimitChallengeConfiguration;
