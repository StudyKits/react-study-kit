import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React, { useState } from 'react';
import MultiStepForm from './MultiStepForm';
import './MultiStepForm.css'; // Import the CSS file

const App = () => {
  return (
    <div>
      <MultiStepForm />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React, { useState } from 'react';

// Create the basic structure for the multi-step form
const MultiStepForm: React.FC = () => {
  const [step, setStep] = useState(1);

  return (
    <div className="form-container">
      <div className="progress-indicator">
        {/* Step 1: Add the progress circles for each step */}
      </div>
      
      <div className="form-content">
        {/* Step 2: Add form content for each step */}
        {step === 1 && <div>Step 1: Personal Information</div>}
        {step === 2 && <div>Step 2: Address Information</div>}
        {step === 3 && <div>Step 3: Confirmation</div>}
      </div>

      <div className="form-navigation">
        {/* Step 3: Add buttons to navigate between steps */}
      </div>
    </div>
  );
};

export default MultiStepForm;
`;

const cssCode = `/* Add styles for the form container and layout */
.form-container {
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
}

/* Step 1: Style the progress indicator */
.progress-indicator {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
}

/* Step 2: Style each step indicator */
.step-indicator {
  width: 30px;
  height: 30px;
  background-color: #ddd;
  border-radius: 50%;
}

/* Step 3: Style the active step differently */
.active {
  background-color: #3498db;
}
`;

const multiStepFormChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/MultiStepForm.tsx": { code: challengeCode, readOnly: false },
    "/MultiStepForm.css": { code: cssCode, readOnly: false },
  },
  customSetup: {
    dependencies: {
      react: "^18.2.0",
      "react-dom": "^18.2.0",
      "react-scripts": "latest",
      tailwindcss: "^3.3.0", // Tailwind is included but not used in this challenge
      typescript: "latest",
    },
  },
  options: {
    visibleFiles: ["/MultiStepForm.tsx", "/MultiStepForm.css"],
    activeFile: "/MultiStepForm.tsx",
  },
  template: "react-ts",
};

export default multiStepFormChallengeConfiguration;
