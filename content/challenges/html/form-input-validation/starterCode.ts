import { ChallengeConfiguration } from "@/lib/types";

const htmlStarterCode = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Basic Form</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <header>Header</header>
  <nav>Navigation</nav>
  <main>
    <h1>Contact Us</h1>
    <form>
      <label for="name">Name:</label><br>
      <input type="text" id="name" name="name"><br>
      
      <label for="email">Email:</label><br>
      <input type="email" id="email" name="email"><br>
      
      <label for="message">Message:</label><br>
      <textarea id="message" name="message" rows="4" cols="50"></textarea><br>
      
      <input type="submit" value="Submit">
    </form>
  </main>
  <footer>Footer</footer>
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

form {
  margin: 20px auto;
  max-width: 400px;
  padding: 20px;
  border: 1px solid #ccc;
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
