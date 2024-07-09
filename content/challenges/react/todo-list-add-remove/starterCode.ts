import { ChallengeConfiguration } from "@/lib/types";

const challengeCode = `import React, { useState } from 'react';
import './tailwind-config.js';

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');

  // Update your code here

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="mb-4">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          className="px-4 py-2 mr-2 border rounded-md"
          placeholder="Add a new to-do"
        />
        <button
          onClick={() => {}}
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-700"
        >
          Add
        </button>
      </div>
      <ul className="list-disc">
        {todos.map((todo, index) => (
          <li key={index} className="mb-2 flex justify-between">
            {todo}
            <button
              onClick={() => {}}
              className="ml-4 px-2 py-1 bg-red-500 text-white rounded-md hover:bg-red-700"
            >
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
