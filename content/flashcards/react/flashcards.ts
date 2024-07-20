import { Flashcard } from "@/lib/types";

export const reactCards: Flashcard[] = [
  {
    id: "1",
    topic: "React Fundamentals",
    question:
      "What are the differences between functional and class components in React?",
    answer:
      "Class components allow you to use additional features such as local state and lifecycle methods, whereas functional components do not without hooks. With the introduction of hooks in React 16.8, functional components can now work with state and other React features.",
    resources: [
      {
        title: "Hooks at a Glance",
        url: "https://reactjs.org/docs/hooks-intro.html",
      },
      {
        title: "React.Component",
        url: "https://reactjs.org/docs/react-component.html",
      },
      {
        title: "Components and Props",
        url: "https://reactjs.org/docs/components-and-props.html",
      },
    ],
  },
  {
    id: "2",
    topic: "React State Management",
    question: "How would you lift state up in React and why might you do it?",
    answer:
      "Lifting state up involves moving state to the closest common ancestor of the components that need it. This is done so multiple components can share and have access to the same state.",
    resources: [
      {
        title: "State and Lifecycle",
        url: "https://reactjs.org/docs/state-and-lifecycle.html",
      },
    ],
  },
  {
    id: "3",
    topic: "React Lifecycle",
    question: "Can you describe the lifecycle of a React component?",
    answer:
      "A React component lifecycle can be defined in three stages: Mounting (component being inserted into the DOM), Updating (component being re-rendered due to state or props changes), and Unmounting (component being removed from the DOM).",
    resources: [
      {
        title: "React Component Lifecycle",
        url: "https://reactjs.org/docs/react-component.html#the-component-lifecycle",
      },
    ],
  },
  {
    id: "4",
    topic: "React Hooks",
    question: "What is the use of the useEffect hook in React?",
    answer:
      "The useEffect hook is used to perform side effects in functional components, such as data fetching, subscriptions, or manually changing the DOM. It's similar to lifecycle methods like componentDidMount, componentDidUpdate, and componentWillUnmount in class components.",
    resources: [
      {
        title: "Hooks API Reference",
        url: "https://reactjs.org/docs/hooks-reference.html#useeffect",
      },
    ],
  },
  {
    id: "5",
    topic: "React Performance",
    question: "How can you prevent unnecessary re-renders in React?",
    answer:
      "Unnecessary re-renders can be prevented using PureComponent, React.memo for functional components, and shouldComponentUpdate lifecycle method for class components. Additionally, avoiding anonymous functions or objects in render methods can help.",
    resources: [
      {
        title: "Optimizing Performance",
        url: "https://reactjs.org/docs/optimizing-performance.html",
      },
    ],
  },
  {
    id: "6",
    topic: "React Patterns",
    question: "What is a higher-order component in React?",
    answer:
      "A higher-order component (HOC) is a function that takes a component and returns a new component, thereby extending the original component's functionality.",
    resources: [
      {
        title: "Higher-Order Components",
        url: "https://reactjs.org/docs/higher-order-components.html",
      },
    ],
  },
  {
    id: "7",
    topic: "React Data Flow",
    question: "What is the significance of keys in React lists?",
    answer:
      "Keys help React identify which items have changed, are added, or are removed. Keys should be given to the elements inside the array to give the elements a stable identity.",
    resources: [
      {
        title: "Lists and Keys",
        url: "https://reactjs.org/docs/lists-and-keys.html",
      },
    ],
  },
  {
    id: "8",
    topic: "React Context API",
    question: "What is the purpose of the Context API in React?",
    answer:
      "The Context API allows passing data through the component tree without having to pass props down manually at every level. It's useful for sharing data that can be considered “global” for a tree of React components, such as the current authenticated user or theme.",
    resources: [
      {
        title: "Context API",
        url: "https://reactjs.org/docs/context.html",
      },
    ],
  },
  {
    id: "9",
    topic: "React Best Practices",
    question:
      "Why is it not recommended to modify the state directly in React?",
    answer:
      "Direct modification of the state does not trigger a re-render of the component. Instead, the setState() function or useState() hook should be used as they ensure the component reacts to the state change and updates accordingly.",
    resources: [
      {
        title: "State and Lifecycle",
        url: "https://reactjs.org/docs/state-and-lifecycle.html",
      },
    ],
  },
  {
    id: "10",
    topic: "React Testing",
    question: "How would you test a React component?",
    answer:
      "React components can be tested using tools like Jest for unit testing and Enzyme or React Testing Library for component testing. These tests can include snapshot testing, rendering tests, and event simulation.",
    resources: [
      {
        title: "Testing Overview",
        url: "https://reactjs.org/docs/testing.html",
      },
    ],
  },
  {
    id: "11",
    topic: "React Performance",
    question: "What is React.memo and how is it used?",
    answer:
      "React.memo is a higher-order component that memoizes a component, preventing it from re-rendering unless its props have changed. It helps optimize performance by reducing unnecessary renders.",
    resources: [
      {
        title: "React.memo",
        url: "https://reactjs.org/docs/react-api.html#reactmemo",
      },
    ],
  },
  {
    id: "12",
    topic: "React Hooks",
    question: "What is the useState hook and how does it work?",
    answer:
      "The useState hook is a function that lets you add state to functional components. It returns a stateful value and a function to update it.",
    resources: [
      {
        title: "Using the State Hook",
        url: "https://reactjs.org/docs/hooks-state.html",
      },
    ],
  },
  {
    id: "13",
    topic: "React Context API",
    question: "How do you use the Context API to avoid prop drilling?",
    answer:
      "You can create a Context with React.createContext(), wrap your component tree with a Context Provider, and use the useContext hook or Context.Consumer to access the context value in nested components.",
    resources: [
      {
        title: "Context API",
        url: "https://reactjs.org/docs/context.html",
      },
    ],
  },
  {
    id: "14",
    topic: "React Lifecycle",
    question: "What is the purpose of the componentDidMount lifecycle method?",
    answer:
      "The componentDidMount lifecycle method is called after a component is mounted to the DOM. It's commonly used for fetching data, setting up subscriptions, or initiating animations.",
    resources: [
      {
        title: "componentDidMount",
        url: "https://reactjs.org/docs/react-component.html#componentdidmount",
      },
    ],
  },
  {
    id: "15",
    topic: "React Best Practices",
    question: "Why is it important to use keys in React lists?",
    answer:
      "Keys help React identify which items have changed, are added, or are removed. They provide a way to give elements a stable identity, improving performance and preventing bugs.",
    resources: [
      {
        title: "Lists and Keys",
        url: "https://reactjs.org/docs/lists-and-keys.html",
      },
    ],
  },
  {
    id: "16",
    topic: "React Performance",
    question:
      "What are some techniques to optimize React application performance?",
    answer:
      "Techniques include code splitting with React.lazy, memoizing components with React.memo, using the useMemo and useCallback hooks, avoiding inline functions and objects, and using the React Profiler to identify performance bottlenecks.",
    resources: [
      {
        title: "Optimizing Performance",
        url: "https://reactjs.org/docs/optimizing-performance.html",
      },
    ],
  },
  {
    id: "17",
    topic: "React Patterns",
    question: "What is the render props pattern in React?",
    answer:
      "The render props pattern involves passing a function as a prop to a component, allowing you to share logic between components by letting the function return a React element.",
    resources: [
      {
        title: "Render Props",
        url: "https://reactjs.org/docs/render-props.html",
      },
    ],
  },
  {
    id: "18",
    topic: "React Hooks",
    question: "How does the useReducer hook differ from useState?",
    answer:
      "The useReducer hook is an alternative to useState for managing complex state logic. It takes a reducer function and an initial state, returning the current state and a dispatch function to update it.",
    resources: [
      {
        title: "Using the Reducer Hook",
        url: "https://reactjs.org/docs/hooks-reference.html#usereducer",
      },
    ],
  },
  {
    id: "19",
    topic: "React Testing",
    question: "What is snapshot testing in React?",
    answer:
      "Snapshot testing is a technique where a rendered component's output is compared to a saved snapshot. If the output changes unexpectedly, the test will fail, highlighting the change.",
    resources: [
      {
        title: "Snapshot Testing",
        url: "https://jestjs.io/docs/snapshot-testing",
      },
    ],
  },
  {
    id: "20",
    topic: "React Patterns",
    question: "What is the compound component pattern in React?",
    answer:
      "The compound component pattern allows a component to delegate rendering to its children components. It enables more flexible and composable UI designs.",
    resources: [
      {
        title: "Compound Components",
        url: "https://kentcdodds.com/blog/compound-components-with-react-hooks",
      },
    ],
  },
  {
    id: "21",
    topic: "React Data Flow",
    question: "What is the difference between props and state in React?",
    answer:
      "Props are read-only and passed from parent to child components, while state is managed within a component and can change over time.",
    resources: [
      {
        title: "Props vs State",
        url: "https://reactjs.org/docs/faq-state.html",
      },
    ],
  },
  {
    id: "22",
    topic: "React Context API",
    question: "How do you use the useContext hook in React?",
    answer:
      "The useContext hook allows you to access the value of a context directly in functional components, without needing a Context.Consumer.",
    resources: [
      {
        title: "useContext",
        url: "https://reactjs.org/docs/hooks-reference.html#usecontext",
      },
    ],
  },
  {
    id: "23",
    topic: "React Best Practices",
    question: "What are controlled components in React?",
    answer:
      "Controlled components are form elements where the component's state controls their values, making React the single source of truth.",
    resources: [
      {
        title: "Controlled Components",
        url: "https://reactjs.org/docs/forms.html#controlled-components",
      },
    ],
  },
  {
    id: "24",
    topic: "React Performance",
    question:
      "What is code splitting and how does it benefit a React application?",
    answer:
      "Code splitting is a technique to split your code into smaller chunks, which can be loaded on demand. This improves load times and performance by only loading the code needed for the current view.",
    resources: [
      {
        title: "Code Splitting",
        url: "https://reactjs.org/docs/code-splitting.html",
      },
    ],
  },
  {
    id: "25",
    topic: "React Hooks",
    question: "What is the useCallback hook and when would you use it?",
    answer:
      "The useCallback hook returns a memoized callback function that only changes if one of its dependencies changes. It's useful for optimizing performance, especially when passing callbacks to child components.",
    resources: [
      {
        title: "useCallback",
        url: "https://reactjs.org/docs/hooks-reference.html#usecallback",
      },
    ],
  },
  {
    id: "26",
    topic: "React Quirks",
    question:
      "What is the significance of keys in React, and what happens if you use an index as a key?",
    answer:
      "Keys help React identify which items have changed, are added, or are removed. Using indexes as keys can lead to unexpected behavior because React may use the key to keep track of elements across renders.",
    resources: [
      {
        title: "Lists and Keys",
        url: "https://reactjs.org/docs/lists-and-keys.html",
      },
    ],
  },
  {
    id: "27",
    topic: "React Quirks",
    question: "Why might you use React's cloneElement method?",
    answer:
      "React's cloneElement method is used to clone an element and pass additional props to it, which can be useful for adding behavior or data without modifying the original element.",
    resources: [
      {
        title: "cloneElement",
        url: "https://reactjs.org/docs/react-api.html#cloneelement",
      },
    ],
  },
  {
    id: "28",
    topic: "React Quirks",
    question:
      "What is the difference between state and props in React, and why does it matter?",
    answer:
      "Props are used to pass data and event handlers down to child components, while state is used to manage data within a component. Understanding the difference is crucial because props are immutable and state is mutable, affecting how and where you manage data.",
    resources: [
      {
        title: "State and Lifecycle",
        url: "https://reactjs.org/docs/state-and-lifecycle.html",
      },
    ],
  },
  {
    id: "29",
    topic: "React Quirks",
    question: "Why is it important to avoid using index as a key in lists?",
    answer:
      "Using an index as a key can cause issues with state and UI updates because the index does not uniquely identify items across updates, leading to potential bugs and performance issues.",
    resources: [
      {
        title: "Lists and Keys",
        url: "https://reactjs.org/docs/lists-and-keys.html",
      },
    ],
  },
  {
    id: "30",
    topic: "React Quirks",
    question: "How can you avoid prop drilling in React?",
    answer:
      "Prop drilling can be avoided by using the Context API, which allows you to pass data through the component tree without passing props down manually at every level.",
    resources: [
      {
        title: "Context",
        url: "https://reactjs.org/docs/context.html",
      },
    ],
  },
  {
    id: "31",
    topic: "React Quirks",
    question: "What is the purpose of the React.memo function?",
    answer:
      "React.memo is a higher-order component that prevents unnecessary re-renders of functional components by memoizing the result, only re-rendering if props change.",
    resources: [
      {
        title: "React.memo",
        url: "https://reactjs.org/docs/react-api.html#reactmemo",
      },
    ],
  },
  {
    id: "32",
    topic: "React Quirks",
    question:
      "Why should you use useEffect instead of directly manipulating the DOM?",
    answer:
      "useEffect ensures that DOM manipulations are performed after the render is committed to the screen, which prevents inconsistencies and bugs caused by direct DOM manipulation within the render cycle.",
    resources: [
      {
        title: "Using the Effect Hook",
        url: "https://reactjs.org/docs/hooks-effect.html",
      },
    ],
  },
  {
    id: "33",
    topic: "React Quirks",
    question: "What is a common pitfall when using the useEffect hook?",
    answer:
      "A common pitfall is not properly managing dependencies, which can lead to infinite loops or missed updates if dependencies are incorrect or omitted.",
    resources: [
      {
        title: "Using the Effect Hook",
        url: "https://reactjs.org/docs/hooks-effect.html",
      },
    ],
  },
  {
    id: "34",
    topic: "React Quirks",
    question: "How can you optimize a large list of items in React?",
    answer:
      "Using techniques such as windowing (e.g., react-window or react-virtualized) can help optimize rendering by only rendering items that are visible in the viewport, improving performance.",
    resources: [
      {
        title: "Windowing",
        url: "https://reactjs.org/docs/optimizing-performance.html#virtualize-long-lists",
      },
    ],
  },
  {
    id: "35",
    topic: "React Quirks",
    question: "Why is it important to return a cleanup function in useEffect?",
    answer:
      "Returning a cleanup function in useEffect ensures that side effects are properly cleaned up when the component unmounts or before re-running the effect, preventing memory leaks and other issues.",
    resources: [
      {
        title: "Using the Effect Hook",
        url: "https://reactjs.org/docs/hooks-effect.html#example-using-classes",
      },
    ],
  },
  {
    id: "36",
    topic: "React Quirks",
    question: "What is a common mistake when setting state with useState?",
    answer:
      "A common mistake is assuming state updates are synchronous. useState updates are asynchronous, so relying on the current state immediately after calling setState can lead to incorrect or stale data.",
    resources: [
      {
        title: "Using the State Hook",
        url: "https://reactjs.org/docs/hooks-state.html",
      },
    ],
  },
  {
    id: "37",
    topic: "React Quirks",
    question:
      "How can you avoid unnecessary re-renders caused by inline functions?",
    answer:
      "Using useCallback to memoize functions can prevent unnecessary re-renders caused by inline functions being recreated on each render.",
    resources: [
      {
        title: "Using the Callback Hook",
        url: "https://reactjs.org/docs/hooks-reference.html#usecallback",
      },
    ],
  },
  {
    id: "38",
    topic: "React Quirks",
    question: "What is the purpose of the useReducer hook?",
    answer:
      "useReducer is used for managing complex state logic, providing a more structured way to handle state transitions compared to useState, especially when dealing with multiple state variables or complex logic.",
    resources: [
      {
        title: "Using the Reducer Hook",
        url: "https://reactjs.org/docs/hooks-reference.html#usereducer",
      },
    ],
  },
  {
    id: "39",
    topic: "React Quirks",
    question: "What is the significance of the key attribute in React?",
    answer:
      "The key attribute helps React identify which items have changed, are added, or are removed. It is crucial for maintaining the correct state of dynamic lists.",
    resources: [
      {
        title: "Lists and Keys",
        url: "https://reactjs.org/docs/lists-and-keys.html",
      },
    ],
  },
  {
    id: "40",
    topic: "React Quirks",
    question: "Why might you use useImperativeHandle with forwardRef?",
    answer:
      "useImperativeHandle is used with forwardRef to customize the instance value that is exposed to parent components when using refs, enabling more control over component behavior.",
    resources: [
      {
        title: "Using the Imperative Handle Hook",
        url: "https://reactjs.org/docs/hooks-reference.html#useimperativehandle",
      },
    ],
  },
  {
    id: "41",
    topic: "React Quirks",
    question: "What is a common use case for the useLayoutEffect hook?",
    answer:
      "useLayoutEffect is similar to useEffect but runs synchronously after all DOM mutations. It's useful for reading layout from the DOM and synchronously re-rendering before the browser has a chance to paint.",
    resources: [
      {
        title: "Using the Layout Effect Hook",
        url: "https://reactjs.org/docs/hooks-reference.html#uselayouteffect",
      },
    ],
  },
  {
    id: "42",
    topic: "React Quirks",
    question: "How can you handle errors in React components?",
    answer:
      "Errors in React components can be handled using error boundaries, which are components that catch JavaScript errors in their child component tree, log the errors, and display a fallback UI.",
    resources: [
      {
        title: "Error Boundaries",
        url: "https://reactjs.org/docs/error-boundaries.html",
      },
    ],
  },
  {
    id: "43",
    topic: "React Quirks",
    question: "Why should you avoid using forceUpdate?",
    answer:
      "forceUpdate bypasses React's rendering optimization and can lead to performance issues and hard-to-maintain code. It is better to use state updates or props changes to trigger re-renders.",
    resources: [
      {
        title: "forceUpdate",
        url: "https://reactjs.org/docs/react-component.html#forceupdate",
      },
    ],
  },
];
