import { Flashcardv2 } from "@/lib/types";

export const reactFlashcards: Flashcardv2[] = [
  {
    id: 1,
    question: "What is JSX?",
    answer:
      "JSX is a syntax extension for JavaScript that allows you to write HTML-like code within JavaScript.",
    code: `const element = (
  <div className="greeting">
    <h1>Hello, {formatName(user)}</h1>
  </div>
);`,
    explanation:
      "JSX combines JavaScript with HTML-like syntax, making it easier to write and understand React components. It gets transformed into regular JavaScript at build time.",
    tips: [
      "Use className instead of class",
      "Expressions go inside curly braces {}",
      "Must return a single root element",
    ],
    resources: [
      {
        title: "React Docs: JSX",
        url: "https://react.dev/learn/writing-markup-with-jsx",
      },
    ],
  },
  {
    id: 2,
    question: "What are React components?",
    answer:
      "Components are reusable, self-contained pieces of UI that can accept inputs (props) and return React elements.",
    code: `// Function Component
function Welcome(props) {
  return <h1>Hello, {props.name}</h1>;
}

// Class Component
class Welcome extends React.Component {
  render() {
    return <h1>Hello, {this.props.name}</h1>;
  }
}`,
    explanation:
      "Components let you split the UI into independent, reusable pieces. They can be defined as functions or classes.",
    tips: [
      "Use function components with hooks for modern React",
      "Keep components focused and single-purpose",
      "Start component names with capital letters",
    ],
    resources: [
      {
        title: "React Docs: Components",
        url: "https://react.dev/learn/your-first-component",
      },
    ],
  },
  {
    id: 3,
    question: "What are props in React?",
    answer:
      "Props are inputs that components receive from their parent component. They are read-only and help make components reusable.",
    code: `function UserCard(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>Age: {props.age}</p>
    </div>
  );
}

<UserCard name="John" age={25} />`,
    explanation:
      "Props allow parent components to pass data to child components. They are immutable and help maintain one-way data flow.",
    tips: [
      "Props are read-only",
      "Can pass any JavaScript value",
      "Use destructuring for cleaner code",
    ],
    resources: [
      {
        title: "React Docs: Props",
        url: "https://react.dev/learn/passing-props-to-a-component",
      },
    ],
  },
  {
    id: 4,
    question: "What is state in React?",
    answer:
      "State is a component's internal data that can change over time and triggers re-rendering when modified.",
    code: `function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}`,
    explanation:
      "State allows components to keep track of changing data. When state updates, React re-renders the component.",
    tips: [
      "Use useState hook in function components",
      "Never modify state directly",
      "State updates may be asynchronous",
    ],
    resources: [
      {
        title: "React Docs: State",
        url: "https://react.dev/learn/state-a-components-memory",
      },
    ],
  },
  {
    id: 5,
    question: "What is the Virtual DOM?",
    answer:
      "The Virtual DOM is a lightweight copy of the actual DOM that React uses to optimize rendering performance.",
    code: `// React handles Virtual DOM internally
function App() {
  return (
    <div>
      {/* Changes here first update Virtual DOM */}
      <h1>Hello World</h1>
    </div>
  );
}`,
    explanation:
      "React creates a virtual representation of UI, compares it with previous versions, and updates the real DOM only where necessary.",
    tips: [
      "Helps minimize actual DOM manipulation",
      "Handles updates efficiently",
      "Developers don't interact with it directly",
    ],
    resources: [
      {
        title: "React Docs: Virtual DOM",
        url: "https://react.dev/learn/render-and-commit",
      },
    ],
  },
  {
    id: 6,
    question: "What are controlled components?",
    answer:
      "Controlled components are form elements whose values are controlled by React state.",
    code: `function Form() {
  const [value, setValue] = useState('');

  return (
    <input
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}`,
    explanation:
      "In controlled components, form data is handled by React state, making it the 'single source of truth' for the input value.",
    tips: [
      "Use for form validation",
      "Provides more control over form behavior",
      "Makes it easier to implement features like instant validation",
    ],
    resources: [
      {
        title: "React Docs: Forms",
        url: "https://react.dev/reference/react-dom/components/input",
      },
    ],
  },
  {
    id: 7,
    question: "What is prop drilling and how can it be avoided?",
    answer:
      "Prop drilling occurs when props need to be passed through multiple components that don't need the data but only pass it down.",
    code: `// Prop Drilling
function GrandParent({ data }) {
  return <Parent data={data} />;
}

// Solution using Context
const DataContext = React.createContext();

function GrandParent({ data }) {
  return (
    <DataContext.Provider value={data}>
      <Parent />
    </DataContext.Provider>
  );
}`,
    explanation:
      "Prop drilling can make code harder to maintain. It can be avoided using Context, Redux, or other state management solutions.",
    tips: [
      "Use Context for global state",
      "Consider state management libraries",
      "Restructure components to minimize nesting",
    ],
    resources: [
      {
        title: "React Docs: Context",
        url: "https://react.dev/learn/passing-data-deeply-with-context",
      },
    ],
  },
  {
    id: 8,
    question: "What are React fragments?",
    answer:
      "Fragments let you group multiple children elements without adding extra nodes to the DOM.",
    code: `// Using Fragment
function List() {
  return (
    <>
      <li>Item 1</li>
      <li>Item 2</li>
    </>
  );
}

// Long syntax with key
<React.Fragment key="key">
  <li>Item 1</li>
  <li>Item 2</li>
</React.Fragment>`,
    explanation:
      "Fragments solve the common pattern of needing to return multiple elements without wrapping them in a parent div.",
    tips: [
      "Use <></> shorthand when possible",
      "Use <React.Fragment> when keys are needed",
      "Helps keep DOM clean",
    ],
    resources: [
      {
        title: "React Docs: Fragments",
        url: "https://react.dev/reference/react/Fragment",
      },
    ],
  },
  {
    id: 9,
    question: "What is React.memo?",
    answer:
      "React.memo is a higher-order component that can wrap function components to prevent unnecessary re-renders.",
    code: `const MyComponent = React.memo(function MyComponent(props) {
  return <div>{props.value}</div>;
}, (prevProps, nextProps) => {
  return prevProps.value === nextProps.value;
});`,
    explanation:
      "React.memo performs a shallow comparison of props and only re-renders if props have changed, optimizing performance.",
    tips: [
      "Use for expensive computations",
      "Can provide custom comparison function",
      "Don't overuse - React is already fast",
    ],
    resources: [
      {
        title: "React Docs: memo",
        url: "https://react.dev/reference/react/memo",
      },
    ],
  },
  {
    id: 10,
    question: "What are Error Boundaries in React?",
    answer:
      "Error Boundaries are components that catch JavaScript errors in their child component tree and display fallback UI.",
    code: `class ErrorBoundary extends React.Component {
  state = { hasError: false };
  
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  
  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong.</h1>;
    }
    return this.props.children;
  }
}`,
    explanation:
      "Error boundaries prevent the entire app from crashing when an error occurs in a component tree.",
    tips: [
      "Must be class components",
      "Use for graceful error handling",
      "Can't catch errors in event handlers",
    ],
    resources: [
      {
        title: "React Docs: Error Boundaries",
        url: "https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary",
      },
    ],
  },
  {
    id: 11,
    question: "What is React Suspense?",
    answer:
      "Suspense lets you specify loading states for components that need to wait for something (like data or code).",
    code: `import { Suspense } from 'react';

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <SomeComponent />
    </Suspense>
  );
}`,
    explanation:
      "Suspense provides a way to handle loading states declaratively and can be used for code-splitting and data fetching.",
    tips: [
      "Use for lazy loading components",
      "Can nest multiple Suspense components",
      "Helps improve user experience",
    ],
    resources: [
      {
        title: "React Docs: Suspense",
        url: "https://react.dev/reference/react/Suspense",
      },
    ],
  },
  {
    id: 12,
    question: "What is the useCallback hook?",
    answer:
      "useCallback returns a memoized version of a callback that only changes if its dependencies change.",
    code: `const memoizedCallback = useCallback(
  () => {
    doSomething(a, b);
  },
  [a, b],
);`,
    explanation:
      "useCallback is useful when passing callbacks to optimized child components that rely on reference equality to prevent unnecessary renders.",
    tips: [
      "Use with React.memo for optimization",
      "Only needed for performance optimization",
      "Consider if memoization is necessary",
    ],
    resources: [
      {
        title: "React Docs: useCallback",
        url: "https://react.dev/reference/react/useCallback",
      },
    ],
  },
  {
    id: 13,
    question: "What are React portals?",
    answer:
      "Portals provide a way to render children into a DOM node that exists outside the parent component's DOM hierarchy.",
    code: `import { createPortal } from 'react-dom';

function Modal({ children }) {
  return createPortal(
    children,
    document.getElementById('modal-root')
  );
}`,
    explanation:
      "Portals are useful for components like modals, tooltips, or floating menus that need to break out of their container's DOM hierarchy.",
    tips: [
      "Useful for modals and overlays",
      "Events still bubble up normally",
      "Maintains React context",
    ],
    resources: [
      {
        title: "React Docs: Portals",
        url: "https://react.dev/reference/react-dom/createPortal",
      },
    ],
  },
  {
    id: 14,
    question: "What is the StrictMode component in React?",
    answer:
      "StrictMode is a development mode only component that helps identify potential problems in an application.",
    code: `import { StrictMode } from 'react';

function App() {
  return (
    <StrictMode>
      <div>
        <ComponentOne />
        <ComponentTwo />
      </div>
    </StrictMode>
  );
}`,
    explanation:
      "StrictMode performs additional checks and warnings for its descendants, helping developers identify problems early.",
    tips: [
      "Only runs in development",
      "Helps find common bugs",
      "No impact on production build",
    ],
    resources: [
      {
        title: "React Docs: StrictMode",
        url: "https://react.dev/reference/react/StrictMode",
      },
    ],
  },
  {
    id: 15,
    question: "What are React keys and why are they important?",
    answer:
      "Keys are special attributes that help React identify which items have changed, been added, or been removed in lists.",
    code: `function List({ items }) {
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>{item.text}</li>
      ))}
    </ul>
  );
}`,
    explanation:
      "Keys help React optimize rendering of dynamic lists by providing a stable identity to elements.",
    tips: [
      "Must be unique among siblings",
      "Don't use array index as key",
      "Help maintain component state",
    ],
    resources: [
      {
        title: "React Docs: Lists and Keys",
        url: "https://react.dev/learn/rendering-lists",
      },
    ],
  },
  {
    id: 16,
    question: "What is React Context?",
    answer:
      "Context provides a way to pass data through the component tree without having to pass props manually at every level.",
    code: `const ThemeContext = React.createContext('light');

function App() {
  return (
    <ThemeContext.Provider value="dark">
      <ThemedButton />
    </ThemeContext.Provider>
  );
}

function ThemedButton() {
  const theme = useContext(ThemeContext);
  return <button className={theme}>Themed Button</button>;
}`,
    explanation:
      "Context is designed to share data that can be considered 'global' for a tree of React components.",
    tips: [
      "Use for global themes, user data, etc.",
      "Can be nested and overridden",
      "Consider performance implications",
    ],
    resources: [
      {
        title: "React Docs: Context",
        url: "https://react.dev/learn/passing-data-deeply-with-context",
      },
    ],
  },
  {
    id: 17,
    question: "What is code splitting in React?",
    answer:
      "Code splitting is the practice of splitting your code into small chunks and loading them on demand.",
    code: `const OtherComponent = React.lazy(() => 
  import('./OtherComponent')
);

function MyComponent() {
  return (
    <Suspense fallback={<Loading />}>
      <OtherComponent />
    </Suspense>
  );
}`,
    explanation:
      "Code splitting helps improve performance by loading only the code that's needed for the current page or feature.",
    tips: [
      "Use with React.lazy for components",
      "Combine with Suspense",
      "Split at route level",
    ],
    resources: [
      {
        title: "React Docs: Code Splitting",
        url: "https://react.dev/reference/react/lazy",
      },
    ],
  },
  {
    id: 18,
    question: "What are render props?",
    answer:
      "Render props is a technique for sharing code between components using a prop whose value is a function.",
    code: `class Mouse extends React.Component {
  state = { x: 0, y: 0 };
  
  handleMouseMove = (event) => {
    this.setState({
      x: event.clientX,
      y: event.clientY
    });
  };
  
  render() {
    return (
      <div onMouseMove={this.handleMouseMove}>
        {this.props.render(this.state)}
      </div>
    );
  }
}

<Mouse render={({ x, y }) => (
  <h1>Mouse position: {x}, {y}</h1>
)}/>`,
    explanation:
      "Render props allow components to share functionality by passing a function that returns a React element.",
    tips: [
      "Alternative to higher-order components",
      "Provides flexibility in rendering",
      "Can use children prop instead",
    ],
    resources: [
      {
        title: "React Docs: Render Props",
        url: "https://react.dev/reference/react/Component#render",
      },
    ],
  },
  {
    id: 19,
    question: "What are Higher-Order Components (HOCs)?",
    answer:
      "A Higher-Order Component is a function that takes a component and returns a new component with additional props or behavior.",
    code: `function withSubscription(WrappedComponent) {
  return function(props) {
    const [data, setData] = useState(null);
    
    useEffect(() => {
      // Subscribe to data source
      return () => {
        // Cleanup subscription
      };
    }, []);
    
    return (
      <WrappedComponent data={data} {...props} />
    );
  }
}

const EnhancedComponent = withSubscription(MyComponent);`,
    explanation:
      "HOCs are a pattern for reusing component logic. They wrap a component to add functionality.",
    tips: [
      "Don't mutate the original component",
      "Pass unrelated props through",
      "Compose multiple HOCs",
    ],
    resources: [
      {
        title: "React Docs: Higher-Order Components",
        url: "https://legacy.reactjs.org/docs/higher-order-components.html",
      },
    ],
  },
  {
    id: 20,
    question: "What is the React component lifecycle?",
    answer:
      "The component lifecycle consists of mounting, updating, and unmounting phases, each with its own lifecycle methods.",
    code: `class Example extends React.Component {
  componentDidMount() {
    // After component is mounted
  }
  
  componentDidUpdate(prevProps, prevState) {
    // After component updates
  }
  
  componentWillUnmount() {
    // Before component is removed
  }
  
  render() {
    return <div>Example</div>;
  }
}`,
    explanation:
      "Lifecycle methods provide hooks to run code at specific points in a component's life. In modern React, useEffect often replaces lifecycle methods.",
    tips: [
      "Use useEffect in function components",
      "Clean up subscriptions in componentWillUnmount",
      "Avoid componentWillMount",
    ],
    resources: [
      {
        title: "React Docs: Lifecycle of Reactive Effects",
        url: "https://react.dev/learn/lifecycle-of-reactive-effects",
      },
    ],
  },
];
