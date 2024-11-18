import { ChallengeConfiguration } from "@/lib/types";

const htmlStarterCode = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Embed YouTube Video Challenge</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div id="app">
        <!-- YouTube Video Section -->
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
  text-align: center;
}

iframe {
  width: 560px;
  height: 315px;
  border: none;
}
`;

const testCode = ``;

const embedYouTubeVideoConfiguration: ChallengeConfiguration = {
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

export default embedYouTubeVideoConfiguration;
