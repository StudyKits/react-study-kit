import { Flashcardv2 } from "@/lib/types";

export const htmlFlashcards: Flashcardv2[] = [
  {
    id: 1,
    question: "What is semantic HTML?",
    answer:
      "Semantic HTML is the use of HTML markup to reinforce the meaning of content, rather than just for presentation.",
    code: `<header>
  <nav>...</nav>
</header>
<main>
  <article>
    <section>...</section>
  </article>
</main>
<footer>...</footer>`,
    explanation:
      "Semantic elements clearly describe their meaning to both the browser and the developer, improving accessibility, SEO, and maintainability.",
    tips: [
      "Use semantic elements like <article>, <section>, <nav>, <header>, <footer>",
      "Choose elements based on content meaning, not styling needs",
      "Improves accessibility for screen readers",
    ],
    resources: [
      {
        title: "MDN: Semantic HTML",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element",
      },
    ],
  },
  {
    id: 2,
    question: "What are HTML data attributes?",
    answer:
      "Data attributes allow you to store extra information on HTML elements that isn't visible to users.",
    code: `<article
  data-author="John"
  data-posted="2024-01-01"
  data-category="tech">
  Content here
</article>`,
    explanation:
      "Data attributes start with 'data-' and can be accessed via JavaScript using the dataset property. They're useful for storing custom data within HTML elements.",
    tips: [
      "Use for storing custom data that doesn't fit in standard HTML attributes",
      "Access via JavaScript using element.dataset",
      "Avoid storing sensitive information",
    ],
    resources: [
      {
        title: "MDN: Data Attributes",
        url: "https://developer.mozilla.org/en-US/docs/Learn/HTML/Howto/Use_data_attributes",
      },
    ],
  },
  {
    id: 3,
    question: "What is the purpose of the <meta> viewport tag?",
    answer:
      "The viewport meta tag controls how websites are displayed on mobile devices.",
    code: `<meta name="viewport" 
  content="width=device-width, 
  initial-scale=1.0">`,
    explanation:
      "This tag ensures proper rendering on mobile devices by setting the viewport width to the device width and initial zoom level.",
    tips: [
      "Essential for responsive web design",
      "Should be included in the <head> of your document",
      "Prevents mobile browsers from automatically scaling pages",
    ],
    resources: [
      {
        title: "MDN: Viewport Meta Tag",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Viewport_meta_tag",
      },
    ],
  },
  {
    id: 4,
    question: "What are the new form input types in HTML5?",
    answer:
      "HTML5 introduced several new input types for better form validation and user experience.",
    code: `<input type="email">
<input type="date">
<input type="time">
<input type="range">
<input type="tel">
<input type="url">
<input type="search">
<input type="color">`,
    explanation:
      "These new input types provide built-in validation and appropriate input interfaces on supporting browsers.",
    tips: [
      "Provides better mobile keyboard layouts",
      "Includes built-in validation",
      'Falls back to type="text" on unsupported browsers',
    ],
    resources: [
      {
        title: "MDN: Input Types",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input",
      },
    ],
  },
  {
    id: 5,
    question: "What is the purpose of the srcset attribute?",
    answer:
      "srcset allows you to specify multiple image sources for different screen sizes and pixel densities.",
    code: `<img 
  srcset="small.jpg 300w,
          medium.jpg 600w,
          large.jpg 900w"
  sizes="(max-width: 500px) 300px,
         (max-width: 900px) 600px,
         900px"
  src="fallback.jpg"
  alt="Description">`,
    explanation:
      "srcset helps in serving the most appropriate image size based on the user's device characteristics, improving performance and user experience.",
    tips: [
      "Use for responsive images",
      "Improves page load performance",
      "Always include a fallback src attribute",
    ],
    resources: [
      {
        title: "MDN: Responsive Images",
        url: "https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Responsive_images",
      },
    ],
  },
  {
    id: 6,
    question: "What are custom data attributes (data-*)?",
    answer:
      "Custom data attributes allow you to store extra information on standard HTML elements.",
    code: `<div data-user-id="123"
     data-role="admin"
     data-last-login="2024-01-01">
  User Profile
</div>

// Access in JavaScript
const el = document.querySelector('div');
console.log(el.dataset.userId);`,
    explanation:
      "Data attributes provide a way to embed custom data in HTML elements that can be accessed via JavaScript or styled with CSS.",
    tips: [
      "Names must start with 'data-'",
      "Camel-cased in JavaScript (data-user-id becomes dataset.userId)",
      "Can be used for storing metadata about elements",
    ],
    resources: [
      {
        title: "MDN: Using data attributes",
        url: "https://developer.mozilla.org/en-US/docs/Learn/HTML/Howto/Use_data_attributes",
      },
    ],
  },
  {
    id: 7,
    question: "What is the role attribute in HTML?",
    answer:
      "The role attribute helps define the purpose of an element for accessibility tools.",
    code: `<div role="alert">Error: Form submission failed</div>
<div role="navigation">
  <ul role="menubar">
    <li role="menuitem">Home</li>
  </ul>
</div>`,
    explanation:
      "ARIA roles provide semantic meaning to content, making it more accessible to assistive technologies.",
    tips: [
      "Use semantic HTML elements when possible instead of roles",
      "Helps screen readers understand page structure",
      "Common roles: alert, button, dialog, navigation",
    ],
    resources: [
      {
        title: "MDN: ARIA roles",
        url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles",
      },
    ],
  },
  {
    id: 8,
    question: "What are HTML form validation attributes?",
    answer:
      "HTML5 provides built-in form validation attributes for input elements.",
    code: `<form>
  <input type="email" required>
  <input type="text" pattern="[A-Za-z]{3}">
  <input type="number" min="0" max="100">
  <input type="text" minlength="3" maxlength="8">
</form>`,
    explanation:
      "These attributes enable client-side validation without JavaScript, improving form usability and data quality.",
    tips: [
      "Use required for mandatory fields",
      "pattern for regex validation",
      "min/max for number ranges",
    ],
    resources: [
      {
        title: "MDN: Form validation",
        url: "https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation",
      },
    ],
  },
  {
    id: 9,
    question: "What is the picture element?",
    answer:
      "The picture element provides multiple sources for an image, allowing responsive image selection.",
    code: `<picture>
  <source 
    media="(min-width: 800px)"
    srcset="large.jpg">
  <source 
    media="(min-width: 400px)"
    srcset="medium.jpg">
  <img src="small.jpg" alt="Description">
</picture>`,
    explanation:
      "picture allows you to specify different image sources for different screen sizes or device capabilities.",
    tips: [
      "Always include img as fallback",
      "Use media queries for responsive images",
      "Can specify multiple source formats",
    ],
    resources: [
      {
        title: "MDN: Picture element",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/picture",
      },
    ],
  },
  {
    id: 10,
    question: "What are HTML dialog elements?",
    answer:
      "The dialog element represents a modal or non-modal dialog box or other interactive component.",
    code: `<dialog id="myDialog">
  <h2>Dialog Title</h2>
  <p>Dialog content here</p>
  <button onclick="this.closest('dialog').close()">
    Close
  </button>
</dialog>

<script>
  const dialog = document.querySelector('#myDialog');
  dialog.showModal(); // or dialog.show()
</script>`,
    explanation:
      "dialog provides native support for modal dialogs with built-in behavior and accessibility features.",
    tips: [
      "Use showModal() for modal dialogs",
      "show() for non-modal dialogs",
      "Automatically handles focus management",
    ],
    resources: [
      {
        title: "MDN: Dialog element",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog",
      },
    ],
  },
  {
    id: 11,
    question: "What are HTML custom elements?",
    answer:
      "Custom elements allow you to define your own custom HTML tags with custom behavior.",
    code: `class UserCard extends HTMLElement {
  constructor() {
    super();
    this.innerHTML = \`
      <div class="user-card">
        <h2>\${this.getAttribute('name')}</h2>
      </div>
    \`;
  }
}

customElements.define('user-card', UserCard);

// Usage:
<user-card name="John Doe"></user-card>`,
    explanation:
      "Custom elements enable the creation of reusable, encapsulated HTML components with their own behavior.",
    tips: [
      "Must contain a hyphen in name",
      "Extend HTMLElement",
      "Register with customElements.define",
    ],
    resources: [
      {
        title: "MDN: Custom Elements",
        url: "https://developer.mozilla.org/en-US/docs/Web/Web_Components/Using_custom_elements",
      },
    ],
  },
  {
    id: 12,
    question: "What is the template element?",
    answer:
      "The template element holds HTML content that shouldn't be rendered immediately but can be used later.",
    code: `<template id="myTemplate">
  <div class="user">
    <h2></h2>
    <p></p>
  </div>
</template>

<script>
  const template = document.querySelector('#myTemplate');
  const clone = template.content.cloneNode(true);
  clone.querySelector('h2').textContent = 'User Name';
  document.body.appendChild(clone);
</script>`,
    explanation:
      "template provides a way to declare fragments of HTML that can be cloned and inserted into the document later.",
    tips: [
      "Content is not rendered until cloned",
      "Useful for repeatable content",
      "Can contain any valid HTML",
    ],
    resources: [
      {
        title: "MDN: Template element",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/template",
      },
    ],
  },
  {
    id: 13,
    question: "What are HTML details and summary elements?",
    answer:
      "details and summary provide native support for expandable/collapsible content sections.",
    code: `<details>
  <summary>Click to expand</summary>
  <p>Hidden content here...</p>
  <ul>
    <li>Item 1</li>
    <li>Item 2</li>
  </ul>
</details>`,
    explanation:
      "These elements create an accordion-like widget with built-in accessibility and interaction handling.",
    tips: [
      "No JavaScript required",
      "summary provides the visible header",
      "Can be nested for complex accordions",
    ],
    resources: [
      {
        title: "MDN: Details element",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details",
      },
    ],
  },
  {
    id: 14,
    question: "What is the contenteditable attribute?",
    answer:
      "contenteditable allows users to edit content in any HTML element directly in the browser.",
    code: `<div contenteditable="true">
  Edit this text!
</div>

<p contenteditable="true" 
   spellcheck="true">
  Editable paragraph with spell check
</p>`,
    explanation:
      "This attribute turns any element into an editable field, allowing for rich text editing capabilities.",
    tips: [
      "Can be true, false, or inherit",
      "Combine with spellcheck",
      "Use with caution for security",
    ],
    resources: [
      {
        title: "MDN: ContentEditable",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/contenteditable",
      },
    ],
  },
  {
    id: 15,
    question: "What are HTML microdata attributes?",
    answer:
      "Microdata attributes provide machine-readable labels for content, improving SEO and data interpretation.",
    code: `<div itemscope itemtype="http://schema.org/Person">
  <span itemprop="name">John Doe</span>
  <span itemprop="jobTitle">Developer</span>
  <a itemprop="url" href="http://example.com">
    Website
  </a>
</div>`,
    explanation:
      "Microdata helps search engines and other applications better understand the content and context of web pages.",
    tips: [
      "Use schema.org vocabularies",
      "Improves SEO",
      "Can be nested for complex data",
    ],
    resources: [
      {
        title: "Schema.org",
        url: "https://schema.org/docs/gs.html",
      },
    ],
  },
  {
    id: 16,
    question: "What is the importance of lang attribute?",
    answer:
      "The lang attribute specifies the language of an element's content, crucial for accessibility and SEO.",
    code: `<html lang="en">
  <p>English content</p>
  <p lang="es">Contenido en español</p>
  <p lang="fr">Contenu en français</p>
</html>`,
    explanation:
      "Proper language declaration helps screen readers pronounce content correctly and assists search engines in categorizing content.",
    tips: [
      "Always specify on html element",
      "Use for multilingual content",
      "Include regional variants (en-US, en-GB)",
    ],
    resources: [
      {
        title: "MDN: Lang attribute",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/lang",
      },
    ],
  },
  {
    id: 17,
    question: "What are HTML loading attributes?",
    answer:
      "Loading attributes control how browsers load resources like images and iframes.",
    code: `<img src="image.jpg" 
     loading="lazy" 
     decoding="async"
     fetchpriority="high">

<iframe src="widget.html" 
        loading="lazy">
</iframe>`,
    explanation:
      "These attributes help optimize page performance by controlling when and how resources are loaded.",
    tips: [
      "Use lazy for below-fold content",
      "Combine with fetchpriority",
      "Consider decoding attribute for images",
    ],
    resources: [
      {
        title: "MDN: Loading attribute",
        url: "https://developer.mozilla.org/en-US/docs/Web/Performance/Lazy_loading",
      },
    ],
  },
  {
    id: 18,
    question: "What are HTML inert attributes?",
    answer:
      "The inert attribute makes elements unresponsive and removes them from the accessibility tree.",
    code: `<div inert>
  <button>Can't click this</button>
  <input type="text"> <!-- Not focusable -->
</div>

<dialog open>
  <p>Modal content</p>
  <main inert>
    <!-- Background content disabled -->
  </main>
</dialog>`,
    explanation:
      "inert is useful for disabling parts of a page, such as background content when a modal is open.",
    tips: [
      "Disables user interaction",
      "Removes from accessibility tree",
      "Useful for modals and overlays",
    ],
    resources: [
      {
        title: "MDN: Inert attribute",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/inert",
      },
    ],
  },
  {
    id: 19,
    question: "What are HTML popover attributes?",
    answer:
      "The popover attribute creates floating elements that display on top of other page content.",
    code: `<button popovertarget="my-popover">
  Open Popover
</button>

<div id="my-popover" 
     popover
     anchor="my-button">
  <p>Popover content</p>
  <button popovertarget="my-popover"
          popovertargetaction="hide">
    Close
  </button>
</div>`,
    explanation:
      "Popovers provide native support for tooltips, dropdowns, and other floating UI elements.",
    tips: [
      "Use with anchor attribute",
      "Auto-manages focus and keyboard",
      "Supports light dismiss",
    ],
    resources: [
      {
        title: "MDN: Popover API",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Popover_API",
      },
    ],
  },
  {
    id: 20,
    question: "What are HTML slot elements?",
    answer:
      "Slots enable content projection in web components, allowing custom elements to accept and render child content.",
    code: `<template id="my-template">
  <div class="card">
    <slot name="header">Default header</slot>
    <slot>Default content</slot>
    <slot name="footer"></slot>
  </div>
</template>

<my-component>
  <h1 slot="header">Custom Header</h1>
  <p>Main content</p>
  <button slot="footer">Action</button>
</my-component>`,
    explanation:
      "Slots are part of the Shadow DOM specification and enable flexible content composition in web components.",
    tips: [
      "Use named slots for multiple insertion points",
      "Provide fallback content",
      "Part of Web Components standard",
    ],
    resources: [
      {
        title: "MDN: Slot element",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/slot",
      },
    ],
  },
];
