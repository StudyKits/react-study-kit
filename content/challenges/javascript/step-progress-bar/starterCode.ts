import { ChallengeConfiguration } from "@/lib/types";

const starterCode = `export default function StepProgressBar(totalSteps, currentStep) {
  // Your code here
  // Hint: Render the progress bar based on the current step

  // Example return (feel free to change this structure):
  return \`Step \${currentStep} of \${totalSteps}\`;
}

// Descriptive console log to test progress bar
console.log(StepProgressBar(5, 2)); // Expected output: Step 2 of 5
console.log(StepProgressBar(4, 4)); // Expected output: Step 4 of 4
console.log(StepProgressBar(3, 1)); // Expected output: Step 1 of 3
`;

const testCode = `import StepProgressBar from './index';

describe('StepProgressBar', () => {
  test('displays the correct step out of total steps', () => {
    expect(StepProgressBar(5, 2)).toBe('Step 2 of 5');
    expect(StepProgressBar(4, 4)).toBe('Step 4 of 4');
    expect(StepProgressBar(3, 1)).toBe('Step 1 of 3');
  });

  test('handles edge cases', () => {
    expect(StepProgressBar(1, 1)).toBe('Step 1 of 1'); // Single-step progress
    expect(StepProgressBar(0, 0)).toBe('Step 0 of 0'); // Zero steps (edge case)
  });
});
`;

const stepProgressBarConfiguration: ChallengeConfiguration = {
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

export default stepProgressBarConfiguration;
