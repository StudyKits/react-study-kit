import { ChallengeConfiguration } from "@/lib/types";

const challengeCode = `import React, { useState } from 'react';
import './tailwind-config.js';

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  // Update your code here

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-4">
      <div className="mb-4 flex w-full max-w-md">
        <input
          type="text"
          className="flex-1 rounded-md border px-4 py-2"
          placeholder="Add a new to-do"
        />
        <button className="ml-2 w-24 rounded-md bg-blue-500 text-center text-white hover:bg-blue-700">
          Add
        </button>
      </div>
      <ul className="w-full max-w-md">
        {todos.map((todo, index) => (
          <li key={index} className="mb-2 flex items-center justify-between">
            <span className="flex-1">{todo}</span>
            <button className="w-24 rounded-md bg-red-500 py-2 text-center text-white hover:bg-red-700">
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
`;

const testCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import "@testing-library/jest-dom";
import TodoList from './App';

describe('TodoList Component', () => {
  it('adds and removes items correctly', () => {
    render(<TodoList />);
    const input = screen.getByPlaceholderText('Add a new to-do');
    const addButton = screen.getByText('Add');

    fireEvent.change(input, { target: { value: 'Test Todo' } });
    fireEvent.click(addButton);

    expect(screen.getByText('Test Todo')).toBeInTheDocument();

    const removeButton = screen.getByText('Remove');
    fireEvent.click(removeButton);

    expect(screen.queryByText('Test Todo')).not.toBeInTheDocument();
  });
});
`;

const tailwindCode = `tailwind.config = {
  important: true,
};`;

const todoListConfiguration: ChallengeConfiguration = {
  files: {
    "/App.js": {
      code: challengeCode,
      readOnly: false,
    },
    "/App.test.js": {
      code: testCode,
      readOnly: true,
    },
    "/tailwind-config.js": {
      code: tailwindCode,
      readOnly: true,
    },
  },
  customSetup: {
    dependencies: {
      react: "latest",
      "react-dom": "latest",
      "react-scripts": "latest",
      "@testing-library/react": "^12.1.2",
      "@testing-library/jest-dom": "^5.14.1",
      "@testing-library/user-event": "^13.2.1",
      tailwindcss: "^3.3.0",
    },
  },
  options: {
    visibleFiles: ["/App.js"],
    activeFile: "/App.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};

export default todoListConfiguration;
