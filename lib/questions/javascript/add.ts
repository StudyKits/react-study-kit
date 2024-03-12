import { QuestionConfiguration } from "../../types";

const addFunctionCode = `export const add = (a, b) => {
  return a + b;
};
`;

const addFunctionTestCode = `import { add } from './add';
import * as matchers from 'jest-extended';

describe('add function', () => {
  it('correctly adds two numbers', () => {
    expect(add(1, 2)).toBe(3);
    expect(add(-1, -1)).toBe(-2);
    expect(add(-1, 1)).toBe(0);
  });
});
`;

const addFunctionConfiguration: QuestionConfiguration = {
  files: {
    "/add.js": {
      code: addFunctionCode,
      readOnly: false,
      active: true,
      hidden: false,
    },
    "/add.test.js": {
      code: addFunctionTestCode,
      readOnly: true,
      active: false,
      hidden: true,
    },
  },
  customSetup: {
    dependencies: {
      "jest-extended": "latest",
    },
  },
  template: "vanilla",
};

export default addFunctionConfiguration;
