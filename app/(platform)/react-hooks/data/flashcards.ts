export interface Flashcard {
  id: number;
  question: string;
  answer: string;
  code?: string;
  explanation: string;
  tips: string[];
  resources: Array<{ title: string; url: string }>;
}

export const flashcards: Flashcard[] = [
  {
    id: 1,
    question: "What is the useState hook?",
    answer:
      "useState is a hook that lets you add React state to function components.",
    code: `const [state, setState] = useState(initialState);`,
    explanation:
      "It returns a stateful value and a function to update it. During the initial render, the returned state is the same as the value passed as the first argument (initialState).",
    tips: [
      "Use when you need to manage local state in a function component",
      "Can be used multiple times in a single component for different state variables",
      "The update function can accept a value or a function for computed updates",
    ],
    resources: [
      {
        title: "React Docs: useState",
        url: "https://reactjs.org/docs/hooks-state.html",
      },
      {
        title: "Using the State Hook",
        url: "https://reactjs.org/docs/hooks-state.html",
      },
    ],
  },
  {
    id: 2,
    question: "What is the useEffect hook?",
    answer:
      "useEffect is a hook for performing side effects in function components.",
    code: `useEffect(() => {
    // Side effect code
    return () => {
      // Clean up code (optional)
    };
  }, [dependencies]);`,
    explanation:
      "It serves the same purpose as componentDidMount, componentDidUpdate, and componentWillUnmount in React classes, but unified into a single API.",
    tips: [
      "Use for data fetching, subscriptions, or manually changing the DOM",
      "Effects run after every render by default",
      "The second argument is an array of dependencies that determine when the effect should re-run",
    ],
    resources: [
      {
        title: "React Docs: useEffect",
        url: "https://reactjs.org/docs/hooks-effect.html",
      },
      {
        title: "Using the Effect Hook",
        url: "https://reactjs.org/docs/hooks-effect.html",
      },
    ],
  },
  {
    id: 3,
    question: "What is the useContext hook?",
    answer:
      "useContext is a hook that lets you subscribe to React context without introducing nesting.",
    code: `const value = useContext(MyContext);`,
    explanation:
      "It accepts a context object (the value returned from React.createContext) and returns the current context value for that context.",
    tips: [
      "Useful for sharing data that can be considered 'global' for a tree of React components",
      "Changes to context trigger a re-render of components that use that context",
      "Remember to wrap your component tree with a context provider",
    ],
    resources: [
      {
        title: "React Docs: useContext",
        url: "https://reactjs.org/docs/hooks-reference.html#usecontext",
      },
      {
        title: "Using the Context Hook",
        url: "https://reactjs.org/docs/hooks-reference.html#usecontext",
      },
    ],
  },
  {
    id: 4,
    question: "What is the useReducer hook?",
    answer:
      "useReducer is a hook that lets you manage complex state logic in React components.",
    code: `const [state, dispatch] = useReducer(reducer, initialArg, init);`,
    explanation:
      "It's an alternative to useState, preferred for complex state logic involving multiple sub-values or when the next state depends on the previous one.",
    tips: [
      "Useful for managing state objects with multiple sub-fields",
      "The reducer function should be pure and return the new state",
      "Can be used with useContext for state management in larger apps",
    ],
    resources: [
      {
        title: "React Docs: useReducer",
        url: "https://reactjs.org/docs/hooks-reference.html#usereducer",
      },
      {
        title: "Using the Reducer Hook",
        url: "https://reactjs.org/docs/hooks-reference.html#usereducer",
      },
    ],
  },
  {
    id: 5,
    question: "What is the useCallback hook?",
    answer:
      "useCallback is a hook that returns a memoized version of the callback function that only changes if one of the dependencies has changed.",
    code: `const memoizedCallback = useCallback(
    () => {
      doSomething(a, b);
    },
    [a, b],
  );`,
    explanation:
      "It's useful when passing callbacks to optimized child components that rely on reference equality to prevent unnecessary renders.",
    tips: [
      "Use when you have a callback that you only want to re-create when certain dependencies change",
      "Helps in optimizing performance by avoiding unnecessary re-renders of child components",
      "Always define the dependency array as the second argument",
    ],
    resources: [
      {
        title: "React Docs: useCallback",
        url: "https://reactjs.org/docs/hooks-reference.html#usecallback",
      },
      {
        title: "Using the Callback Hook",
        url: "https://reactjs.org/docs/hooks-reference.html#usecallback",
      },
    ],
  },
  {
    id: 6,
    question: "What is the useMemo hook?",
    answer:
      "useMemo is a hook that returns a memoized value, which only recomputes when one of its dependencies has changed.",
    code: `const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);`,
    explanation:
      "It's used to optimize performance by avoiding expensive calculations on every render when the inputs haven't changed.",
    tips: [
      "Use for expensive computations that you don't want to run on every render",
      "The function passed to useMemo runs during rendering, so don't do anything there that you wouldn't normally do while rendering",
      "If no array is provided, a new value will be computed on every render",
    ],
    resources: [
      {
        title: "React Docs: useMemo",
        url: "https://reactjs.org/docs/hooks-reference.html#usememo",
      },
      {
        title: "Using the Memo Hook",
        url: "https://reactjs.org/docs/hooks-reference.html#usememo",
      },
    ],
  },
  {
    id: 7,
    question: "What is the useRef hook?",
    answer:
      "useRef is a hook that returns a mutable ref object whose .current property is initialized to the passed argument.",
    code: `const refContainer = useRef(initialValue);`,
    explanation:
      "The returned object will persist for the full lifetime of the component. It's commonly used to access DOM elements directly.",
    tips: [
      "Useful for keeping a mutable value that doesn't cause a re-render when updated",
      "Can be used to store a mutable value that persists across renders",
      "Commonly used to access DOM elements",
    ],
    resources: [
      {
        title: "React Docs: useRef",
        url: "https://reactjs.org/docs/hooks-reference.html#useref",
      },
      {
        title: "Using the Ref Hook",
        url: "https://reactjs.org/docs/hooks-reference.html#useref",
      },
    ],
  },
];
