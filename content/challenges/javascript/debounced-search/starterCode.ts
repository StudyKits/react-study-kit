import { ChallengeConfiguration } from "@/lib/types";

const starterCode = `export default function debounce(func, delay) {
  // Implement debounce logic here
  // Hint: You'll need to return a function that delays the call to 'func'
}

// Example of how to use the debounce function
const search = (query) => {
  console.log("Searching for:", query);
};

const debouncedSearch = debounce(search, 300);

// Descriptive console log to test debounce
console.log("Typing 'a'");
debouncedSearch('a');
console.log("Typing 'ab'");
debouncedSearch('ab');
console.log("Typing 'abc'");
debouncedSearch('abc');
`;

const testCode = `import debounce from './index';

jest.useFakeTimers();

describe('debounce', () => {
  test('calls the function after the specified delay', () => {
    const mockFunc = jest.fn();
    const debouncedFunc = debounce(mockFunc, 300);

    debouncedFunc();
    expect(mockFunc).not.toHaveBeenCalled();

    jest.advanceTimersByTime(300);
    expect(mockFunc).toHaveBeenCalled();
  });

  test('resets the timer if called again before delay', () => {
    const mockFunc = jest.fn();
    const debouncedFunc = debounce(mockFunc, 300);

    debouncedFunc();
    debouncedFunc();
    jest.advanceTimersByTime(299);
    expect(mockFunc).not.toHaveBeenCalled();

    jest.advanceTimersByTime(1);
    expect(mockFunc).toHaveBeenCalled();
  });
});
`;

const debouncedSearchConfiguration: ChallengeConfiguration = {
  files: {
    "/index.js": {
      code: starterCode,
      readOnly: false,
    },
    "/index.test.js": {
      code: testCode,
      readOnly: true,
    },
  },
  customSetup: {
    dependencies: {
      jest: "^27.0.6",
    },
  },
  options: {
    visibleFiles: ["/index.js"],
    activeFile: "/index.js",
  },
  template: "vanilla",
};

export default debouncedSearchConfiguration;
