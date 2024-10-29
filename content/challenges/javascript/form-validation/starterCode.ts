import { ChallengeConfiguration } from "@/lib/types";

const starterCode = `export default function validateForm(formData) {
  // Your code here
  // Hint: Check if all fields are filled and if the email is valid
}

// Sample form data for testing
const formData = {
  name: '',
  email: 'test@example.com',
  message: 'Hello!',
};

// Descriptive console log for testing the function
console.log("Validation result for empty name:", validateForm({ ...formData, name: '' })); // Expected: false
console.log("Validation result for valid form:", validateForm({ ...formData, name: 'John' })); // Expected: true
console.log("Validation result for invalid email:", validateForm({ ...formData, email: 'invalid-email' })); // Expected: false
`;

const testCode = `import validateForm from './index';

describe('validateForm', () => {
  const validForm = {
    name: 'John',
    email: 'john@example.com',
    message: 'Hello!',
  };

  test('returns false when name is empty', () => {
    const invalidForm = { ...validForm, name: '' };
    expect(validateForm(invalidForm)).toBe(false);
  });

  test('returns false for invalid email', () => {
    const invalidForm = { ...validForm, email: 'invalid-email' };
    expect(validateForm(invalidForm)).toBe(false);
  });

  test('returns true for a valid form', () => {
    expect(validateForm(validForm)).toBe(true);
  });
});
`;

const formValidationConfiguration: ChallengeConfiguration = {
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

export default formValidationConfiguration;
