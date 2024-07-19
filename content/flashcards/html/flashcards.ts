import { Flashcard } from "@/lib/types";

export const htmlCards: Flashcard[] = [
  {
    id: "1",
    topic: "HTML Basics",
    question: "What does HTML stand for?",
    answer: "HTML stands for HyperText Markup Language.",
    resources: [
      {
        title: "Introduction to HTML",
        url: "https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/HTML_basics",
      },
    ],
  },
  {
    id: "2",
    topic: "HTML Structure",
    question: "What are the main parts of an HTML document?",
    answer:
      "The main parts of an HTML document are the doctype declaration, html, head, and body elements.",
    resources: [
      {
        title: "HTML Document Structure",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Document_structure",
      },
    ],
  },
  {
    id: "3",
    topic: "HTML Elements",
    question: "What is an HTML element?",
    answer:
      "An HTML element is a piece of content in an HTML document, defined by a start tag, end tag, and the content in between.",
    resources: [
      {
        title: "HTML Elements",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element",
      },
    ],
  },
  {
    id: "4",
    topic: "HTML Attributes",
    question: "What is an HTML attribute?",
    answer:
      "An HTML attribute provides additional information about an element, such as id, class, src, and href.",
    resources: [
      {
        title: "HTML Attributes",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes",
      },
    ],
  },
  {
    id: "5",
    topic: "HTML Headings",
    question: "How many heading levels are available in HTML?",
    answer: "HTML provides six levels of headings, from <h1> to <h6>.",
    resources: [
      {
        title: "HTML Headings",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/Heading_Elements",
      },
    ],
  },
  {
    id: "6",
    topic: "HTML Paragraphs",
    question: "How do you define a paragraph in HTML?",
    answer: "A paragraph is defined using the <p> tag in HTML.",
    resources: [
      {
        title: "HTML Paragraphs",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/p",
      },
    ],
  },
  {
    id: "7",
    topic: "HTML Links",
    question: "How do you create a hyperlink in HTML?",
    answer:
      "A hyperlink is created using the <a> tag with the href attribute specifying the URL.",
    resources: [
      {
        title: "HTML Links",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a",
      },
    ],
  },
  {
    id: "8",
    topic: "HTML Images",
    question: "How do you embed an image in an HTML document?",
    answer:
      "An image is embedded using the <img> tag with the src attribute specifying the image URL.",
    resources: [
      {
        title: "HTML Images",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img",
      },
    ],
  },
  {
    id: "9",
    topic: "HTML Lists",
    question: "What are the types of lists in HTML?",
    answer:
      "HTML provides ordered lists (<ol>), unordered lists (<ul>), and description lists (<dl>).",
    resources: [
      {
        title: "HTML Lists",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/List",
      },
    ],
  },
  {
    id: "10",
    topic: "HTML Forms",
    question: "How do you create a form in HTML?",
    answer:
      "A form is created using the <form> tag, with various input elements such as <input>, <textarea>, and <button>.",
    resources: [
      {
        title: "HTML Forms",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form",
      },
    ],
  },
  {
    id: "11",
    topic: "HTML Tables",
    question: "How do you create a table in HTML?",
    answer:
      "A table is created using the <table> tag, with rows defined by <tr>, headers by <th>, and cells by <td>.",
    resources: [
      {
        title: "HTML Tables",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/table",
      },
    ],
  },
  {
    id: "12",
    topic: "HTML Audio",
    question: "How do you embed audio in an HTML document?",
    answer:
      "Audio is embedded using the <audio> tag with the src attribute specifying the audio file URL.",
    resources: [
      {
        title: "HTML Audio",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio",
      },
    ],
  },
  {
    id: "13",
    topic: "HTML Video",
    question: "How do you embed video in an HTML document?",
    answer:
      "Video is embedded using the <video> tag with the src attribute specifying the video file URL.",
    resources: [
      {
        title: "HTML Video",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video",
      },
    ],
  },
  {
    id: "14",
    topic: "HTML Semantic Elements",
    question: "What are semantic elements in HTML?",
    answer:
      "Semantic elements clearly describe their meaning, such as <header>, <footer>, <article>, and <section>.",
    resources: [
      {
        title: "HTML Semantic Elements",
        url: "https://developer.mozilla.org/en-US/docs/Glossary/Semantics#Semantics_in_HTML",
      },
    ],
  },
  {
    id: "15",
    topic: "HTML Meta Tags",
    question: "What is the purpose of meta tags in HTML?",
    answer:
      "Meta tags provide metadata about the HTML document, such as character set, viewport settings, and SEO information.",
    resources: [
      {
        title: "HTML Meta Tags",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta",
      },
    ],
  },
  {
    id: "16",
    topic: "HTML Doctype",
    question: "What is the purpose of the <!DOCTYPE html> declaration?",
    answer:
      "The <!DOCTYPE html> declaration defines the document type and version of HTML being used.",
    resources: [
      {
        title: "HTML Doctype",
        url: "https://developer.mozilla.org/en-US/docs/Glossary/Doctype",
      },
    ],
  },
  {
    id: "17",
    topic: "HTML Block and Inline Elements",
    question:
      "What is the difference between block and inline elements in HTML?",
    answer:
      "Block elements take up the full width available and start on a new line, while inline elements only take up as much width as needed and do not start on a new line.",
    resources: [
      {
        title: "Block and Inline Elements",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Block-level_elements",
      },
    ],
  },
  {
    id: "18",
    topic: "HTML Comments",
    question: "How do you add comments in an HTML document?",
    answer: "Comments are added using <!-- comment --> syntax.",
    resources: [
      {
        title: "HTML Comments",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/comment",
      },
    ],
  },
  {
    id: "19",
    topic: "HTML Character Entities",
    question: "What are character entities in HTML?",
    answer:
      "Character entities are used to display reserved or special characters, such as &amp; for &, &lt; for <, and &gt; for >.",
    resources: [
      {
        title: "HTML Character Entities",
        url: "https://developer.mozilla.org/en-US/docs/Glossary/Entity",
      },
    ],
  },
  {
    id: "20",
    topic: "HTML Inline Frames",
    question: "What is an inline frame (iframe) in HTML?",
    answer:
      "An iframe is an HTML document embedded inside another HTML document using the <iframe> tag.",
    resources: [
      {
        title: "HTML Inline Frames",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe",
      },
    ],
  },
  {
    id: "21",
    topic: "HTML Data Attributes",
    question: "What are data attributes in HTML?",
    answer:
      "Data attributes are custom attributes added to HTML elements using the data- prefix, used to store additional information.",
    resources: [
      {
        title: "HTML Data Attributes",
        url: "https://developer.mozilla.org/en-US/docs/Learn/HTML/Howto/Use_data_attributes",
      },
    ],
  },
  {
    id: "22",
    topic: "HTML Forms and Input Types",
    question: "What are some common input types used in HTML forms?",
    answer:
      "Common input types include text, password, email, number, date, checkbox, radio, and submit.",
    resources: [
      {
        title: "HTML Input Types",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input",
      },
    ],
  },
  {
    id: "23",
    topic: "HTML Labeling",
    question: "How do you associate a label with a form control in HTML?",
    answer:
      "Associate a label with a form control using the <label> tag and the for attribute, which should match the id of the form control.",
    resources: [
      {
        title: "HTML Label",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/label",
      },
    ],
  },
  {
    id: "24",
    topic: "HTML Accessibility",
    question: "How can you improve accessibility in HTML forms?",
    answer:
      "Improve accessibility by using proper labels, fieldset, legend, and ARIA attributes. Ensure that all interactive elements are keyboard accessible.",
    resources: [
      {
        title: "HTML Accessibility",
        url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/HTML",
      },
    ],
  },
  {
    id: "25",
    topic: "HTML Semantic Elements",
    question: "What is the purpose of the <main> element in HTML?",
    answer:
      "The <main> element represents the dominant content of the <body> and is used to highlight the main content of the document, excluding headers, footers, and sidebars.",
    resources: [
      {
        title: "HTML Main Element",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/main",
      },
    ],
  },
];
