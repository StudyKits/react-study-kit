import { ChallengeConfiguration } from "@/lib/types";

const htmlStarterCode = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Simple HTML Page</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div id="app">
        <!-- Header section -->
        <!-- Your code here -->

        <!-- Paragraph section -->
        <!-- Your code here -->

        <!-- Footer section -->
        <!-- Your code here -->
    </div>
</body>
</html>
`;

const cssCode = `body {
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

header, footer {
  background-color: #f8f9fa;
  padding: 1em;
  text-align: center;
}

header {
  border-bottom: 1px solid #e0e0e0;
}

footer {
  border-top: 1px solid #e0e0e0;
  margin-top: auto;
}

p {
  margin: 2em;
  text-align: center;
}`;

const testCode = ``;

const basicPageStructureConfiguration: ChallengeConfiguration = {
  files: {
    "/index.html": {
      code: htmlStarterCode,
      readOnly: false,
    },
    "/styles.css": {
      code: cssCode,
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
