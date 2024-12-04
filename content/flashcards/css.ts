import { Flashcardv2 } from "@/lib/types";

export const cssFlashcards: Flashcardv2[] = [
  {
    id: 1,
    question: "What is the CSS box model?",
    answer:
      "The CSS box model is a box that wraps around every HTML element, consisting of margins, borders, padding, and the actual content.",
    code: `element {
  width: 100px;
  padding: 10px;
  border: 5px solid black;
  margin: 20px;
}`,
    explanation:
      "The box model is essential for understanding how elements are sized and spaced on a web page. It includes the content, padding, border, and margin.",
    tips: [
      "Use box-sizing: border-box to include padding and border in the element's total width and height",
      "Margins are transparent and can collapse with adjacent elements",
      "Padding adds space inside the element, between the content and the border",
    ],
    resources: [
      {
        title: "MDN: CSS Box Model",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Box_Model/Introduction_to_the_CSS_box_model",
      },
    ],
  },
  {
    id: 2,
    question: "What is Flexbox?",
    answer:
      "Flexbox is a CSS layout module that provides an easy and efficient way to arrange items within a container.",
    code: `.container {
  display: flex;
  justify-content: center;
  align-items: center;
}`,
    explanation:
      "Flexbox allows for responsive design by distributing space along a single axis, either horizontally or vertically, and aligning items within a container.",
    tips: [
      "Use flex-direction to define the main axis (row or column)",
      "justify-content aligns items along the main axis",
      "align-items aligns items along the cross axis",
    ],
    resources: [
      {
        title: "MDN: CSS Flexible Box Layout",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Flexible_Box_Layout",
      },
    ],
  },
  {
    id: 3,
    question: "What is CSS Grid?",
    answer:
      "CSS Grid is a layout system for creating complex, responsive grid-based designs.",
    code: `.grid-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-gap: 10px;
}`,
    explanation:
      "CSS Grid provides a two-dimensional layout system, allowing for the creation of complex grid-based designs with rows and columns.",
    tips: [
      "Use grid-template-columns and grid-template-rows to define the grid structure",
      "grid-gap adds space between grid items",
      "grid-area can be used to place items in specific grid cells",
    ],
    resources: [
      {
        title: "MDN: CSS Grid Layout",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout",
      },
    ],
  },
  {
    id: 4,
    question: "What are CSS variables?",
    answer:
      "CSS variables, also known as custom properties, allow you to store values that can be reused throughout a document.",
    code: `:root {
  --main-color: #3498db;
}

.element {
  color: var(--main-color);
}`,
    explanation:
      "CSS variables enable you to define reusable values that can be applied to multiple elements, making it easier to maintain and update styles.",
    tips: [
      "Define variables in the :root selector for global scope",
      "Use var() to access the value of a variable",
      "Variables can be overridden in specific contexts",
    ],
    resources: [
      {
        title: "MDN: Using CSS Custom Properties",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties",
      },
    ],
  },
  {
    id: 5,
    question: "What is a CSS preprocessor?",
    answer:
      "A CSS preprocessor is a scripting language that extends CSS and compiles it into regular CSS.",
    code: `// SCSS example
$main-color: #3498db;

.element {
  color: $main-color;
}`,
    explanation:
      "CSS preprocessors like Sass, Less, and Stylus add features such as variables, nesting, and mixins, which make writing CSS more efficient and maintainable.",
    tips: [
      "Use variables for consistent styling",
      "Nesting helps organize styles hierarchically",
      "Mixins allow for reusable blocks of styles",
    ],
    resources: [
      {
        title: "Sass: Syntactically Awesome Style Sheets",
        url: "https://sass-lang.com/",
      },
    ],
  },
  {
    id: 6,
    question: "What are CSS Custom Properties (Variables)?",
    answer:
      "CSS Custom Properties allow you to store values that can be reused throughout a document.",
    code: `:root {
  --primary-color: #3498db;
  --spacing-unit: 8px;
  --max-width: 1200px;
}

.element {
  color: var(--primary-color);
  padding: calc(var(--spacing-unit) * 2);
  max-width: var(--max-width, 960px); /* fallback */
}`,
    explanation:
      "Custom properties provide a way to store values in variables that can be reused and updated dynamically.",
    tips: [
      "Define in :root for global scope",
      "Can be overridden in any selector",
      "Support fallback values",
    ],
    resources: [
      {
        title: "MDN: Using CSS Custom Properties",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties",
      },
    ],
  },
  {
    id: 7,
    question: "What is CSS Container Queries?",
    answer:
      "Container queries allow you to style elements based on their container's size rather than the viewport.",
    code: `.container {
  container-type: inline-size;
  container-name: sidebar;
}

@container sidebar (min-width: 400px) {
  .card {
    display: grid;
    grid-template-columns: 2fr 1fr;
  }
}`,
    explanation:
      "Container queries enable more modular and reusable components by allowing styles to respond to their parent container.",
    tips: [
      "Define container-type on parent",
      "Use @container for queries",
      "More flexible than media queries",
    ],
    resources: [
      {
        title: "MDN: CSS Container Queries",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Container_Queries",
      },
    ],
  },
  {
    id: 8,
    question: "What are CSS Logical Properties?",
    answer:
      "Logical properties are writing-mode relative alternatives to physical properties like left/right/top/bottom.",
    code: `.element {
  margin-block-start: 1em;    /* Instead of margin-top */
  margin-inline-end: 1em;     /* Instead of margin-right */
  padding-inline: 1em;        /* Both start and end */
  border-block: 1px solid;    /* Both top and bottom */
  inset-inline: 0;           /* Left and right positioning */
}`,
    explanation:
      "Logical properties make it easier to support different writing modes and reading directions in your layouts.",
    tips: [
      "Use for better internationalization",
      "Writing-mode independent",
      "Supports RTL layouts naturally",
    ],
    resources: [
      {
        title: "MDN: CSS Logical Properties",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Logical_Properties",
      },
    ],
  },
  {
    id: 9,
    question: "What is the CSS :has() selector?",
    answer:
      "The :has() selector allows you to style elements based on their children or sibling content.",
    code: `/* Style cards that contain images */
.card:has(img) {
  padding: 0;
}

/* Style paragraphs followed by lists */
p:has(+ ul) {
  margin-bottom: 0.5em;
}

/* Style forms with required fields */
form:has(:required) {
  border: 2px solid red;
}`,
    explanation:
      "The :has() selector is a parent selector that allows you to style elements based on their descendants or siblings.",
    tips: [
      "Can check for specific elements",
      "Works with other selectors",
      "Useful for container styling",
    ],
    resources: [
      {
        title: "MDN: :has() selector",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/:has",
      },
    ],
  },
  {
    id: 10,
    question: "What are CSS Scroll Snap Points?",
    answer:
      "Scroll snap points allow you to create smooth, controlled scrolling experiences with snap positions.",
    code: `.container {
  scroll-snap-type: x mandatory;
  overflow-x: scroll;
}

.item {
  scroll-snap-align: start;
  scroll-snap-stop: always;
}

/* For vertical scrolling */
.vertical-container {
  scroll-snap-type: y proximity;
  height: 100vh;
}`,
    explanation:
      "Scroll snap creates precise scroll positions for elements, useful for slideshows, galleries, and page sections.",
    tips: [
      "Use mandatory for strict snapping",
      "proximity for looser snapping",
      "Combine with smooth scrolling",
    ],
    resources: [
      {
        title: "MDN: CSS Scroll Snap",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Scroll_Snap",
      },
    ],
  },
  {
    id: 11,
    question: "What are CSS Grid Subgrid?",
    answer:
      "Subgrid allows nested grid items to align with their parent grid's tracks.",
    code: `.parent-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: auto 1fr auto;
}

.nested-grid {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: subgrid;
  grid-template-rows: subgrid;
}`,
    explanation:
      "Subgrid enables nested grids to maintain alignment with their parent grid's tracks, creating more consistent layouts.",
    tips: [
      "Helps maintain vertical rhythm",
      "Works with both rows and columns",
      "Preserves parent grid lines",
    ],
    resources: [
      {
        title: "MDN: CSS Subgrid",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout/Subgrid",
      },
    ],
  },
  {
    id: 12,
    question: "What is the CSS @layer rule?",
    answer:
      "The @layer rule declares cascade layers, explicitly controlling the order of specificity in stylesheets.",
    code: `@layer reset, components, utilities;

@layer reset {
  * { margin: 0; padding: 0; }
}

@layer components {
  .button { /* styles */ }
}

@layer utilities {
  .mt-4 { margin-top: 1rem; }
}`,
    explanation:
      "Cascade layers provide a way to group and prioritize styles, helping manage specificity in large applications.",
    tips: [
      "Declare layers in order of precedence",
      "Later layers have higher specificity",
      "Can be nested and anonymous",
    ],
    resources: [
      {
        title: "MDN: Cascade Layers",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/@layer",
      },
    ],
  },
  {
    id: 13,
    question: "What are CSS Custom Selectors?",
    answer:
      "Custom selectors (@custom-selector) allow you to create reusable selector patterns.",
    code: `@custom-selector :--heading h1, h2, h3, h4, h5, h6;
@custom-selector :--input input, textarea, select;

:--heading {
  font-family: sans-serif;
}

:--input:focus {
  outline: 2px solid blue;
}`,
    explanation:
      "Custom selectors provide a way to create aliases for complex selector patterns, making styles more maintainable.",
    tips: [
      "Reduces repetition in selectors",
      "Makes complex selectors readable",
      "Can combine with other selectors",
    ],
    resources: [
      {
        title: "W3C: Custom Selectors",
        url: "https://drafts.csswg.org/css-extensions/#custom-selectors",
      },
    ],
  },
  {
    id: 14,
    question: "What is the CSS :where() pseudo-class?",
    answer:
      "The :where() pseudo-class takes a list of selectors as its argument and matches elements that match any of the selectors.",
    code: `:where(article, section) > :where(h1, h2, h3) {
  margin-block: 1em;
}

/* Instead of */
article > h1, article > h2, article > h3,
section > h1, section > h2, section > h3 {
  margin-block: 1em;
}`,
    explanation:
      ":where() functions similarly to :is(), but always has 0 specificity, making it easier to override.",
    tips: [
      "Zero specificity weight",
      "Easier to override styles",
      "Good for default styles",
    ],
    resources: [
      {
        title: "MDN: :where()",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/:where",
      },
    ],
  },
  {
    id: 15,
    question: "What are CSS Scroll-driven Animations?",
    answer:
      "Scroll-driven animations allow you to create animations that progress based on scroll position.",
    code: `@keyframes fade {
  from { opacity: 0; }
  to { opacity: 1; }
}

.element {
  animation: fade linear;
  animation-timeline: scroll();
  animation-range: entry 50% cover 50%;
}`,
    explanation:
      "Scroll-driven animations tie animation progress to scroll position, creating smooth scroll-based effects.",
    tips: [
      "Use view() or scroll() timelines",
      "Can specify ranges",
      "Works with standard keyframes",
    ],
    resources: [
      {
        title: "MDN: Scroll-driven Animations",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Scroll-driven_Animations",
      },
    ],
  },
  {
    id: 16,
    question: "What is the CSS @scope rule?",
    answer:
      "The @scope rule allows you to limit the scope of styles to specific DOM subtrees.",
    code: `@scope (.card) {
  img {
    border-radius: 8px;
  }
  
  header :scope {
    background: white;
  }
}

@scope (.modal) to (.content) {
  p { color: blue; }
}`,
    explanation:
      "Scoped styles help prevent style leakage and make components more modular by limiting where styles apply.",
    tips: [
      "Limits style scope",
      "Can specify boundaries",
      "Useful for components",
    ],
    resources: [
      {
        title: "W3C: CSS @scope",
        url: "https://drafts.csswg.org/css-cascade-6/#scope-atrule",
      },
    ],
  },
  {
    id: 17,
    question: "What are CSS Anchor Positioning?",
    answer:
      "Anchor positioning allows elements to be positioned relative to other elements, even across the DOM tree.",
    code: `.tooltip {
  position: fixed;
  anchor-name: --tooltip;
}

.trigger {
  anchor-default: --tooltip;
}

.popup {
  position: absolute;
  top: anchor(--tooltip top);
  left: anchor(--tooltip right);
}`,
    explanation:
      "Anchor positioning provides a powerful way to position elements relative to others, similar to absolute positioning but more flexible.",
    tips: [
      "Works across DOM tree",
      "Can reference multiple anchors",
      "Supports fallbacks",
    ],
    resources: [
      {
        title: "MDN: CSS Anchor Positioning",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/anchor-name",
      },
    ],
  },
  {
    id: 18,
    question: "What are CSS Nesting Rules?",
    answer:
      "CSS nesting allows you to write nested selectors directly in your CSS, similar to preprocessors.",
    code: `.card {
  padding: 1rem;
  
  & h2 {
    margin-bottom: 0.5rem;
  }
  
  &.featured {
    background: gold;
  }
  
  @media (min-width: 768px) {
    & {
      padding: 2rem;
    }
  }
}`,
    explanation:
      "Native CSS nesting provides a way to write more maintainable and logical CSS without preprocessors.",
    tips: [
      "Use & for parent reference",
      "Can nest media queries",
      "Improves readability",
    ],
    resources: [
      {
        title: "MDN: CSS Nesting",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_nesting",
      },
    ],
  },
  {
    id: 19,
    question: "What are CSS Container Style Queries?",
    answer:
      "Container style queries allow you to apply styles based on the computed styles of a container.",
    code: `.container {
  container: sidebar / inline-size;
}

@container style(--theme: dark) {
  .card {
    background: #333;
    color: white;
  }
}

@container (width > 30em) and style(--columns > 1) {
  .grid {
    display: grid;
    grid-template-columns: repeat(var(--columns), 1fr);
  }
}`,
    explanation:
      "Style queries extend container queries by allowing you to query the computed styles of containers.",
    tips: [
      "Can query custom properties",
      "Combines with size queries",
      "Useful for theming",
    ],
    resources: [
      {
        title: "CSS Style Queries",
        url: "https://developer.chrome.com/blog/style-queries",
      },
    ],
  },
  {
    id: 20,
    question: "What is the CSS :nth() selector?",
    answer:
      "The :nth() selector is a proposed feature that combines functionality of :nth-child, :nth-of-type, and more.",
    code: `/* Select every third card */
:nth(3 of .card) {
  background: highlight;
}

/* Select first two headings */
:nth(-n+2 of :where(h1, h2, h3)) {
  font-size: larger;
}

/* Complex filtering */
:nth(even of .item:not([hidden])) {
  background: stripe;
}`,
    explanation:
      "The :nth() selector provides more powerful and flexible element selection capabilities compared to existing nth selectors.",
    tips: [
      "More flexible than :nth-child",
      "Can filter by selectors",
      "Supports complex patterns",
    ],
    resources: [
      {
        title: "W3C: CSS :nth()",
        url: "https://drafts.csswg.org/selectors-4/#the-nth-child-pseudo",
      },
    ],
  },
];
