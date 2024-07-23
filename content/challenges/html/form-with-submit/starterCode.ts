import { ChallengeConfiguration } from "@/lib/types";

const htmlStarterCode = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Basic Form Challenge</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div id="app">
        <!-- Form Section -->
        <!-- Your code here -->
    </div>
</body>
</html>
`;

const stylesStarterCode = `/* Add some basic styles for your HTML elements */
body {
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 0;
}

#app {
  padding: 20px;
}

form {
  display: flex;
  flex-direction: column;
  max-width: 300px;
  margin: 0 auto;
}

input, button {
  margin-bottom: 10px;
  padding: 10px;
  font-size: 16px;
}

button {
  background-color: #4CAF50;
  color: white;
  border: none;
  cursor: pointer;
}

button:hover {
  background-color: #45a049;
}
`;

const testCode = ``;

const basicFormChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/index.html": {
      code: htmlStarterCode,
      readOnly: false,
    },
    "/styles.css": {
      code: stylesStarterCode,
      readOnly: false,
    },
    "/test.js": {
      code: testCode,
      readOnly: true,
    },
  },
  customSetup: {
    dependencies: {},
  },
  options: {
    visibleFiles: ["/index.html", "/styles.css"],
    activeFile: "/index.html",
  },
  template: "static",
};

export default basicFormChallengeConfiguration;
