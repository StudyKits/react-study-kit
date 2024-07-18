import { ChallengeConfiguration } from "@/lib/types";

const challengeCode = `import React, { useState } from 'react';
import './styles.css';

const App = () => {
  const [celsius, setCelsius] = useState('');
  const [fahrenheit, setFahrenheit] = useState('');

  const handleCelsiusChange = (e) => {
    // Update your code here
  };

  const handleFahrenheitChange = (e) => {
    // Update your code here
  };

  return (
    <div className="app">
      <h1>Temperature Converter</h1>
      <div className="converter">
        <div className="input-group">
          <label htmlFor="celsius">Celsius:</label>
          <input id="celsius" type="number" value={celsius} onChange={handleCelsiusChange} />
        </div>
        <div className="input-group">
          <label htmlFor="fahrenheit">Fahrenheit:</label>
          <input id="fahrenheit" type="number" value={fahrenheit} onChange={handleFahrenheitChange} />
        </div>
      </div>
    </div>
  );
};

export default App;
`;

const testCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

describe('Temperature Converter', () => {
  test('converts Celsius to Fahrenheit correctly', () => {
    render(<App />);
    const celsiusInput = screen.getByLabelText('Celsius:');
    fireEvent.change(celsiusInput, { target: { value: '100' } });
    const fahrenheitInput = screen.getByLabelText('Fahrenheit:');
    expect(fahrenheitInput.value).toBe('212.00');
  });

  test('converts Fahrenheit to Celsius correctly', () => {
    render(<App />);
    const fahrenheitInput = screen.getByLabelText('Fahrenheit:');
    fireEvent.change(fahrenheitInput, { target: { value: '32' } });
    const celsiusInput = screen.getByLabelText('Celsius:');
    expect(celsiusInput.value).toBe('0.00');
  });
});
`;

const stylesCode = `body {
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 0;
  background-color: #f0f0f0;
}

.app {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  text-align: center;
  background-color: #fff;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  padding: 20px;
  max-width: 400px;
  margin: auto;
}

h1 {
  margin-bottom: 20px;
  font-size: 24px;
  color: #333;
}

.converter {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.input-group {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

label {
  flex: 1;
  font-size: 16px;
  color: #555;
}

input {
  flex: 2;
  padding: 10px;
  border-radius: 5px;
  border: 1px solid #ddd;
  font-size: 16px;
  color: #333;
  outline: none;
  transition: border-color 0.3s;
}

input:focus {
  border-color: #007bff;
}
`;

const temperatureConverterChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.js": {
      code: challengeCode,
      readOnly: false,
    },
    "/App.test.js": {
      code: testCode,
      readOnly: true,
    },
    "/styles.css": {
      code: stylesCode,
      readOnly: true,
    },
  },
  customSetup: {
    dependencies: {
      react: "latest",
      "react-dom": "latest",
      "react-scripts": "latest",
      "@testing-library/react": "^12.1.2",
      "@testing-library/jest-dom": "^5.14.1",
      "@testing-library/user-event": "^13.2.1",
    },
  },
  options: {
    visibleFiles: ["/App.js"],
    activeFile: "/App.js",
  },
  template: "react",
};

export default temperatureConverterChallengeConfiguration;
