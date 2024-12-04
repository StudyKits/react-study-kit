import { Flashcardv2 } from "@/lib/types";

export const reactHooksFlashcards: Flashcardv2[] = [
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
  {
    id: 8,
    question: "What is the useLayoutEffect hook?",
    answer:
      "useLayoutEffect is a version of useEffect that fires synchronously after all DOM mutations.",
    code: `useLayoutEffect(() => {
    // DOM mutation/measurements
    return () => {
      // cleanup
    };
  }, [dependencies]);`,
    explanation:
      "It's similar to useEffect, but it fires synchronously before the browser repaints the screen. Use this to read layout from the DOM and synchronously re-render.",
    tips: [
      "Use when you need to make DOM measurements or mutations that should be synchronous",
      "Runs synchronously immediately after React has performed all DOM mutations",
      "Prefer useEffect when possible, as useLayoutEffect can impact performance",
    ],
    resources: [
      {
        title: "React Docs: useLayoutEffect",
        url: "https://react.dev/reference/react/useLayoutEffect",
      },
    ],
  },
  {
    id: 9,
    question: "What is the useImperativeHandle hook?",
    answer:
      "useImperativeHandle customizes the instance value that is exposed to parent components when using ref.",
    code: `useImperativeHandle(ref, () => ({
    // Methods/properties to expose
    focus: () => inputRef.current.focus(),
    reset: () => inputRef.current.value = ''
  }), []);`,
    explanation:
      "It lets you customize what instance value is exposed when using refs. Should be used with forwardRef to expose specific methods to parent components.",
    tips: [
      "Use when you need to customize what is exposed through a ref",
      "Helps maintain encapsulation by exposing only necessary methods",
      "Must be used in conjunction with forwardRef",
    ],
    resources: [
      {
        title: "React Docs: useImperativeHandle",
        url: "https://react.dev/reference/react/useImperativeHandle",
      },
    ],
  },
  {
    id: 10,
    question: "What is the useDebugValue hook?",
    answer:
      "useDebugValue is a hook that lets you display a label for custom hooks in React DevTools.",
    code: `function useCustomHook() {
    const [value, setValue] = useState('');
    useDebugValue(value, value => \`Current: \${value}\`);
    return [value, setValue];
  }`,
    explanation:
      "It helps developers debug custom hooks by adding a label that appears in React DevTools. The second argument is an optional formatting function.",
    tips: [
      "Only use in custom hooks, not regular components",
      "The formatting function is optional and can help avoid expensive formatting operations",
      "Useful for debugging complex custom hooks in development",
    ],
    resources: [
      {
        title: "React Docs: useDebugValue",
        url: "https://react.dev/reference/react/useDebugValue",
      },
    ],
  },
  {
    id: 11,
    question: "What is the useDeferredValue hook?",
    answer:
      "useDeferredValue accepts a value and returns a deferred version of that value that can lag behind the current value.",
    code: `const deferredValue = useDeferredValue(value);`,
    explanation:
      "It's useful for deferring updates to a non-urgent part of the UI, similar to debouncing or throttling but integrated into React's rendering mechanism.",
    tips: [
      "Use to prevent expensive re-renders from blocking the UI",
      "Helpful for optimizing performance in search interfaces or large lists",
      "Works with Suspense and concurrent features",
    ],
    resources: [
      {
        title: "React Docs: useDeferredValue",
        url: "https://react.dev/reference/react/useDeferredValue",
      },
    ],
  },
  {
    id: 12,
    question: "What is the useTransition hook?",
    answer:
      "useTransition is a hook that lets you mark state updates as non-urgent transitions.",
    code: `const [isPending, startTransition] = useTransition();
  startTransition(() => {
    setCount(count + 1);
  });`,
    explanation:
      "It allows you to mark certain state updates as transitions, which can be interrupted by more urgent updates, helping maintain UI responsiveness.",
    tips: [
      "Use for non-urgent state updates that might cause a significant UI change",
      "The isPending boolean indicates if a transition is active",
      "Helps maintain responsiveness during heavy updates",
    ],
    resources: [
      {
        title: "React Docs: useTransition",
        url: "https://react.dev/reference/react/useTransition",
      },
    ],
  },
  {
    id: 13,
    question: "What is the useSyncExternalStore hook?",
    answer:
      "useSyncExternalStore is a hook for subscribing to external data sources in a way that's compatible with concurrent rendering.",
    code: `const value = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );`,
    explanation:
      "It's designed for libraries that need to integrate external state management with React's concurrent features, ensuring consistency during concurrent renders.",
    tips: [
      "Use when integrating with external state management systems",
      "Ensures consistency with concurrent rendering features",
      "Provides a way to handle server-side rendering through getServerSnapshot",
    ],
    resources: [
      {
        title: "React Docs: useSyncExternalStore",
        url: "https://react.dev/reference/react/useSyncExternalStore",
      },
    ],
  },
  {
    id: 14,
    question: "What is the useId hook?",
    answer:
      "useId is a hook for generating unique IDs that are stable across the server and client.",
    code: `const id = useId();
  // Usage: <label htmlFor={id}>Name</label>
  //        <input id={id} />`,
    explanation:
      "It generates a unique identifier that's consistent across server and client rendering, useful for accessibility attributes and other cases where stable IDs are needed.",
    tips: [
      "Use for generating IDs for accessibility attributes",
      "Ensures consistency between server and client rendering",
      "Don't use for generating keys in lists (use array index or unique IDs instead)",
    ],
    resources: [
      {
        title: "React Docs: useId",
        url: "https://react.dev/reference/react/useId",
      },
    ],
  },
  {
    id: 15,
    question: "What is a custom hook in React?",
    answer:
      "Custom hooks are JavaScript functions that start with 'use' and can call other hooks, allowing you to extract component logic into reusable functions.",
    code: `function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  });

  useEffect(() => {
    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return size;
}

// Usage
function App() {
  const { width, height } = useWindowSize();
  return <div>Window size: {width} x {height}</div>;
}`,
    explanation:
      "Custom hooks let you extract component logic into reusable functions, sharing stateful logic between components without changing their structure.",
    tips: [
      "Must start with 'use' prefix",
      "Can call other hooks",
      "Can return any value",
    ],
    resources: [
      {
        title: "React Docs: Custom Hooks",
        url: "https://react.dev/learn/reusing-logic-with-custom-hooks",
      },
    ],
  },
  {
    id: 16,
    question: "What is useImperativeHandle with forwardRef?",
    answer:
      "useImperativeHandle customizes the instance value exposed to parent components when using ref, while forwardRef passes refs through components.",
    code: `const FancyInput = forwardRef((props, ref) => {
  const inputRef = useRef();
  
  useImperativeHandle(ref, () => ({
    focus: () => {
      inputRef.current.focus();
    },
    getValue: () => {
      return inputRef.current.value;
    }
  }));

  return <input ref={inputRef} />;
});

// Parent component
function Parent() {
  const fancyInputRef = useRef();
  
  const handleClick = () => {
    fancyInputRef.current.focus();
    console.log(fancyInputRef.current.getValue());
  };

  return <FancyInput ref={fancyInputRef} />;
}`,
    explanation:
      "This combination allows you to customize what is exposed through a ref, giving you fine-grained control over the component's imperative API.",
    tips: [
      "Use to limit exposed functionality",
      "Combine with forwardRef",
      "Helps maintain encapsulation",
    ],
    resources: [
      {
        title: "React Docs: useImperativeHandle",
        url: "https://react.dev/reference/react/useImperativeHandle",
      },
    ],
  },
  {
    id: 17,
    question: "What is useInsertionEffect?",
    answer:
      "useInsertionEffect is a version of useEffect that fires before any DOM mutations, specifically designed for CSS-in-JS libraries.",
    code: `function useCSS(rule) {
  useInsertionEffect(() => {
    if (!styleSheet) {
      styleSheet = document.createElement('style');
      document.head.appendChild(styleSheet);
    }
    styleSheet.textContent += rule;
    
    return () => {
      // Cleanup
      styleSheet.textContent = 
        styleSheet.textContent.replace(rule, '');
    };
  }, [rule]);
}

// Usage
function Component() {
  useCSS(\`.my-class { color: blue; }\`);
  return <div className="my-class">Styled text</div>;
}`,
    explanation:
      "This hook is specifically for CSS-in-JS library authors and runs before DOM mutations to avoid layout thrashing.",
    tips: [
      "Use only for CSS-in-JS libraries",
      "Runs before all DOM mutations",
      "No access to refs",
    ],
    resources: [
      {
        title: "React Docs: useInsertionEffect",
        url: "https://react.dev/reference/react/useInsertionEffect",
      },
    ],
  },
  {
    id: 18,
    question: "What is useOptimistic?",
    answer:
      "useOptimistic is a hook that lets you optimistically update the UI before an async operation completes.",
    code: `function TodoList() {
  const [todos, setTodos] = useState([]);
  const [optimisticTodos, addOptimistic] = useOptimistic(
    todos,
    (state, newTodo) => [...state, newTodo]
  );

  async function addTodo(text) {
    addOptimistic({ id: 'temp', text });
    await submitTodo(text);
    setTodos(await fetchTodos());
  }

  return (
    <ul>
      {optimisticTodos.map(todo => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}`,
    explanation:
      "This hook helps create responsive UIs by showing optimistic updates immediately while waiting for server responses.",
    tips: [
      "Use for immediate UI feedback",
      "Handle rollbacks gracefully",
      "Combine with error boundaries",
    ],
    resources: [
      {
        title: "React Docs: useOptimistic",
        url: "https://react.dev/reference/react/useOptimistic",
      },
    ],
  },
  {
    id: 19,
    question: "What is useFormStatus?",
    answer:
      "useFormStatus provides form submission status information within form actions.",
    code: `function SubmitButton() {
  const { pending, data, method } = useFormStatus();
  
  return (
    <button 
      disabled={pending}
      type="submit"
    >
      {pending ? 'Submitting...' : 'Submit'}
    </button>
  );
}

function Form() {
  return (
    <form action={async (formData) => {
      await submitForm(formData);
    }}>
      <input name="email" />
      <SubmitButton />
    </form>
  );
}`,
    explanation:
      "This hook helps manage form submission states and provides a way to show loading states and handle form interactions.",
    tips: [
      "Must be used within a form",
      "Provides submission status",
      "Useful for loading states",
    ],
    resources: [
      {
        title: "React Docs: useFormStatus",
        url: "https://react.dev/reference/react-dom/hooks/useFormStatus",
      },
    ],
  },
  {
    id: 20,
    question: "What is useFormState?",
    answer:
      "useFormState is a hook that helps manage form state and handle form actions with server functions.",
    code: `async function serverAction(prevState, formData) {
  const newTodo = formData.get('todo');
  if (!newTodo) {
    return { error: 'Todo required' };
  }
  await saveTodo(newTodo);
  return { success: true };
}

function TodoForm() {
  const [state, formAction] = useFormState(serverAction, {
    error: null,
    success: false
  });

  return (
    <form action={formAction}>
      <input name="todo" />
      {state.error && <p>{state.error}</p>}
      {state.success && <p>Todo added!</p>}
      <button type="submit">Add Todo</button>
    </form>
  );
}`,
    explanation:
      "This hook manages form state and integrates with server actions, providing a way to handle form submissions with server-side validation.",
    tips: [
      "Combines client and server state",
      "Handles form validation",
      "Provides progressive enhancement",
    ],
    resources: [
      {
        title: "React Docs: useFormState",
        url: "https://react.dev/reference/react-dom/hooks/useFormState",
      },
    ],
  },
];
