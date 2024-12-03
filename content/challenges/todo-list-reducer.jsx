// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import TodoList from './todo-list-reducer';

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="max-w-md w-full">
        <h1 className="text-2xl font-bold mb-4 text-center">To-Do List</h1>
        <TodoList />
      </div>
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import TodoList from './todo-list-reducer';

describe('TodoList Component', () => {
  test('adds a new task', () => {
    render(<TodoList />);
    const input = screen.getByPlaceholderText(/add a new task/i);
    const addButton = screen.getByText(/add/i);

    fireEvent.change(input, { target: { value: 'Learn React' } });
    fireEvent.click(addButton);

    expect(screen.getByText(/learn react/i)).toBeInTheDocument();
  });

  test('removes a task', () => {
    render(<TodoList />);
    const input = screen.getByPlaceholderText(/add a new task/i);
    const addButton = screen.getByText(/add/i);

    fireEvent.change(input, { target: { value: 'Learn Redux' } });
    fireEvent.click(addButton);

    const deleteButton = screen.getByText(/delete/i);
    fireEvent.click(deleteButton);

    expect(screen.queryByText(/learn redux/i)).not.toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useReducer, useState } from 'react';

const todoReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TODO':
      return [...state, { id: Date.now(), text: action.payload }];
    case 'REMOVE_TODO':
      return state.filter((todo) => todo.id !== action.payload);
    default:
      return state;
  }
};

const TodoList = () => {
  const [todos, dispatch] = useReducer(todoReducer, []);
  const [task, setTask] = useState('');

  const handleAddTodo = () => {
    if (task.trim()) {
      dispatch({ type: 'ADD_TODO', payload: task });
      setTask('');
    }
  };

  const handleRemoveTodo = (id) => {
    dispatch({ type: 'REMOVE_TODO', payload: id });
  };

  return (
    <div className="p-4 bg-white shadow-md rounded">
      <div className="mb-4">
        <input
          type="text"
          placeholder="Add a new task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="w-full p-2 border rounded mb-2"
        />
        <button
          onClick={handleAddTodo}
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          Add
        </button>
      </div>
      <ul>
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex justify-between items-center p-2 border-b"
          >
            <span>{todo.text}</span>
            <button
              onClick={() => handleRemoveTodo(todo.id)}
              className="text-red-500 hover:underline"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
`;

const starterCode = `import React, { useReducer, useState } from 'react';

const todoReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TODO':
      return [...state, { id: Date.now(), text: action.payload }];
    case 'REMOVE_TODO':
      return state.filter((todo) => todo.id !== action.payload);
    default:
      return state;
  }
};

const TodoList = () => {
  const [todos, dispatch] = useReducer(todoReducer, []);
  const [task, setTask] = useState('');

  const handleAddTodo = () => {
    // TODO: Dispatch an action to add the new task
  };

  const handleRemoveTodo = (id) => {
    // TODO: Dispatch an action to remove the task by id
  };

  return (
    <div className="p-4 bg-white shadow-md rounded">
      <div className="mb-4">
        <input
          type="text"
          placeholder="Add a new task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="w-full p-2 border rounded mb-2"
        />
        <button
          onClick={handleAddTodo}
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          Add
        </button>
      </div>
      <ul>
        {/* TODO: Render the list of todos dynamically */}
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
          Build a to-do list component using <code>useReducer</code> to manage
          the state and actions for adding and removing tasks.
        </p>
      </div>

      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Task management apps.</li>
          <li>• Collaborative to-do lists.</li>
          <li>• Learning state management techniques.</li>
        </ul>
      </div>

      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement a <code>useReducer</code> hook to manage tasks in a to-do
          list, including adding and removing tasks dynamically.
        </p>
      </div>

      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              useReducer
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              State Management
            </code>
          </div>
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
          This challenge demonstrates how to manage a to-do list using the
          <code> useReducer </code> hook, which is ideal for handling more
          complex state logic compared to <code> useState </code>. We&apos;ll
          walk through defining a reducer, integrating actions, and dynamically
          updating the UI.
        </p>
      </div>

      {/* Step Breakdown */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Define the Reducer</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          The reducer function is where you define all state transitions. For
          this challenge, it handles two actions: <code>ADD_TODO</code> and{" "}
          <code>REMOVE_TODO</code>. Each action modifies the state based on the
          type and payload.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">2️⃣ Set up `useReducer`</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Initialize <code>useReducer</code> with the reducer function and an
          initial empty array. The <code>dispatch</code> function is used to
          trigger state updates based on actions.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">3️⃣ Implement Actions</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Create functions to dispatch actions for adding and removing tasks.
          The <code>handleAddTodo</code> adds a new to-do with a unique ID,
          while <code>handleRemoveTodo</code> filters out a task based on its
          ID.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">4️⃣ Display the To-Do List</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the <code>map</code> method to render each to-do dynamically. Each
          to-do item includes the task text and a &quot;Delete&quot; button to
          remove it from the list.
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

      {/* Pro Tips */}
      <div>
        <h4 className="font-medium">✨ Pro Tips</h4>
        <ul className="ml-4 list-disc text-muted-foreground">
          <li>
            • Always include unique IDs for tasks. Use <code>Date.now()</code>{" "}
            for simplicity, but consider more robust methods for production
            apps.
          </li>
          <li>
            • Use <code>useReducer</code> when the state logic involves multiple
            sub-values or complex transitions. It&apos;s a cleaner alternative
            to multiple <code>useState</code> calls.
          </li>
          <li>
            • Keep your reducer logic pure. Avoid side effects like API calls
            inside the reducer; handle them outside using <code>useEffect</code>{" "}
            or similar approaches.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 list-disc text-muted-foreground">
          <li>
            • Forgetting to use a unique key for rendering lists, which can lead
            to UI bugs.
          </li>
          <li>
            • Updating state directly instead of returning a new state object in
            the reducer.
          </li>
          <li>
            • Passing incorrect action types or payloads, resulting in
            unintended state updates.
          </li>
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
    "/todo-list-reducer.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/todo-list-reducer.js"],
    activeFile: "/todo-list-reducer.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
