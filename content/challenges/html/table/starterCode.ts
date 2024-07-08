import { ChallengeConfiguration } from "@/lib/types";

const htmlStarterCode = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Create a Table</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div id="app">
        <!-- Table Section -->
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

header, footer {
  background-color: #f8f8f8;
  padding: 20px;
  text-align: center;
}

nav {
  background-color: #333;
  color: white;
  padding: 15px;
  text-align: center;
}

main {
  padding: 20px;
}
`;

const testCode = ``;

const basicPageStructureConfiguration: ChallengeConfiguration = {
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
      readOnly: false,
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

export default basicPageStructureConfiguration;
