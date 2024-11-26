// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import ShoppingCart from './ShoppingCart';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-orange-100 to-red-200">
      <ShoppingCart />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ShoppingCart from './ShoppingCart';

describe('ShoppingCart Component', () => {
  test('adds, removes, and updates items correctly', () => {
    render(<ShoppingCart />);
    const addButton = screen.getByText(/Add Item/);

    // Add an item
    fireEvent.click(addButton);
    expect(screen.getByText(/Item 1: Quantity 1/)).toBeInTheDocument();

    // Increment quantity
    const incrementButton = screen.getByText(/\+/);
    fireEvent.click(incrementButton);
    expect(screen.getByText(/Item 1: Quantity 2/)).toBeInTheDocument();

    // Remove item
    const removeButton = screen.getByText(/Remove/);
    fireEvent.click(removeButton);
    expect(screen.queryByText(/Item 1/)).not.toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const ShoppingCart = () => {
  const [cart, setCart] = useState([]);

  const addItem = () => {
    setCart([...cart, { id: cart.length + 1, name: \`Item \${cart.length + 1}\`, quantity: 1 }]);
  };

  const incrementQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  return (
    <div className="p-6 bg-white rounded shadow-md w-96">
      <h1 className="text-xl font-bold mb-4">Shopping Cart</h1>
      <button
        onClick={addItem}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Add Item
      </button>
      <ul className="mt-4 space-y-2">
        {cart.map((item) => (
          <li key={item.id} className="flex justify-between items-center">
            <span>
              {item.name}: Quantity {item.quantity}
            </span>
            <div className="flex space-x-2">
              <button
                onClick={() => incrementQuantity(item.id)}
                className="px-2 bg-green-500 text-white rounded hover:bg-green-600"
              >
                +
              </button>
              <button
                onClick={() => removeItem(item.id)}
                className="px-2 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ShoppingCart;
`;

const starterCode = `import React, { useState } from 'react';

// ShoppingCart Component
const ShoppingCart = () => {
  const [cart, setCart] = useState([]);

  const addItem = () => {
    // TODO: Add a new item to the cart with default quantity of 1
  };

  const incrementQuantity = (id) => {
    // TODO: Increase the quantity of the item with the given id
  };

  const removeItem = (id) => {
    // TODO: Remove the item with the given id from the cart
  };

  return (
    <div className="p-6 bg-white rounded shadow-md w-96">
      <h1 className="text-xl font-bold mb-4">Shopping Cart</h1>
      <button
        onClick={addItem}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Add Item
      </button>
      <ul className="mt-4 space-y-2">
        {/* TODO: Map through the cart and display each item */}
      </ul>
    </div>
  );
};

export default ShoppingCart;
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
          Build a shopping cart where users can add items, increment quantities,
          and remove items dynamically.
        </p>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• E-commerce websites for managing shopping carts.</li>
          <li>• Inventory or order management systems.</li>
        </ul>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>ShoppingCart</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>Add new items to the cart dynamically.</li>
          <li>Increment the quantity of an item.</li>
          <li>Remove items from the cart.</li>
          <li>Display all cart items with their quantities.</li>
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
          A dynamic shopping cart is a great exercise in state management and
          list manipulation. Here’s how to implement it:
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Managing State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use a state variable to store the cart, where each item is an object
          containing an <code>id</code>, <code>name</code>, and{" "}
          <code>quantity</code>:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const [cart, setCart] = useState([]);`}</code>
        </div>
        <h4 className="font-medium">2️⃣ Adding Items</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Add new items to the cart with a default quantity of 1:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const addItem = () => {
  setCart([...cart, { id: cart.length + 1, name: \`Item \${cart.length + 1}\`, quantity: 1 }]);
};`}</code>
        </div>
        <h4 className="font-medium">3️⃣ Incrementing Quantity</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the <code>map</code> function to increment the quantity of the
          item with the given ID:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const incrementQuantity = (id) => {
  setCart(cart.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item));
};`}</code>
        </div>
        <h4 className="font-medium">4️⃣ Removing Items</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Filter the cart to exclude the item with the given ID:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const removeItem = (id) => {
  setCart(cart.filter(item => item.id !== id));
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
    "/ShoppingCart.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/ShoppingCart.js"],
    activeFile: "/ShoppingCart.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
