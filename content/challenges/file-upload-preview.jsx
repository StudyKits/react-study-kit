// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import FileUploadPreview from './file-upload-preview';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-100 to-blue-200">
      <h1 className="text-2xl font-bold mb-4">File Upload with Preview</h1>
      <FileUploadPreview />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import FileUploadPreview from './file-upload-preview';

describe('FileUploadPreview Component', () => {
  test('renders file input and displays preview on file selection', () => {
    render(<FileUploadPreview />);
    const fileInput = screen.getByLabelText(/Upload File:/i);
    const testFile = new File(['file content'], 'test.png', { type: 'image/png' });

    fireEvent.change(fileInput, { target: { files: [testFile] } });

    expect(screen.getByText(/test.png/)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /preview/i })).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const FileUploadPreview = () => {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreviewUrl(URL.createObjectURL(selectedFile));
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-sm">
      <label htmlFor="file-upload" className="block mb-2 text-gray-700">
        Upload File:
      </label>
      <input
        type="file"
        id="file-upload"
        onChange={handleFileChange}
        className="w-full p-2 border rounded mb-4"
      />
      {file && (
        <div className="mt-4">
          <p className="text-gray-700">Selected File: {file.name}</p>
          {file.type.startsWith('image/') && (
            <img
              src={previewUrl}
              alt="Preview"
              className="mt-2 w-full h-auto rounded"
            />
          )}
        </div>
      )}
    </div>
  );
};

export default FileUploadPreview;
`;

const starterCode = `import React, { useState } from 'react';

const FileUploadPreview = () => {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');

  const handleFileChange = (e) => {
    // TODO: Update state with selected file and generate a preview URL
  };

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-sm">
      <label htmlFor="file-upload" className="block mb-2 text-gray-700">
        Upload File:
      </label>
      <input
        type="file"
        id="file-upload"
        onChange={handleFileChange}
        className="w-full p-2 border rounded mb-4"
      />
      {/* TODO: Display selected file name and preview image if applicable */}
    </div>
  );
};

export default FileUploadPreview;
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
          Build a form with a file input that allows users to upload files and
          preview the selected file, especially images.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Profile picture uploads in social media apps.</li>
          <li>• Image preview for file upload forms.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement a file input to accept files. Display the file name and
          preview if the file is an image.
        </p>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              File Input
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              useState
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              File Preview
            </code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://developer.mozilla.org/en-US/docs/Web/API/File/Using_files_from_web_applications"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• MDN: Using Files from Web Applications</span>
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
          In this challenge, we build a file input field that previews the
          selected file, focusing on image files.
        </p>
      </div>

      {/* Step Breakdown */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Handle File Selection</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the file input&apos;s <code>onChange</code> event to capture the
          selected file. Store the file in a <code>useState</code> variable.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">2️⃣ Generate a Preview</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the <code>URL.createObjectURL</code> method to generate a preview
          for the selected file. Store this URL in another state variable for
          display.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">3️⃣ Render the Preview</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Conditionally render the preview and file details only if a file is
          selected. Ensure the preview is shown only for image files.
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
          <li>• Forgetting to handle non-image files gracefully.</li>
          <li>
            • Not releasing the object URL with <code>URL.revokeObjectURL</code>
            .
          </li>
          <li>• Neglecting to validate the file size or type.</li>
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
    "/file-upload-preview.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/file-upload-preview.js"],
    activeFile: "/file-upload-preview.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
