import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import Stepper from './Stepper';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <Stepper totalSteps={4} />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React, { useState } from 'react';

type StepperProps = {
  totalSteps: number;
};

const Stepper: React.FC<StepperProps> = ({ totalSteps }) => {
  // Step 1: Use state to track the current step

  return (
    <div className="p-4">
      <p className="text-lg font-semibold">Step 1 of {totalSteps}</p>

      {/* Step 2: Add "Previous" and "Next" buttons to navigate steps */}

      {/* Step 3: Disable the "Previous" button on the first step and "Next" on the last step */}
    </div>
  );
};

export default Stepper;
`;

const testCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Stepper from './Stepper';

describe('Stepper Component', () => {
  test('displays the current step and total steps', () => {
    render(<Stepper totalSteps={4} />);
    expect(screen.getByText('Step 1 of 4')).toBeInTheDocument();
  });

  test('navigates between steps using buttons', () => {
    render(<Stepper totalSteps={4} />);
    
    const nextButton = screen.getByText('Next');
    fireEvent.click(nextButton);
    expect(screen.getByText('Step 2 of 4')).toBeInTheDocument();

    const previousButton = screen.getByText('Previous');
    fireEvent.click(previousButton);
    expect(screen.getByText('Step 1 of 4')).toBeInTheDocument();
  });
});
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = { content: [], theme: { extend: {}, }, plugins: [], } satisfies Config

export default config;
`;

const stepperChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true }, // App.tsx is read-only
    "/Stepper.tsx": { code: challengeCode, readOnly: false },
    "/Stepper.test.tsx": { code: testCode, readOnly: true },
    "/tailwind-config.ts": { code: tailwindCode, readOnly: true },
  },
  customSetup: {
    dependencies: {
      react: "^18.2.0",
      "react-dom": "^18.2.0",
      "react-scripts": "latest",
      "@testing-library/react": "^14.0.0",
      "@testing-library/jest-dom": "^6.0.0",
      "@testing-library/user-event": "^14.0.0",
      tailwindcss: "^3.3.0",
      typescript: "latest",
    },
  },
  options: {
    visibleFiles: ["/Stepper.tsx"], // User will only interact with Stepper.tsx
    activeFile: "/Stepper.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default stepperChallengeConfiguration;
