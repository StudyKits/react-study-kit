// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import TodoList from './TodoList';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-100 to-purple-200">
      <TodoList />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import TodoList from './TodoList';

describe('TodoList Component', () => {
  test('allows users to add and remove tasks dynamically', () => {
    render(<TodoList />);
    const inputField = screen.getByPlaceholderText(/Enter a new task/);
    const addButton = screen.getByText(/Add Task/);

    // Add a task
    fireEvent.change(inputField, { target: { value: 'Test Task' } });
    fireEvent.click(addButton);
    expect(screen.getByText('Test Task')).toBeInTheDocument();

    // Remove the task
    const removeButton = screen.getByText(/Remove/);
    fireEvent.click(removeButton);
    expect(screen.queryByText('Test Task')).not.toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const TodoList = () => {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const handleAddTask = () => {
    if (inputValue.trim() !== '') {
      setTasks([...tasks, inputValue]);
      setInputValue('');
    }
  };

  const handleRemoveTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="p-6 bg-white rounded shadow-md w-80">
      <h1 className="text-xl font-bold mb-4 text-center text-gray-800">To-Do List</h1>
      <div className="mb-4">
        <input
          type="text"
          placeholder="Enter a new task"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="w-full px-3 py-2 border rounded"
        />
        <button
          onClick={handleAddTask}
          className="mt-2 w-full px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Add Task
        </button>
      </div>
      <ul className="space-y-2">
        {tasks.map((task, index) => (
          <li
            key={index}
            className="flex justify-between items-center px-3 py-2 border rounded"
          >
            {task}
            <button
              onClick={() => handleRemoveTask(index)}
              className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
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

const starterCode = `import React, { useState } from 'react';

// TodoList Component
const TodoList = () => {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const handleAddTask = () => {
    // TODO: Add the inputValue to the tasks array and reset inputValue
  };

  const handleRemoveTask = (index) => {
    // TODO: Remove the task at the given index
  };

  return (
    <div className="p-6 bg-white rounded shadow-md w-80">
      <h1 className="text-xl font-bold mb-4 text-center text-gray-800">To-Do List</h1>
      <div className="mb-4">
        <input
          type="text"
          placeholder="Enter a new task"
          value={inputValue}
          onChange={() => {}}
          className="w-full px-3 py-2 border rounded"
        />
        <button
          onClick={() => {}}
          className="mt-2 w-full px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Add Task
        </button>
      </div>
      <ul className="space-y-2">
        {/* TODO: Render the list of tasks */}
      </ul>
    </div>
  );
};

export default TodoList;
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
      <div>
        <h3 className="mb-2 font-medium">📝 Description</h3>
        <p className="text-muted-foreground">
          Create a dynamic to-do list where users can add and remove tasks.
        </p>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Managing personal tasks or reminders.</li>
          <li>• Building project or task management tools.</li>
          <li>• Implementing dynamic list behavior in web apps.</li>
        </ul>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>TodoList</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>Add tasks to a list dynamically.</li>
          <li>Remove tasks from the list.</li>
          <li>Ensure the input field clears after adding a task.</li>
        </ul>
      </div>
    </div>
  );
};

export const Solutions = () => {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="mb-2 font-medium">🎯 Solution Walkthrough</h3>
        <p className="text-muted-foreground">
          Building a dynamic to-do list is an essential state management
          exercise. Let’s break it down.
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ State Management</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use state variables to store the list of tasks and input value:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const [tasks, setTasks] = useState([]);
const [inputValue, setInputValue] = useState('');`}</code>
        </div>
        <h4 className="font-medium">2️⃣ Adding Tasks</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Update the tasks array with the new task and reset the input:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const handleAddTask = () => {
  setTasks([...tasks, inputValue]);
  setInputValue('');
};`}</code>
        </div>
        <h4 className="font-medium">3️⃣ Removing Tasks</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the <code>filter</code> method to remove a task by its index:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const handleRemoveTask = (index) => {
  setTasks(tasks.filter((_, i) => i !== index));
};`}</code>
        </div>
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
    "/TodoList.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/TodoList.js"],
    activeFile: "/TodoList.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
