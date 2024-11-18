import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import FileUploader from './FileUploader';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <FileUploader />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React, { useState } from 'react';

const FileUploader: React.FC = () => {
  // Step 1: Set up state for the selected file

  // Step 2: Handle file selection with onChange

  return (
    <div className="p-4">
      <input
        type="file"
        className="border p-2"
      />

      {/* Step 3: Conditionally render file info (name, size) when a file is selected */}
    </div>
  );
};

export default FileUploader;
`;

const testCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import FileUploader from './FileUploader';

describe('FileUploader Component', () => {
  test('renders file input', () => {
    render(<FileUploader />);
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  test('displays file info when file is selected', () => {
    render(<FileUploader />);

    const file = new File(['dummy content'], 'example.txt', { type: 'text/plain' });

    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { files: [file] } });

    expect(screen.getByText('File Name: example.txt')).toBeInTheDocument();
    expect(screen.getByText('File Size: 1 KB')).toBeInTheDocument();
  });
});
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = { content: [], theme: { extend: {}, }, plugins: [], } satisfies Config

export default config;
`;

const fileUploaderChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true }, // App.tsx is read-only
    "/FileUploader.tsx": { code: challengeCode, readOnly: false },
    "/FileUploader.test.tsx": { code: testCode, readOnly: true },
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
    visibleFiles: ["/FileUploader.tsx"], // User will only interact with FileUploader.tsx
    activeFile: "/FileUploader.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default fileUploaderChallengeConfiguration;
