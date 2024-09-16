import { FindTheBugQuestion } from "@/lib/types";

export const findTheBugQuestions: FindTheBugQuestion[] = [
  {
    id: 1,
    topic: "react",
    code: `
  function Counter() {
    const [count, setCount] = useState(0);
  
    const increment = () => {
      setCount(count + 1);
      setCount(count + 1);
    };
  
    return (
      <div>
        <p>Count: {count}</p>
        <button onClick={increment}>
          Increment
        </button>
      </div>
    );
  }`,
    question: "What's the bug in this React counter component?",
    options: [
      "The useState hook is used incorrectly",
      "The increment function is not defined properly",
      "setCount is called twice with the same value",
      "The button's onClick event is not set correctly",
    ],
    correctAnswer: "setCount is called twice with the same value",
    explanation:
      "The bug is that setCount is called twice with the same value of count. In React, state updates are batched for performance reasons. When you call setCount(count + 1) twice in succession, both calls are using the same value of count from the current render. To fix this, you could use the functional form of setState: setCount(prevCount => prevCount + 1) for both calls, which ensures you're working with the most up-to-date state value.",
    incorrectExplanations: {
      "The useState hook is used incorrectly":
        "The useState hook is actually used correctly here. The issue lies in how the state is updated, not in how it's initialized.",
      "The increment function is not defined properly":
        "The increment function is defined correctly as an arrow function. The problem is within the function's implementation.",
      "The button's onClick event is not set correctly":
        "The onClick event is set correctly on the button. The issue is with the state update logic inside the increment function.",
    },
    hint: "Think about how React batches state updates and how you can ensure you're always working with the most recent state.",
    resources: [
      {
        text: "React State Updates",
        url: "https://reactjs.org/docs/state-and-lifecycle.html#state-updates-may-be-asynchronous",
      },
      {
        text: "Using the State Hook",
        url: "https://reactjs.org/docs/hooks-state.html",
      },
    ],
  },
  {
    id: 2,
    topic: "react",
    code: `
  function App() {
    const [items, setItems] = useState([]);
    
    useEffect(() => {
      fetchItems();
    }, [items]);
    
    const fetchItems = async () => {
      const response = await fetch('/api/items');
      const data = await response.json();
      setItems(data);
    };
    
    return <div>{items.length} items loaded</div>;
  }
  `,
    question: "What's the bug in this React component with useEffect?",
    options: [
      "The dependency array is incorrect",
      "fetchItems is not defined properly",
      "setItems should not be used inside useEffect",
      "The useEffect hook is used incorrectly",
    ],
    correctAnswer: "The dependency array is incorrect",
    explanation:
      "The useEffect hook should not have 'items' in its dependency array as it causes an infinite loop. The fetchItems function should be called once when the component mounts. The dependency array should be empty: [].",
    incorrectExplanations: {
      "fetchItems is not defined properly":
        "fetchItems is an async function and is defined correctly.",
      "setItems should not be used inside useEffect":
        "setItems is fine to be used inside useEffect when you receive new data.",
      "The useEffect hook is used incorrectly":
        "useEffect is used correctly, but the dependency array is incorrect.",
    },
    hint: "Consider what happens when the state 'items' changes.",
    resources: [
      {
        text: "Using the Effect Hook",
        url: "https://reactjs.org/docs/hooks-effect.html",
      },
    ],
  },
  {
    id: 3,
    topic: "react",
    code: `
      function Form() {
        const [name, setName] = useState('');
      
        const handleChange = (e) => {
          setName(e.target.value);
        };
      
        return (
          <form>
            <input value={name} onChange={handleChange} />
            <button type="submit" onClick={() => alert(name)}>Submit</button>
          </form>
        );
      }
      `,
    question: "What's the issue with this React form component?",
    options: [
      "The input value is not controlled",
      "The form is missing an onSubmit handler",
      "The button does not submit the form",
      "The useState hook is used incorrectly",
    ],
    correctAnswer: "The form is missing an onSubmit handler",
    explanation:
      "The form should have an onSubmit handler to prevent the default form submission and to handle form logic properly. Currently, clicking the button causes a page reload.",
    incorrectExplanations: {
      "The input value is not controlled":
        "The input value is controlled properly using the 'name' state.",
      "The button does not submit the form":
        "The button does submit the form by default, but the form lacks a handler to prevent its default behavior.",
      "The useState hook is used incorrectly":
        "The useState hook is used correctly here.",
    },
    hint: "Think about what happens when you click the submit button.",
    resources: [
      {
        text: "Forms in React",
        url: "https://reactjs.org/docs/forms.html",
      },
    ],
  },
  {
    id: 4,
    topic: "react",
    code: `
      const UserProfile = ({ user }) => {
        return (
          <div>
            <h1>{user.name}</h1>
            <p>{user.email}</p>
          </div>
        );
      };
      
      function App() {
        return <UserProfile user="John Doe" />;
      }
      `,
    question:
      "What's the problem with the App component rendering UserProfile?",
    options: [
      "The UserProfile component is missing PropTypes",
      "The user prop is passed incorrectly",
      "The UserProfile component should be a class component",
      "The user prop is missing a default value",
    ],
    correctAnswer: "The user prop is passed incorrectly",
    explanation:
      "The 'user' prop is expected to be an object, but a string 'John Doe' is passed. It should be: user={{ name: 'John Doe', email: 'john@example.com' }}.",
    incorrectExplanations: {
      "The UserProfile component is missing PropTypes":
        "PropTypes are optional in React and are not the root cause of the problem.",
      "The UserProfile component should be a class component":
        "Functional components are fine for this use case.",
      "The user prop is missing a default value":
        "Default values are not needed if valid props are passed.",
    },
    hint: "Check the type of the 'user' prop being passed.",
    resources: [
      {
        text: "Props in React",
        url: "https://reactjs.org/docs/components-and-props.html",
      },
    ],
  },
  {
    id: 5,
    topic: "react",
    code: `
      function ItemList({ items }) {
        return (
          <ul>
            {items.map((item, index) => (
              <li key={item.id}>{item.name}</li>
            ))}
          </ul>
        );
      }
      `,
    question: "What could be a potential issue in this React component?",
    options: [
      "Using the 'index' as a key in map",
      "Not using a unique key for each item",
      "The component is missing PropTypes",
      "Items are not properly mapped",
    ],
    correctAnswer: "Not using a unique key for each item",
    explanation:
      "Using a unique key, such as item.id, is recommended. If IDs are not unique, it may cause rendering issues. Using 'index' as a key is not best practice, but it is not the issue here.",
    incorrectExplanations: {
      "Using the 'index' as a key in map":
        "This is generally not recommended, but it isn't causing a specific bug here.",
      "The component is missing PropTypes":
        "PropTypes are not necessary for the component to work correctly.",
      "Items are not properly mapped":
        "Items are mapped correctly in the component.",
    },
    hint: "Think about how keys affect rendering in React.",
    resources: [
      {
        text: "Lists and Keys",
        url: "https://reactjs.org/docs/lists-and-keys.html",
      },
    ],
  },
  {
    id: 6,
    topic: "react",
    code: `
      const [count, setCount] = useState(0);
      
      function increment() {
        setCount(count + 1);
      }
      
      useEffect(() => {
        document.title = 'Count: ' + count;
      }, [increment]);
      
      return (
        <div>
          <button onClick={increment}>Increment</button>
        </div>
      );
      `,
    question: "What's wrong with this code's useEffect dependency?",
    options: [
      "useEffect has an unnecessary dependency",
      "increment is not defined correctly",
      "useState should be outside of the component",
      "The button click handler is incorrect",
    ],
    correctAnswer: "useEffect has an unnecessary dependency",
    explanation:
      "The useEffect dependency array should include 'count', not 'increment'. The 'increment' function doesn't need to be a dependency because it doesn't change between renders.",
    incorrectExplanations: {
      "increment is not defined correctly":
        "The increment function is defined properly.",
      "useState should be outside of the component":
        "useState is used correctly inside the component.",
      "The button click handler is incorrect":
        "The button click handler is correctly assigned to the 'increment' function.",
    },
    hint: "Consider what should trigger useEffect to run.",
    resources: [
      {
        text: "useEffect Hook",
        url: "https://reactjs.org/docs/hooks-effect.html",
      },
    ],
  },
  {
    id: 7,
    topic: "javascript",
    code: `
      function checkEquality(a, b) {
        if (a == b) {
          return 'Equal';
        } else {
          return 'Not Equal';
        }
      }
      
      console.log(checkEquality(0, false));
      `,
    question: "What's the issue with the equality check in this function?",
    options: [
      "The function should use === instead of ==",
      "The function does not handle undefined values",
      "The function does not return the correct string",
      "The console.log is written incorrectly",
    ],
    correctAnswer: "The function should use === instead of ==",
    explanation:
      "Using '==' allows for type coercion, which can lead to unintended equality results. Use '===' to avoid type coercion and ensure strict equality.",
    incorrectExplanations: {
      "The function does not handle undefined values":
        "Handling undefined values is not the issue here.",
      "The function does not return the correct string":
        "The function returns the correct strings based on the condition.",
      "The console.log is written incorrectly":
        "The console.log statement is correctly written.",
    },
    hint: "Consider the difference between == and === in JavaScript.",
    resources: [
      {
        text: "Equality Comparisons",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness",
      },
    ],
  },
  {
    id: 8,
    topic: "javascript",
    code: `
      const arr = [1, 2, 3];
      const newArr = arr.push(4);
      
      console.log(newArr);
      `,
    question: "What is the issue with this code and its output?",
    options: [
      "arr.push returns the new array",
      "The new array is not correctly logged",
      "arr.push modifies the original array",
      "The array is not defined properly",
    ],
    correctAnswer: "arr.push modifies the original array",
    explanation:
      "'arr.push' modifies the original array and returns the new length of the array, not the array itself. Use the spread operator or concat to create a new array.",
    incorrectExplanations: {
      "arr.push returns the new array":
        "arr.push returns the length of the array, not the array itself.",
      "The new array is not correctly logged":
        "The new array is logged correctly, but the value is not as expected.",
      "The array is not defined properly": "The array is defined properly.",
    },
    hint: "Consider what 'arr.push' returns.",
    resources: [
      {
        text: "Array.prototype.push()",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push",
      },
    ],
  },
  {
    id: 9,
    topic: "javascript",
    code: `
      for (var i = 0; i < 3; i++) {
        setTimeout(function() {
          console.log(i);
        }, 1000);
      }
      `,
    question: "What's the output and the issue with this code?",
    options: [
      "0, 1, 2 will be logged",
      "The loop will not execute properly",
      "3, 3, 3 will be logged",
      "The setTimeout is not defined correctly",
    ],
    correctAnswer: "3, 3, 3 will be logged",
    explanation:
      "The issue is that 'var' is function-scoped, so the 'i' in each function created by setTimeout refers to the same 'i' variable, which will be 3 after the loop ends. Using 'let' instead of 'var' fixes this issue.",
    incorrectExplanations: {
      "0, 1, 2 will be logged":
        "This would be the case if 'let' was used instead of 'var'.",
      "The loop will not execute properly":
        "The loop executes as expected, but the scoping causes the issue.",
      "The setTimeout is not defined correctly":
        "setTimeout is used correctly.",
    },
    hint: "Think about JavaScript's scope with 'var' vs. 'let'.",
    resources: [
      {
        text: "setTimeout and Closures",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures",
      },
    ],
  },
  {
    id: 10,
    topic: "javascript",
    code: `
      const myObj = {
        name: "Alice",
        age: 25
      };
      
      Object.freeze(myObj);
      
      myObj.age = 30;
      
      console.log(myObj.age);
      `,
    question: "What happens when you run the code, and why?",
    options: [
      "myObj.age will be 30",
      "An error will be thrown",
      "myObj.age will remain 25",
      "myObj.age will be undefined",
    ],
    correctAnswer: "myObj.age will remain 25",
    explanation:
      "The Object.freeze method makes the object immutable, so any changes to its properties will not take effect.",
    incorrectExplanations: {
      "myObj.age will be 30":
        "Object.freeze prevents the modification of properties.",
      "An error will be thrown":
        "JavaScript does not throw errors when modifying a frozen object in non-strict mode.",
      "myObj.age will be undefined":
        "The property remains defined, but its value cannot be changed.",
    },
    hint: "Think about the effects of Object.freeze on an object.",
    resources: [
      {
        text: "Object.freeze()",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze",
      },
    ],
  },
  {
    id: 11,
    topic: "javascript",
    code: `
      const x = [1, 2, 3];
      const y = x;
      y.push(4);
      
      console.log(x);
      `,
    question: "What does this code output, and why?",
    options: [
      "[1, 2, 3]",
      "[1, 2, 3, 4]",
      "An error will be thrown",
      "undefined",
    ],
    correctAnswer: "[1, 2, 3, 4]",
    explanation:
      "In JavaScript, arrays are reference types. Assigning 'x' to 'y' means both variables reference the same array in memory. Modifying 'y' also affects 'x'.",
    incorrectExplanations: {
      "[1, 2, 3]":
        "This would be the case if arrays were copied by value instead of by reference.",
      "An error will be thrown":
        "There is no error in this code; it's valid JavaScript.",
      undefined: "The array remains defined.",
    },
    hint: "Consider how references work in JavaScript.",
    resources: [
      {
        text: "JavaScript Reference Types",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Data_structures",
      },
    ],
  },
  {
    id: 12,
    topic: "typescript",
    code: `
      function add(a: number, b: string): number {
        return a + b;
      }
      `,
    question: "What's the issue with the TypeScript function signature?",
    options: [
      "The function should return a string",
      "Type mismatch: 'a' is number, but 'b' is string",
      "The function parameters should not have types",
      "The function should use 'any' type",
    ],
    correctAnswer: "Type mismatch: 'a' is number, but 'b' is string",
    explanation:
      "The return type 'number' is incorrect because 'a + b' would result in a string concatenation due to JavaScript's type coercion. Both parameters should be of the same type.",
    incorrectExplanations: {
      "The function should return a string":
        "The issue is not with the return type but with the operation between mismatched types.",
      "The function parameters should not have types":
        "TypeScript is used to define types, so removing types is not a solution.",
      "The function should use 'any' type":
        "'any' defeats the purpose of type safety in TypeScript.",
    },
    hint: "Think about how TypeScript handles type safety.",
    resources: [
      {
        text: "TypeScript Functions",
        url: "https://www.typescriptlang.org/docs/handbook/functions.html",
      },
    ],
  },
  {
    id: 13,
    topic: "typescript",
    code: `
      interface User {
        id: number;
        name: string;
      }
      
      const user: User = {
        id: "123",
        name: "John",
      };
      `,
    question: "What's the problem with this TypeScript code?",
    options: [
      "The interface should not have types",
      "The 'id' property should be a string",
      "The 'id' type does not match the interface",
      "The 'name' property is missing",
    ],
    correctAnswer: "The 'id' type does not match the interface",
    explanation:
      "The 'id' property is expected to be a number as per the interface, but a string is provided. Changing 'id' to a number (e.g., 123) will fix the issue.",
    incorrectExplanations: {
      "The interface should not have types":
        "Interfaces are meant to define types in TypeScript.",
      "The 'id' property should be a string":
        "The 'id' should remain a number to match the interface.",
      "The 'name' property is missing":
        "The 'name' property is present and correct.",
    },
    hint: "Check the type of the 'id' property in both the interface and the object.",
    resources: [
      {
        text: "TypeScript Interfaces",
        url: "https://www.typescriptlang.org/docs/handbook/interfaces.html",
      },
    ],
  },
  {
    id: 14,
    topic: "typescript",
    code: `
      function greet(user: { name: string }) {
        console.log('Hello, ' + user.fullName);
      }
      
      greet({ name: 'Alice' });
      `,
    question: "What's the issue with this TypeScript code?",
    options: [
      "The function parameters are not typed correctly",
      "The object passed to greet is missing a property",
      "TypeScript cannot infer the correct type",
      "There should be a return type",
    ],
    correctAnswer: "The object passed to greet is missing a property",
    explanation:
      "The function tries to access 'user.fullName', which does not exist on the passed object. Use 'user.name' instead.",
    incorrectExplanations: {
      "The function parameters are not typed correctly":
        "The function parameter typing is correct for the given object.",
      "TypeScript cannot infer the correct type":
        "TypeScript infers types correctly if the properties are properly defined.",
      "There should be a return type":
        "A return type is not necessary for this function.",
    },
    hint: "Check what property the function is trying to access.",
    resources: [
      {
        text: "TypeScript Type Annotations",
        url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
      },
    ],
  },
  {
    id: 15,
    topic: "typescript",
    code: `
      function getProperty(obj: any, key: string) {
        return obj[key];
      }
      
      const person = { name: 'Alice', age: 30 };
      console.log(getProperty(person, 'unknown'));
      `,
    question: "What issue could arise with this TypeScript function?",
    options: [
      "TypeScript does not check for valid keys",
      "The function should have a return type",
      "TypeScript does not allow index access",
      "The function parameters are not typed correctly",
    ],
    correctAnswer: "TypeScript does not check for valid keys",
    explanation:
      "The function uses 'any' type for the object, so TypeScript cannot enforce valid key checks. Using generics with keyof would provide better type safety.",
    incorrectExplanations: {
      "The function should have a return type":
        "The function does have a return type, but it's implied.",
      "TypeScript does not allow index access":
        "TypeScript does allow index access, but type safety is compromised.",
      "The function parameters are not typed correctly":
        "The parameters are typed, but the types could be more specific.",
    },
    hint: "Consider what happens if an invalid key is used.",
    resources: [
      {
        text: "TypeScript Generics",
        url: "https://www.typescriptlang.org/docs/handbook/2/generics.html",
      },
    ],
  },
  {
    id: 16,
    topic: "typescript",
    code: `
      let value: unknown = "Hello";
      
      console.log(value.toUpperCase());
      `,
    question: "What's the issue with this TypeScript code?",
    options: [
      "The 'unknown' type cannot be used",
      "TypeScript needs type narrowing to call 'toUpperCase'",
      "The variable 'value' should be of type 'string'",
      "The 'console.log' statement is incorrect",
    ],
    correctAnswer: "TypeScript needs type narrowing to call 'toUpperCase'",
    explanation:
      "The 'unknown' type requires type narrowing or type assertion to ensure it is a string before calling methods specific to strings.",
    incorrectExplanations: {
      "The 'unknown' type cannot be used":
        "'unknown' is a valid type, but it requires type checks before usage.",
      "The variable 'value' should be of type 'string'":
        "The variable can remain 'unknown', but its type should be checked before use.",
      "The 'console.log' statement is incorrect":
        "The 'console.log' statement is correct, but 'value' needs to be narrowed.",
    },
    hint: "TypeScript's 'unknown' type is safer but requires checks.",
    resources: [
      {
        text: "TypeScript Type Narrowing",
        url: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
      },
    ],
  },
  {
    id: 17,
    topic: "html",
    code: `
      <img src="image.jpg" width="500" height="300">
      `,
    question: "What's missing in this HTML image element for accessibility?",
    options: [
      "The 'src' attribute is incorrect",
      "The 'alt' attribute is missing",
      "The 'width' and 'height' attributes are missing",
      "The 'img' tag should be self-closing",
    ],
    correctAnswer: "The 'alt' attribute is missing",
    explanation:
      "The 'alt' attribute provides alternative text for screen readers, improving accessibility. It is essential for describing the content of images.",
    incorrectExplanations: {
      "The 'src' attribute is incorrect":
        "The 'src' attribute is fine as long as it points to a valid image path.",
      "The 'width' and 'height' attributes are missing":
        "The 'width' and 'height' attributes are optional.",
      "The 'img' tag should be self-closing":
        "The 'img' tag is already correctly self-closing.",
    },
    hint: "Think about web accessibility and screen readers.",
    resources: [
      {
        text: "Images in HTML",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img",
      },
    ],
  },
  {
    id: 18,
    topic: "html",
    code: `
      <a href="#">Click here</a>
      `,
    question: "What is a potential problem with this HTML link?",
    options: [
      "The 'href' attribute is missing",
      "The link does not have a title",
      "The 'href' attribute should not use '#'",
      "The link text should be more descriptive",
    ],
    correctAnswer: "The link text should be more descriptive",
    explanation:
      "Link text should be descriptive to help users and assistive technologies understand the link's destination or purpose. 'Click here' is not descriptive.",
    incorrectExplanations: {
      "The 'href' attribute is missing":
        "The 'href' attribute is present, but it points to '#'.",
      "The link does not have a title":
        "A 'title' attribute is optional, and the problem is with the text itself.",
      "The 'href' attribute should not use '#'":
        "Using '#' is not ideal but is not a critical problem.",
    },
    hint: "Think about how screen readers would announce this link.",
    resources: [
      {
        text: "Links in HTML",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a",
      },
    ],
  },
  {
    id: 19,
    topic: "html",
    code: `
      <label>Email: <input type="email"></label>
      `,
    question: "What's missing for this form control to be more accessible?",
    options: [
      "A 'name' attribute on the input",
      "A 'for' attribute on the label",
      "An 'id' attribute on the input",
      "The input type should be 'text'",
    ],
    correctAnswer: "An 'id' attribute on the input",
    explanation:
      "To link the label with the input, an 'id' on the input and a 'for' attribute on the label pointing to that 'id' are needed. This enhances accessibility.",
    incorrectExplanations: {
      "A 'name' attribute on the input":
        "A 'name' attribute is useful for form submissions but not essential for accessibility.",
      "A 'for' attribute on the label":
        "The 'for' attribute is present but needs an 'id' to link to.",
      "The input type should be 'text'":
        "'email' is a valid and preferred type for email fields.",
    },
    hint: "Think about form control accessibility.",
    resources: [
      {
        text: "Form Controls in HTML",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input",
      },
    ],
  },
  {
    id: 20,
    topic: "html",
    code: `
      <button onclick="submitForm()">Submit</button>
      `,
    question: "What's the issue with using inline JavaScript in HTML?",
    options: [
      "Inline JavaScript is always insecure",
      "It can lead to maintainability issues",
      "The 'onclick' attribute is not valid HTML",
      "The button should not have text",
    ],
    correctAnswer: "It can lead to maintainability issues",
    explanation:
      "Using inline JavaScript makes the code harder to maintain, test, and debug. It's better to keep JavaScript separate from HTML.",
    incorrectExplanations: {
      "Inline JavaScript is always insecure":
        "Inline JavaScript is not inherently insecure, but it can lead to vulnerabilities if not handled properly.",
      "The 'onclick' attribute is not valid HTML":
        "'onclick' is valid HTML but not a best practice.",
      "The button should not have text":
        "Buttons should have descriptive text for accessibility.",
    },
    hint: "Consider best practices in separating concerns in web development.",
    resources: [
      {
        text: "Inline JavaScript",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/onclick",
      },
    ],
  },
  {
    id: 21,
    topic: "html",
    code: `
      <div role="button" onclick="doSomething()">Click me</div>
      `,
    question: "What could be a problem with this HTML 'button' implementation?",
    options: [
      "The 'div' element should not have a role",
      "The 'role' attribute is not accessible",
      "The 'div' does not have keyboard accessibility",
      "The 'onclick' should be an 'href' attribute",
    ],
    correctAnswer: "The 'div' does not have keyboard accessibility",
    explanation:
      "Using a 'div' with 'role=button' does not automatically make it keyboard accessible. It lacks 'tabindex' and 'Enter/Space' key handling, which are necessary for accessibility.",
    incorrectExplanations: {
      "The 'div' element should not have a role":
        "'role=button' is fine, but it needs proper keyboard support.",
      "The 'role' attribute is not accessible":
        "'role' attributes are used to improve accessibility.",
      "The 'onclick' should be an 'href' attribute":
        "This would be true for links, not buttons.",
    },
    hint: "Think about how a user navigates using a keyboard.",
    resources: [
      {
        text: "ARIA Roles and Accessibility",
        url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/button_role",
      },
    ],
  },
  {
    id: 22,
    topic: "css",
    code: `
      .container {
        display: flex;
      }
      
      .item {
        margin: auto;
      }
      `,
    question:
      "What is the effect of using 'margin: auto' in this flexbox container?",
    options: [
      "It centers the flex items horizontally and vertically",
      "It only centers the flex items horizontally",
      "It creates a margin around all items",
      "It aligns items to the left",
    ],
    correctAnswer: "It centers the flex items horizontally and vertically",
    explanation:
      "Using 'margin: auto' in a flex container centers the item both horizontally and vertically.",
    incorrectExplanations: {
      "It only centers the flex items horizontally":
        "It centers both horizontally and vertically.",
      "It creates a margin around all items":
        "It does not create a margin around all items; it centers them.",
      "It aligns items to the left":
        "This would require 'justify-content: flex-start'.",
    },
    hint: "Think about how 'margin: auto' works within flexbox.",
    resources: [
      {
        text: "CSS Flexbox",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Flexible_Box_Layout/Basic_Concepts_of_Flexbox",
      },
    ],
  },
  {
    id: 23,
    topic: "css",
    code: `
      .box {
        width: 100px;
        height: 100px;
        padding: 20px;
        border: 5px solid black;
      }
      `,
    question: "What is the total size of the '.box' element?",
    options: [
      "100px by 100px",
      "150px by 150px",
      "140px by 140px",
      "170px by 170px",
    ],
    correctAnswer: "170px by 170px",
    explanation:
      "The total size includes padding and border: 100px + 20px * 2 (padding) + 5px * 2 (border) = 170px.",
    incorrectExplanations: {
      "100px by 100px": "This does not account for padding and border.",
      "150px by 150px": "This only accounts for padding, not border.",
      "140px by 140px": "This calculation is incorrect.",
    },
    hint: "Consider the box model in CSS.",
    resources: [
      {
        text: "CSS Box Model",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/box_model",
      },
    ],
  },
  {
    id: 24,
    topic: "css",
    code: `
      .text {
        font-size: 16px;
      }
      
      .text p {
        font-size: 1.5em;
      }
      `,
    question:
      "What is the computed font size of the 'p' element inside '.text'?",
    options: ["16px", "24px", "1.5em", "20px"],
    correctAnswer: "24px",
    explanation:
      "'1.5em' means 1.5 times the font size of the parent. Since the parent font size is 16px, 1.5em equals 24px.",
    incorrectExplanations: {
      "16px": "This would be the font size without any scaling applied.",
      "1.5em": "This is a relative size, not the computed size.",
      "20px": "This calculation is incorrect.",
    },
    hint: "Think about what 'em' units mean relative to the parent element.",
    resources: [
      {
        text: "CSS Font Size",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/font-size",
      },
    ],
  },
  {
    id: 25,
    topic: "css",
    code: `
      .header {
        position: fixed;
        width: 100%;
        top: 0;
      }
      
      .content {
        margin-top: 50px;
      }
      `,
    question: "What is the problem with this CSS layout for a fixed header?",
    options: [
      "The header will overlap the content",
      "The header width will not be 100%",
      "The content will not have a margin",
      "The header will not be fixed",
    ],
    correctAnswer: "The header will overlap the content",
    explanation:
      "A fixed header will overlap the content. Setting 'margin-top' to the header's height or using padding is necessary to avoid overlap.",
    incorrectExplanations: {
      "The header width will not be 100%":
        "The header width will be 100% as defined.",
      "The content will not have a margin":
        "The margin is defined, but the overlap is the issue.",
      "The header will not be fixed": "The header is fixed as intended.",
    },
    hint: "Think about how elements behave with 'position: fixed'.",
    resources: [
      {
        text: "CSS Positioning",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/position",
      },
    ],
  },
  {
    id: 26,
    topic: "css",
    code: `
      .box {
        display: grid;
        grid-template-columns: 1fr 2fr;
      }
      `,
    question: "What does '1fr 2fr' mean in this grid layout?",
    options: [
      "Two columns with the first column taking twice the space",
      "Two columns with the second column taking twice the space",
      "Two columns with equal width",
      "One column layout with 1fr gap",
    ],
    correctAnswer: "Two columns with the second column taking twice the space",
    explanation:
      "'1fr 2fr' means the grid has two columns where the second column takes twice the space of the first column.",
    incorrectExplanations: {
      "Two columns with the first column taking twice the space":
        "This would be true if the values were reversed.",
      "Two columns with equal width": "The values define different widths.",
      "One column layout with 1fr gap":
        "This does not relate to the grid layout specified.",
    },
    hint: "Consider how 'fr' units work in CSS Grid.",
    resources: [
      {
        text: "CSS Grid Layout",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout",
      },
    ],
  },
];
