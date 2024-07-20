import { Flashcard } from "@/lib/types";

export const cssCards: Flashcard[] = [
  {
    id: "1",
    topic: "CSS Selectors",
    question:
      "What is the difference between a class selector and an ID selector in CSS?",
    answer:
      "A class selector targets elements with a specific class attribute and can be used on multiple elements, while an ID selector targets a single element with a unique ID attribute.",
    resources: [
      {
        title: "CSS Selectors",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Selectors",
      },
    ],
  },
  {
    id: "2",
    topic: "CSS Box Model",
    question: "What are the four components of the CSS box model?",
    answer: "The four components are content, padding, border, and margin.",
    resources: [
      {
        title: "Box Model",
        url: "https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/The_box_model",
      },
    ],
  },
  {
    id: "3",
    topic: "CSS Flexbox",
    question: "What is Flexbox and when would you use it?",
    answer:
      "Flexbox is a layout model that allows you to design complex layouts with ease by distributing space within a container. It is used for creating responsive layouts and aligning items.",
    resources: [
      {
        title: "A Complete Guide to Flexbox",
        url: "https://css-tricks.com/snippets/css/a-guide-to-flexbox/",
      },
    ],
  },
  {
    id: "4",
    topic: "CSS Grid",
    question: "What is CSS Grid and how does it differ from Flexbox?",
    answer:
      "CSS Grid is a layout system for creating complex two-dimensional layouts, while Flexbox is best suited for one-dimensional layouts. Grid allows you to position items into rows and columns.",
    resources: [
      {
        title: "A Complete Guide to Grid",
        url: "https://css-tricks.com/snippets/css/complete-guide-grid/",
      },
    ],
  },
  {
    id: "5",
    topic: "CSS Units",
    question:
      "What is the difference between absolute and relative units in CSS?",
    answer:
      "Absolute units (e.g., px, cm) are fixed and do not change with the viewport size, while relative units (e.g., %, em, rem) are based on other values, such as the parent element's size or the root element's size.",
    resources: [
      {
        title: "CSS Values and Units",
        url: "https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/Values_and_units",
      },
    ],
  },
  {
    id: "6",
    topic: "CSS Pseudo-classes",
    question: "What is a pseudo-class in CSS?",
    answer:
      "A pseudo-class is a keyword added to selectors that specifies a special state of the selected elements, such as :hover, :focus, or :nth-child.",
    resources: [
      {
        title: "Pseudo-classes",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-classes",
      },
    ],
  },
  {
    id: "7",
    topic: "CSS Pseudo-elements",
    question: "What is a pseudo-element in CSS?",
    answer:
      "A pseudo-element is a keyword added to a selector that styles a specific part of the selected elements, such as ::before, ::after, or ::first-line.",
    resources: [
      {
        title: "Pseudo-elements",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-elements",
      },
    ],
  },
  {
    id: "8",
    topic: "CSS Specificity",
    question: "What is CSS specificity and how is it calculated?",
    answer:
      "CSS specificity determines which styles are applied to an element when there are multiple conflicting rules. It is calculated based on the types of selectors used (inline styles, IDs, classes, and elements).",
    resources: [
      {
        title: "Specificity",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Specificity",
      },
    ],
  },
  {
    id: "9",
    topic: "CSS Inheritance",
    question: "What is CSS inheritance?",
    answer:
      "CSS inheritance is the mechanism by which some CSS property values applied to parent elements are inherited by their child elements. Not all properties are inheritable.",
    resources: [
      {
        title: "Inheritance",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/inheritance",
      },
    ],
  },
  {
    id: "10",
    topic: "CSS Media Queries",
    question: "What are media queries in CSS?",
    answer:
      "Media queries are used to apply different styles to different devices or screen sizes by setting conditions, such as width, height, or orientation.",
    resources: [
      {
        title: "Media Queries",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Media_Queries",
      },
    ],
  },
  {
    id: "11",
    topic: "CSS Animations",
    question: "How do you create animations in CSS?",
    answer:
      "CSS animations are created using the @keyframes rule to define the animation and the animation property to apply it to elements.",
    resources: [
      {
        title: "Using CSS animations",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations/Using_CSS_animations",
      },
    ],
  },
  {
    id: "12",
    topic: "CSS Transitions",
    question: "What is a CSS transition?",
    answer:
      "A CSS transition allows you to change property values smoothly over a given duration, triggered by an event such as hover or focus.",
    resources: [
      {
        title: "Using CSS transitions",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Transitions/Using_CSS_transitions",
      },
    ],
  },
  {
    id: "13",
    topic: "CSS Positioning",
    question: "What are the different values for the position property in CSS?",
    answer:
      "The position property can take several values: static, relative, absolute, fixed, and sticky, each determining how an element is positioned in the document.",
    resources: [
      {
        title: "Positioning",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/position",
      },
    ],
  },
  {
    id: "14",
    topic: "CSS Z-Index",
    question: "What does the z-index property do in CSS?",
    answer:
      "The z-index property controls the stacking order of elements that overlap. Elements with a higher z-index value are displayed in front of those with a lower value.",
    resources: [
      {
        title: "Z-Index",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/z-index",
      },
    ],
  },
  {
    id: "15",
    topic: "CSS Float",
    question: "What is the purpose of the float property in CSS?",
    answer:
      "The float property is used to position an element to the left or right of its container, allowing text and inline elements to wrap around it.",
    resources: [
      {
        title: "Float",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/float",
      },
    ],
  },
  {
    id: "16",
    topic: "CSS Clear",
    question: "What does the clear property do in CSS?",
    answer:
      "The clear property is used to control the behavior of floating elements, ensuring that an element does not wrap around a floated element and starts below it.",
    resources: [
      {
        title: "Clear",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/clear",
      },
    ],
  },
  {
    id: "17",
    topic: "CSS Display",
    question: "What are some common values for the display property in CSS?",
    answer:
      "Common values for the display property include block, inline, inline-block, none, flex, and grid, each controlling how an element is displayed in the document.",
    resources: [
      {
        title: "Display",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/display",
      },
    ],
  },
  {
    id: "18",
    topic: "CSS Visibility",
    question:
      "What is the difference between visibility: hidden and display: none in CSS?",
    answer:
      "visibility: hidden hides the element but it still takes up space in the layout, while display: none completely removes the element from the layout.",
    resources: [
      {
        title: "Visibility",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/visibility",
      },
    ],
  },
  {
    id: "19",
    topic: "CSS Overflow",
    question: "What does the overflow property do in CSS?",
    answer:
      "The overflow property controls how content is handled when it overflows its container, with values such as visible, hidden, scroll, and auto.",
    resources: [
      {
        title: "Overflow",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/overflow",
      },
    ],
  },
  {
    id: "20",
    topic: "CSS Text Alignment",
    question: "How do you center text horizontally and vertically in CSS?",
    answer:
      "To center text horizontally, use text-align: center. To center text vertically, use a combination of display: flex, justify-content: center, and align-items: center on the container.",
    resources: [
      {
        title: "Text Alignment",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/text-align",
      },
    ],
  },
  {
    id: "21",
    topic: "CSS Backgrounds",
    question: "How do you set a background image in CSS?",
    answer:
      "Use the background-image property to set a background image. You can also use properties like background-repeat, background-size, and background-position to control its appearance.",
    resources: [
      {
        title: "Backgrounds",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/background",
      },
    ],
  },
  {
    id: "22",
    topic: "CSS Margins",
    question: "What is the margin property used for in CSS?",
    answer:
      "The margin property is used to create space around elements, outside of any defined borders. It can be set using shorthand notation (e.g., margin: 10px 20px 30px 40px).",
    resources: [
      {
        title: "Margins",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/margin",
      },
    ],
  },
  {
    id: "23",
    topic: "CSS Padding",
    question: "What is the padding property used for in CSS?",
    answer:
      "The padding property is used to create space between an element's content and its border. It can be set using shorthand notation (e.g., padding: 10px 20px 30px 40px).",
    resources: [
      {
        title: "Padding",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/padding",
      },
    ],
  },
  {
    id: "24",
    topic: "CSS Borders",
    question: "How do you create a border in CSS?",
    answer:
      "Use the border property to create a border around an element. You can specify the width, style, and color (e.g., border: 1px solid black).",
    resources: [
      {
        title: "Borders",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/border",
      },
    ],
  },
  {
    id: "25",
    topic: "CSS Custom Properties",
    question:
      "What are CSS custom properties (CSS variables) and how are they used?",
    answer:
      "CSS custom properties, or CSS variables, allow you to store values in a reusable way. They are defined using --var-name syntax and accessed using var(--var-name).",
    resources: [
      {
        title: "CSS Custom Properties",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties",
      },
    ],
  },
];
