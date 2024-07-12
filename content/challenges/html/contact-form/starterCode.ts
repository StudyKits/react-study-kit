import { ChallengeConfiguration } from "@/lib/types";

const htmlStarterCode = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contact Form</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div id="app">
        <form action="#" method="POST">
            <!-- Name Input Field -->
            <!-- Your code here -->

            <!-- Email Input Field -->
            <!-- Your code here -->

            <!-- Message Textarea -->
            <!-- Your code here -->

            <!-- Submit Button -->
            <!-- Your code here -->
        </form>
    </div>
</body>
</html>
`;

const stylesStarterCode = `/* Add some basic styles for your HTML elements */
body {
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 0;
  background-color: #f0f0f0;
}

form {
  max-width: 600px;
  margin: 20px auto;
  background-color: #fff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
}

label {
  font-weight: bold;
}

input[type="text"],
input[type="email"],
textarea {
  width: 100%;
  padding: 8px;
  margin: 6px 0;
  border: 1px solid #ccc;
  border-radius: 4px;
}

button {
  background-color: #4CAF50;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background-color: #45a049;
}
`;

const blankTestCode = ``;

const basicFormConfiguration: ChallengeConfiguration = {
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
      code: blankTestCode,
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

export default basicFormConfiguration;
