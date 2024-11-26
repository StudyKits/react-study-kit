import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import ContactForm from './ContactForm';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 to-red-200">
      <ContactForm />
    </div>
  );
};

export default App;
`;

const starterCode = `import React, { useState } from 'react';

// Contact Form Component
const ContactForm = () => {
  // Step 1: Set up state for form inputs


  // Step 2: Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Log form data to the console or display a success message
  };

  return (
    <form className="bg-white p-6 rounded-lg shadow-md w-96 mx-auto" onSubmit={handleSubmit}>
      <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Contact Us</h2>
      <div className="mb-4">
        <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
          Name
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border rounded-lg"
          placeholder="Enter your name"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 border rounded-lg"
          placeholder="Enter your email"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
          Message
        </label>
        <textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full p-2 border rounded-lg"
          placeholder="Enter your message"
          rows={4}
        ></textarea>
      </div>
      <button
        type="submit"
        className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition"
      >
        Submit
      </button>
    </form>
  );
};

export default ContactForm;
`;

const solutionCode = `import React, { useState } from 'react';

// Contact Form Component
const ContactForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', { name, email, message });
    alert('Thank you for reaching out!');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <form className="bg-white p-6 rounded-lg shadow-md w-96 mx-auto" onSubmit={handleSubmit}>
      <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Contact Us</h2>
      <div className="mb-4">
        <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
          Name
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border rounded-lg"
          placeholder="Enter your name"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 border rounded-lg"
          placeholder="Enter your email"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
          Message
        </label>
        <textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full p-2 border rounded-lg"
          placeholder="Enter your message"
          rows={4}
        ></textarea>
      </div>
      <button
        type="submit"
        className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition"
      >
        Submit
      </button>
    </form>
  );
};

export default ContactForm;
`;

const testCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import "@testing-library/jest-dom";
import ContactForm from './ContactForm';

describe('ContactForm Component', () => {
  test('renders all form fields', () => {
    render(<ContactForm />);
    expect(screen.getByLabelText('Name')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Message')).toBeInTheDocument();
  });

  test('submits form data correctly', () => {
    render(<ContactForm />);
    const nameInput = screen.getByLabelText('Name');
    const emailInput = screen.getByLabelText('Email');
    const messageTextarea = screen.getByLabelText('Message');
    const submitButton = screen.getByText('Submit');

    fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
    fireEvent.change(messageTextarea, { target: { value: 'Hello, world!' } });
    fireEvent.click(submitButton);

    expect(window.alert).toHaveBeenCalledWith('Thank you for reaching out!');
  });
});
`;

const tailwindCode = `import type { Config } from 'tailwindcss';

const config = {
  content: [],
  theme: {
    extend: {},
  },
  plugins: [],
} satisfies Config;

export default config;
`;

export const Description: React.FC = () => {
  return (
    <div className="space-y-4">
      <p>
        Your mission: Build a simple, user-friendly contact form that collects a
        name, email, and message.
      </p>
      <p>Here&apos;s what you need to do:</p>
      <ul className="ml-6 list-disc">
        <li>📄 Create fields for name, email, and a message textarea.</li>
        <li>🎯 Implement a submit button to handle form submission.</li>
        <li>🎨 Style the form for a clean and professional look.</li>
      </ul>
      <details className="mt-4">
        <summary className="cursor-pointer">💡 Need a Hint?</summary>
        <ul className="ml-4 mt-2 list-inside list-disc">
          <li>
            Use <code className="rounded bg-gray-100 px-1">useState</code> for
            form state management.
          </li>
          <li>
            Handle the{" "}
            <code className="rounded bg-gray-100 px-1">onSubmit</code> event to
            log or process form data.
          </li>
        </ul>
      </details>
    </div>
  );
};

export const Solutions: React.FC = () => {
  return (
    <div className="space-y-4">
      <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight">
        🎯 Solution Time! 🛠️
      </h3>
      <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-lg border bg-muted p-4">
        <code className="font-mono text-sm">{solutionCode}</code>
      </pre>
    </div>
  );
};

export const challengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/ContactForm.tsx": { code: starterCode, readOnly: false },
    "/App.test.tsx": { code: testCode, readOnly: true },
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
    visibleFiles: ["/ContactForm.tsx"],
    activeFile: "/ContactForm.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};
