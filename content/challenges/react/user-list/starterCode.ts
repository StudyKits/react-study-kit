import { ChallengeConfiguration } from "@/lib/types";

const challengeCode = `import React from 'react';
import './styles.css';
import { users } from './users.js';

const UserList = () => {
  return (
    <div className="user-list">
      <h1>User List</h1>
      <ul>
        {/* TODO: Use map to iterate over users and render each user's name and email */}
      </ul>
    </div>
  );
};

export default UserList;
`;

const testCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import UserList from './App';
import { users } from './users.js';

describe('UserList Component', () => {
  test('renders user list correctly', () => {
    render(<UserList />);

    expect(screen.getByText('User List')).toBeInTheDocument();

    users.forEach(user => {
      expect(screen.getByText(user.name)).toBeInTheDocument();
      expect(screen.queryByText(new RegExp(user.email))).toBeInTheDocument();
    });
  });
});
`;

const usersCode = `export const users = [
      { id: 1, name: 'Alice Johnson', email: 'alice@example.com' },
      { id: 2, name: 'Bob Smith', email: 'bob@example.com' },
      { id: 3, name: 'Charlie Brown', email: 'charlie@example.com' },
    ];
`;

const cssCode = `body {
  font-family: Arial, sans-serif;
  background-color: #f9f9f9;
  margin: 0;
  padding: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

.user-list {
  background-color: #fff;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
}

.user-list h1 {
  margin-bottom: 20px;
  font-size: 24px;
  color: #333;
}

.user-list ul {
  list-style-type: none;
  padding: 0;
}

.user-list li {
  margin-bottom: 10px;
  font-size: 18px;
}
`;

const staticListUsersConfiguration: ChallengeConfiguration = {
  files: {
    "/App.js": {
      code: challengeCode,
      readOnly: false,
    },
    "/App.test.js": {
      code: testCode,
      readOnly: false,
    },
    "/styles.css": {
      code: cssCode,
      readOnly: false,
    },
    "/users.js": {
      code: usersCode,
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
    },
  },
  options: {
    visibleFiles: ["/App.js", "styles.css", "/App.test.js"],
    activeFile: "/App.js",
    externalResources: [],
  },
  template: "react",
};

export default staticListUsersConfiguration;
