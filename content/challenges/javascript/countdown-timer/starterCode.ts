import { ChallengeConfiguration } from "@/lib/types";

const starterCode = `export default function countdown(seconds) {
  // Your code here
  // Hint: You'll need to use setInterval and clearInterval for the countdown logic
}

// Descriptive console log for testing the countdown
countdown(120); // Expected output: logs time remaining in "minutes:seconds" format every second, stops at 00:00
`;

const testCode = `import countdown from './index';

jest.useFakeTimers();

describe('countdown', () => {
  test('counts down from 120 seconds correctly', () => {
    const logSpy = jest.spyOn(console, 'log');
    countdown(120);
    
    jest.advanceTimersByTime(1000);
    expect(logSpy).toHaveBeenCalledWith('01:59');
    
    jest.advanceTimersByTime(119000);
    expect(logSpy).toHaveBeenCalledWith('00:00');
    
    jest.clearAllTimers();
  });

  test('stops at 00:00', () => {
    const logSpy = jest.spyOn(console, 'log');
    countdown(5);
    
    jest.advanceTimersByTime(5000);
    expect(logSpy).toHaveBeenCalledWith('00:00');
    
    jest.advanceTimersByTime(1000);
    expect(logSpy).not.toHaveBeenCalledWith('00:-1');
  });
});
`;

const countdownTimerConfiguration: ChallengeConfiguration = {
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

export default countdownTimerConfiguration;
