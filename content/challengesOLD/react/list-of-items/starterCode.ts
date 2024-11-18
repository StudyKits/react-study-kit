import { ChallengeConfiguration } from "@/lib/types";

const challengeCode = `import React from 'react';

import './tailwind-config.js';

const ItemList = () => {
  const items = ['Item 1', 'Item 2', 'Item 3'];

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gray-100">
      <ul className="list-disc">
        {
          // Use the map function to render list items
          // Your code here
        }
      </ul>
    </div>
  );
};

export default ItemList;
`;

const testCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import "@testing-library/jest-dom";
import ItemList from './App';

describe('ItemList Component', () => {
  it('renders a list of items', () => {
    render(<ItemList />);

    const listItems = screen.getAllByRole('listitem');
    expect(listItems.length).toBe(3);
    expect(listItems[0]).toHaveTextContent('Item 1');
    expect(listItems[1]).toHaveTextContent('Item 2');
    expect(listItems[2]).toHaveTextContent('Item 3');
  });
});
`;

const tailwindCode = `tailwind.config = {
  important: true,
};`;

const listOfItemsConfiguration: ChallengeConfiguration = {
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
    activeFile: ".App.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};

export default listOfItemsConfiguration;
