const LEARNING_SEED = [
  {
    slug: "web-development",
    title: "Web Development",
    description: "Follow the complete beginner-to-fullstack roadmap: HTML, CSS, JavaScript, React, Backend Development, and Database.",
    icon: "🌐",
    sort_order: 1,
    modules: [
      {
        slug: "html",
        title: "HTML",
        description: "Structure web pages using semantic HTML5 elements, links, lists, tables, and accessible forms.",
        icon: "📄",
        sort_order: 1,
        topics: [
          {
            slug: "html-introduction",
            title: "Introduction to HTML",
            objectives: "Understand what HTML is, how web browsers render HTML, and why semantic markup is the foundation of every website.",
            explanation: "HTML (HyperText Markup Language) is the standard language used to create the structure of web pages. It uses tags wrapped in angle brackets like <p> or <h1> to tell the browser what each piece of content represents.",
            practical_example: "When you open a news article or job portal, HTML defines the headline, paragraphs, navigation links, and apply button.",
            code_example: "<h1>Welcome to SkillConnect</h1>\n<p>Learn practical digital skills for your career.</p>",
            real_world_use_case: "Every website, email newsletter, and web application relies on HTML to structure content for browsers and screen readers.",
            practice_exercise: "Create a file named index.html on your computer with an <h1> heading containing your name and a <p> tag describing your career goal.",
            quiz_question: "What does HTML stand for?",
            quiz_options: [
              "HyperText Markup Language",
              "High Transfer Machine Language",
              "Hyperlink Text Management Logic",
              "Home Tool Markup Language"
            ],
            quiz_answer_index: 0
          },
          {
            slug: "html-document-structure",
            title: "HTML Document Structure",
            objectives: "Learn the required boilerplate of an HTML5 document including <!DOCTYPE html>, <html>, <head>, and <body>.",
            explanation: "Every HTML5 page starts with <!DOCTYPE html> so the browser renders in standards mode. Inside <html>, the <head> holds metadata (page title, character encoding, CSS links), while <body> holds everything visible on screen.",
            practical_example: "Setting <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"> inside <head> ensures your page scales properly on mobile phones.",
            code_example: "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My First Page</title>\n</head>\n<body>\n  <h1>Hello World</h1>\n</body>\n</html>",
            real_world_use_case: "Search engines read <title> and <meta> tags in <head> to display accurate titles and descriptions in search results.",
            practice_exercise: "Write a complete HTML5 boilerplate with lang=\"en\", UTF-8 charset, a custom <title>, and a short welcome message in <body>.",
            quiz_question: "Which section of an HTML document contains metadata and the page <title>?",
            quiz_options: ["<body>", "<head>", "<footer>", "<section>"],
            quiz_answer_index: 1
          },
          {
            slug: "html-elements-and-tags",
            title: "Elements and Tags",
            objectives: "Distinguish between opening tags, closing tags, attributes, and void (self-closing) elements.",
            explanation: "An HTML element usually consists of an opening tag, content, and a closing tag (e.g., <p>Text</p>). Attributes add extra information inside the opening tag, like class or id. Void elements such as <br>, <hr>, and <img> do not need a closing tag.",
            practical_example: "Using the title attribute on a button shows a helpful tooltip when a user hovers over it.",
            code_example: "<p class=\"intro\" id=\"welcome\">HTML elements can carry attributes.</p>\n<hr>\n<p>Next line after a horizontal rule.</p>",
            real_world_use_case: "Attributes like id, class, and data-* allow CSS to style elements and JavaScript to make them interactive.",
            practice_exercise: "Create a <p> element with an id attribute and a <hr> separator followed by another paragraph.",
            quiz_question: "Which of the following is a void (self-closing) HTML element?",
            quiz_options: ["<p>", "<div>", "<img>", "<section>"],
            quiz_answer_index: 2
          },
          {
            slug: "html-headings-and-paragraphs",
            title: "Headings and Paragraphs",
            objectives: "Use <h1> through <h6> for logical document hierarchy and <p> for body text.",
            explanation: "HTML provides six heading levels from <h1> (most important) to <h6> (least important). Use one <h1> per page for the main title, <h2> for major sections, and <h3> for subsections. Paragraphs are wrapped in <p> tags.",
            practical_example: "On a resume webpage, your name is <h1>, 'Experience' and 'Education' are <h2>, and job titles are <h3>.",
            code_example: "<h1>Career Profile</h1>\n<h2>Skills</h2>\n<p>HTML5, CSS3, and JavaScript fundamentals.</p>\n<h3>Tools</h3>\n<p>VS Code and Git.</p>",
            real_world_use_case: "Screen readers let visually impaired users jump between headings to navigate long articles quickly.",
            practice_exercise: "Build a mini bio page using one <h1>, two <h2> sections ('About Me' and 'Hobbies'), and one <p> under each.",
            quiz_question: "Which heading tag represents the highest-level (most important) heading?",
            quiz_options: ["<h6>", "<h3>", "<h1>", "<head>"],
            quiz_answer_index: 2
          },
          {
            slug: "html-links-and-images",
            title: "Links and Images",
            objectives: "Create hyperlinks with <a href> and embed accessible images with <img src alt>.",
            explanation: "The anchor tag <a> links to other pages or page sections using the href attribute. To open external links safely in a new tab, use target=\"_blank\" with rel=\"noopener noreferrer\". Images use <img> with src for the file path and alt for descriptive fallback text.",
            practical_example: "Linking a 'View Portfolio' button to another page or displaying a course thumbnail with descriptive alt text.",
            code_example: "<a href=\"https://www.skillindiadigital.gov.in/\" target=\"_blank\" rel=\"noopener noreferrer\">\n  Visit Skill India\n</a>\n<img src=\"logo.png\" alt=\"SkillConnect Portal Logo\" width=\"120\">",
            real_world_use_case: "Descriptive alt attributes make images accessible to screen readers and display if an image fails to load on slow networks.",
            practice_exercise: "Add an external link to a learning resource and an <img> tag with meaningful alt text.",
            quiz_question: "Why is the alt attribute important on an <img> element?",
            quiz_options: [
              "It changes the image resolution",
              "It provides accessible text for screen readers and broken images",
              "It automatically centers the image",
              "It converts PNG to JPEG"
            ],
            quiz_answer_index: 1
          },
          {
            slug: "html-lists",
            title: "Lists",
            objectives: "Organize items using unordered lists (<ul>), ordered lists (<ol>), and list items (<li>).",
            explanation: "Use <ul> (bulleted list) when item order does not matter, such as a list of skills or navigation links. Use <ol> (numbered list) when sequence matters, such as step-by-step instructions. Each item inside either list is wrapped in <li>.",
            practical_example: "Navigation bars are commonly built with <ul> and <li> styled horizontally with CSS.",
            code_example: "<h3>Steps to Apply</h3>\n<ol>\n  <li>Create an account</li>\n  <li>Browse open internships</li>\n  <li>Submit your application</li>\n</ol>",
            real_world_use_case: "E-commerce sites, course syllabi, and recipe pages use lists to make scannable, structured content.",
            practice_exercise: "Create an unordered list of 3 skills you want to learn and an ordered list of 3 daily study steps.",
            quiz_question: "Which HTML tag creates a numbered (ordered) list?",
            quiz_options: ["<ul>", "<ol>", "<dl>", "<li>"],
            quiz_answer_index: 1
          },
          {
            slug: "html-tables",
            title: "Tables",
            objectives: "Display structured tabular data using <table>, <thead>, <tbody>, <tr>, <th>, and <td>.",
            explanation: "Tables organize data into rows and columns. Wrap header rows in <thead> using <th> cells, and data rows in <tbody> using <td> cells inside <tr> (table row) elements.",
            practical_example: "An admin dashboard displaying job applicants, their emails, and application statuses.",
            code_example: "<table>\n  <thead>\n    <tr><th>Course</th><th>Duration</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Web Development</td><td>8 Weeks</td></tr>\n    <tr><td>Data Analytics</td><td>6 Weeks</td></tr>\n  </tbody>\n</table>",
            real_world_use_case: "Financial reports, class schedules, and admin management tables all use semantic HTML tables.",
            practice_exercise: "Build a 2-column, 3-row table listing 3 local training programs and their durations.",
            quiz_question: "Which tag defines a header cell inside an HTML table?",
            quiz_options: ["<td>", "<tr>", "<th>", "<thead>"],
            quiz_answer_index: 2
          },
          {
            slug: "html-forms",
            title: "Forms",
            objectives: "Collect user input using <form>, <label>, <input>, <select>, <textarea>, and <button>.",
            explanation: "Forms let users register, log in, search, and apply for jobs. Always pair every <input> with a <label for=\"...\"> matching the input's id. Use built-in types like email, password, and required for basic browser validation.",
            practical_example: "A job application form with name, email, and a textarea for a cover note.",
            code_example: "<form>\n  <label for=\"email\">Email</label>\n  <input id=\"email\" type=\"email\" required placeholder=\"you@example.com\">\n  <button type=\"submit\">Submit</button>\n</form>",
            real_world_use_case: "Login screens, contact forms, and checkout pages all rely on accessible HTML forms.",
            practice_exercise: "Create a contact form with labeled Name, Email, and Message fields plus a Submit button.",
            quiz_question: "Which attribute connects a <label> element to its corresponding <input>?",
            quiz_options: ["name", "for", "type", "placeholder"],
            quiz_answer_index: 1
          },
          {
            slug: "semantic-html",
            title: "Semantic HTML",
            objectives: "Use meaningful layout tags like <header>, <nav>, <main>, <section>, <article>, and <footer>.",
            explanation: "Semantic tags describe the purpose of content rather than using generic <div> tags everywhere. <header> holds top branding, <nav> holds navigation links, <main> wraps the primary content, <article> represents standalone cards/posts, and <footer> holds bottom links.",
            practical_example: "SkillConnect uses <header>, <nav>, <main>, <section>, <article>, and <footer> for clean accessibility.",
            code_example: "<header>\n  <nav><a href=\"#home\">Home</a></nav>\n</header>\n<main>\n  <article>\n    <h2>Junior Web Developer</h2>\n    <p>Entry-level role.</p>\n  </article>\n</main>\n<footer>&copy; 2026 SkillConnect</footer>",
            real_world_use_case: "Improves SEO ranking and allows assistive technologies to understand page landmarks.",
            practice_exercise: "Replace generic <div> wrappers in a sample layout with <header>, <main>, <article>, and <footer>.",
            quiz_question: "Which semantic tag should wrap the primary, unique content of a webpage?",
            quiz_options: ["<section>", "<main>", "<aside>", "<header>"],
            quiz_answer_index: 1
          },
          {
            slug: "html5-features",
            title: "HTML5 Features",
            objectives: "Explore modern HTML5 capabilities including audio/video tags, input types, and localStorage APIs.",
            explanation: "HTML5 introduced native <audio> and <video> elements (no plugins required), new form input types (date, search, url, tel), data-* custom attributes, and browser storage APIs.",
            practical_example: "Using <input type=\"search\"> for search bars or <video controls> for embedded tutorial clips.",
            code_example: "<label for=\"site\">Portfolio URL</label>\n<input id=\"site\" type=\"url\" placeholder=\"https://example.com\">\n<video controls width=\"320\">\n  <source src=\"intro.mp4\" type=\"video/mp4\">\n</video>",
            real_world_use_case: "Online learning platforms use HTML5 video players and native date/email inputs for smoother mobile keyboards.",
            practice_exercise: "Create a form input using type=\"date\" and another using type=\"url\" with placeholder text.",
            quiz_question: "Which HTML5 element embeds a video player natively without third-party plugins?",
            quiz_options: ["<media>", "<movie>", "<video>", "<embed-video>"],
            quiz_answer_index: 2
          }
        ]
      },
      {
        slug: "css",
        title: "CSS",
        description: "Style responsive, modern interfaces using selectors, Box Model, Flexbox, Grid, media queries, and animations.",
        icon: "🎨",
        sort_order: 2,
        topics: [
          {
            slug: "css-introduction",
            title: "Introduction to CSS",
            objectives: "Understand how CSS styles HTML documents and compare inline, internal, and external stylesheets.",
            explanation: "CSS (Cascading Style Sheets) controls colors, fonts, spacing, and layout. External stylesheets (<link rel=\"stylesheet\" href=\"style.css\">) are best practice because one CSS file can style an entire website cleanly.",
            practical_example: "Changing all <h1> headings to dark navy and setting a clean sans-serif font across the whole site.",
            code_example: "body {\n  font-family: Arial, sans-serif;\n  background-color: #f7f9fc;\n  color: #263449;\n}",
            real_world_use_case: "Separating content (HTML) from presentation (CSS) lets teams redesign websites without rewriting HTML.",
            practice_exercise: "Link an external style.css file to an HTML page and set the body background color and text color.",
            quiz_question: "Which method is best practice for applying CSS across a multi-page website?",
            quiz_options: ["Inline style attributes", "External .css stylesheet", "<font> tags", "JavaScript style loops"],
            quiz_answer_index: 1
          },
          {
            slug: "css-selectors",
            title: "Selectors",
            objectives: "Target HTML elements using element, class (.), ID (#), descendant, and pseudo-class (:hover) selectors.",
            explanation: "Selectors tell CSS which elements to style. Element selectors (p) target all paragraphs, class selectors (.card) target reusable groups, ID selectors (#header) target one unique element, and pseudo-classes (:hover, :focus) style interactive states.",
            practical_example: "Highlighting a button when the user hovers over it with .primary-btn:hover.",
            code_example: ".card {\n  background: white;\n  border-radius: 10px;\n}\n.card:hover {\n  border-color: #176b87;\n}",
            real_world_use_case: "Design systems use reusable class selectors like .btn and .card to keep UI consistent.",
            practice_exercise: "Write a .highlight class that gives text a teal background and a :hover rule that darkens it.",
            quiz_question: "Which symbol prefixes a class selector in CSS?",
            quiz_options: ["#", ".", "@", "*"],
            quiz_answer_index: 1
          },
          {
            slug: "css-colors-and-backgrounds",
            title: "Colors and Backgrounds",
            objectives: "Apply hex, RGB, HSL colors and linear gradients for readable, high-contrast designs.",
            explanation: "CSS supports named colors, hex codes (#102e50), rgb()/rgba() with transparency, and linear-gradient() backgrounds. Always maintain strong text-to-background contrast for readability.",
            practical_example: "SkillConnect's hero banner uses a linear-gradient from deep navy (#102e50) to teal (#247ba0).",
            code_example: ".hero {\n  background: linear-gradient(120deg, #102e50, #176b87);\n  color: #ffffff;\n}",
            real_world_use_case: "Brand palettes and accessible high-contrast buttons rely on consistent hex/RGB color tokens.",
            practice_exercise: "Create a banner class with a two-color linear-gradient background and white text.",
            quiz_question: "Which CSS function creates a smooth color transition across an element's background?",
            quiz_options: ["color-fade()", "linear-gradient()", "bg-blend()", "rgb-mix()"],
            quiz_answer_index: 1
          },
          {
            slug: "css-box-model",
            title: "Box Model",
            objectives: "Understand content, padding, border, margin, and why box-sizing: border-box prevents layout surprises.",
            explanation: "Every HTML element is a rectangular box made of Content, Padding (inner space), Border, and Margin (outer space). Setting box-sizing: border-box includes padding and border inside the declared width.",
            practical_example: "Applying * { box-sizing: border-box; } ensures a 300px card stays 300px wide even after adding 20px padding.",
            code_example: "* {\n  box-sizing: border-box;\n}\n.box {\n  width: 300px;\n  padding: 20px;\n  border: 2px solid #cbd5e1;\n}",
            real_world_use_case: "Prevents horizontal scrollbars and broken multi-column grids in responsive layouts.",
            practice_exercise: "Create two 200px boxes with 20px padding—one with content-box and one with border-box—and compare their total width.",
            quiz_question: "What does box-sizing: border-box do?",
            quiz_options: [
              "Removes all borders",
              "Includes padding and border within the element's declared width and height",
              "Converts inline elements to block",
              "Adds a drop shadow automatically"
            ],
            quiz_answer_index: 1
          },
          {
            slug: "css-margin-and-padding",
            title: "Margin and Padding",
            objectives: "Control outer spacing (margin) and inner breathing room (padding), including shorthand syntax.",
            explanation: "Padding adds space inside an element's border; margin adds space outside the border between neighboring elements. Shorthand accepts 1, 2 (top/bottom, left/right), or 4 values (top, right, bottom, left). margin: 0 auto centers block elements with a set width.",
            practical_example: "Centering a 900px container using margin: 0 auto and giving cards 24px internal padding.",
            code_example: ".container {\n  max-width: 900px;\n  margin: 0 auto;\n  padding: 24px 16px;\n}",
            real_world_use_case: "Clean whitespace makes dashboards and forms effortless to scan.",
            practice_exercise: "Center a 600px div horizontally using margin: 0 auto and add 20px padding inside it.",
            quiz_question: "Which property adds space INSIDE an element's border?",
            quiz_options: ["margin", "padding", "gap", "outline"],
            quiz_answer_index: 1
          },
          {
            slug: "css-display-and-positioning",
            title: "Display and Positioning",
            objectives: "Compare block, inline, inline-block, and position values (relative, absolute, fixed, sticky).",
            explanation: "display controls how elements flow (block takes full width, inline flows with text, inline-block allows width/height). position: sticky keeps headers pinned while scrolling; position: fixed pins modals or floating buttons to the viewport.",
            practical_example: "SkillConnect's navbar uses position: sticky; top: 0; so navigation stays accessible as you scroll.",
            code_example: ".header {\n  position: sticky;\n  top: 0;\n  z-index: 1000;\n}",
            real_world_use_case: "Sticky headers, modal overlays (position: fixed), and notification badges (position: absolute inside relative).",
            practice_exercise: "Build a sticky header that stays at top: 0 when you scroll down a long page.",
            quiz_question: "Which position value keeps a header pinned to the top only after scrolling reaches it?",
            quiz_options: ["static", "relative", "sticky", "absolute"],
            quiz_answer_index: 2
          },
          {
            slug: "css-flexbox",
            title: "Flexbox",
            objectives: "Align items in one dimension (row or column) using display: flex, justify-content, align-items, and gap.",
            explanation: "Flexbox excels at 1D layouts like navbars, button groups, and card headers. justify-content aligns along the main axis (horizontal in a row), while align-items aligns along the cross axis (vertical in a row).",
            practical_example: "Placing the SkillConnect logo on the left and navigation links on the right with justify-content: space-between.",
            code_example: ".navbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n}",
            real_world_use_case: "Navigation bars, form toolbars, and centering modal dialogs.",
            practice_exercise: "Create a horizontal navbar with 3 links spaced evenly using display: flex and gap: 16px.",
            quiz_question: "Which Flexbox property controls alignment along the main axis?",
            quiz_options: ["align-items", "justify-content", "flex-wrap", "grid-template"],
            quiz_answer_index: 1
          },
          {
            slug: "css-grid",
            title: "Grid",
            objectives: "Build two-dimensional responsive card layouts using display: grid, grid-template-columns, and auto-fit.",
            explanation: "CSS Grid handles rows and columns simultaneously. Combining repeat(auto-fit, minmax(240px, 1fr)) automatically adjusts how many cards fit per row based on screen width—no extra media queries needed.",
            practical_example: "SkillConnect's .card-grid uses CSS Grid so cards wrap gracefully from 3 columns on desktop to 1 column on mobile.",
            code_example: ".card-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 24px;\n}",
            real_world_use_case: "Product catalogs, job boards, and analytics dashboards.",
            practice_exercise: "Build a 6-card grid using repeat(auto-fit, minmax(220px, 1fr)) and resize your browser window to watch it wrap.",
            quiz_question: "Which CSS Grid function creates flexible columns that wrap automatically?",
            quiz_options: ["repeat(auto-fit, minmax(...))", "flex-direction", "grid-float", "auto-column"],
            quiz_answer_index: 0
          },
          {
            slug: "css-responsive-design",
            title: "Responsive Design",
            objectives: "Adapt layouts for mobile, tablet, and desktop screens using @media queries and fluid units.",
            explanation: "Responsive design ensures a site looks great on any device. Use relative units (%, rem, clamp()) and @media (max-width: 768px) rules to stack multi-column layouts into single columns on smaller screens.",
            practical_example: "Stacking a 2-column contact form into 1 column on screens narrower than 600px.",
            code_example: "@media (max-width: 768px) {\n  .navbar {\n    flex-direction: column;\n  }\n}",
            real_world_use_case: "Over half of job-portal traffic comes from mobile phones, making responsive design essential.",
            practice_exercise: "Write a @media (max-width: 768px) rule that changes a 3-column grid into 1 column.",
            quiz_question: "What does @media (max-width: 768px) target?",
            quiz_options: [
              "Screens wider than 768px",
              "Screens 768px wide or narrower",
              "Only print stylesheets",
              "Only 4K monitors"
            ],
            quiz_answer_index: 1
          },
          {
            slug: "css-animations",
            title: "Animations",
            objectives: "Add smooth hover transitions and @keyframes animations without hurting performance.",
            explanation: "Use transition for smooth state changes (like hover lift) and @keyframes for multi-step animations. Prefer animating transform and opacity because browsers accelerate them smoothly.",
            practical_example: "Lifting a course card slightly on hover with transform: translateY(-5px) and transition: 0.3s ease.",
            code_example: ".card {\n  transition: transform 0.25s ease;\n}\n.card:hover {\n  transform: translateY(-5px);\n}",
            real_world_use_case: "Micro-interactions give users immediate visual feedback when hovering or clicking buttons.",
            practice_exercise: "Add a 0.3s ease transition on a button that scales it to 1.03 on hover.",
            quiz_question: "Which CSS rule defines multi-step animation sequences?",
            quiz_options: ["@media", "@keyframes", "@transition", "@animate"],
            quiz_answer_index: 1
          }
        ]
      },
      {
        slug: "javascript",
        title: "JavaScript",
        description: "Master programming fundamentals, DOM manipulation, events, ES6 syntax, and asynchronous API fetching.",
        icon: "⚡",
        sort_order: 3,
        topics: [
          {
            slug: "js-introduction-and-syntax",
            title: "Introduction and Syntax",
            objectives: "Understand JavaScript's role in the browser, statements, comments, and console.log() debugging.",
            explanation: "JavaScript adds interactivity to web pages—handling button clicks, validating forms, and fetching live data from APIs. Statements end with semicolons (optional but recommended), and console.log() prints values to the browser DevTools console.",
            practical_example: "Printing a startup message in script.js to confirm your script loaded.",
            code_example: "// Single-line comment\nconsole.log(\"SkillConnect JavaScript loaded!\");",
            real_world_use_case: "Every interactive web app—from search bars to live dashboards—runs JavaScript.",
            practice_exercise: "Open your browser's DevTools Console and run console.log(\"Hello SkillConnect\").",
            quiz_question: "Which method outputs debugging messages to the browser developer console?",
            quiz_options: ["print()", "console.log()", "echo()", "alert.log()"],
            quiz_answer_index: 1
          },
          {
            slug: "js-variables-and-data-types",
            title: "Variables and Data Types",
            objectives: "Declare variables with const and let, and recognize string, number, boolean, null, and undefined.",
            explanation: "Use const by default for values that shouldn't be reassigned, and let when a value needs to change. Avoid var in modern code. Core primitive types include string, number, boolean, null, and undefined.",
            practical_example: "Storing a course title in a const and a learner's score in a let.",
            code_example: "const portalName = \"SkillConnect\";\nlet completedTopics = 0;\nconst isLoggedIn = true;",
            real_world_use_case: "Storing user session state, form values, and configuration constants.",
            practice_exercise: "Declare a const for your name and a let variable for your age, then log both.",
            quiz_question: "Which keyword should you use by default for variables that are not reassigned?",
            quiz_options: ["var", "let", "const", "static"],
            quiz_answer_index: 2
          },
          {
            slug: "js-operators",
            title: "Operators",
            objectives: "Use arithmetic (+, -, *, /), comparison (===, !==), and logical (&&, ||, !) operators safely.",
            explanation: "Always prefer strict equality (===) over loose equality (==) so JavaScript does not unexpectedly convert types (e.g., \"5\" == 5 is true, but \"5\" === 5 is false). Logical && (AND) and || (OR) combine conditions.",
            practical_example: "Checking if a user is logged in AND has the admin role: isLoggedIn && user.role === \"admin\".",
            code_example: "const passed = 8 >= 5 && \"admin\" === \"admin\";\nconsole.log(passed); // true",
            real_world_use_case: "Form validation, price calculations, and permission checks.",
            practice_exercise: "Test \"10\" == 10 vs \"10\" === 10 in the console and observe the difference.",
            quiz_question: "Which operator checks both value AND data type equality in JavaScript?",
            quiz_options: ["=", "==", "===", "!="],
            quiz_answer_index: 2
          },
          {
            slug: "js-conditions",
            title: "Conditions",
            objectives: "Control program flow using if, else if, else, and ternary (? :) expressions.",
            explanation: "Conditional statements let your code make decisions based on data. If a condition is truthy, the if block runs; otherwise else if or else runs.",
            practical_example: "Showing 'Admin' link in the navbar only when user.role === \"admin\".",
            code_example: "const score = 85;\nif (score >= 80) {\n  console.log(\"Distinction\");\n} else if (score >= 50) {\n  console.log(\"Pass\");\n} else {\n  console.log(\"Needs Review\");\n}",
            real_world_use_case: "Routing users, displaying error messages, and toggling UI states.",
            practice_exercise: "Write an if/else check that prints 'Adult' if age >= 18, otherwise 'Youth'.",
            quiz_question: "Which keyword runs a fallback block when all preceding if/else if conditions are false?",
            quiz_options: ["default", "otherwise", "else", "finally"],
            quiz_answer_index: 2
          },
          {
            slug: "js-loops",
            title: "Loops",
            objectives: "Iterate over sequences using for, while, and for...of loops.",
            explanation: "Loops repeat a block of code multiple times. Use for...of to loop cleanly through array items, or a classic for loop when you need an index counter.",
            practical_example: "Rendering each skill card from a database array onto the page.",
            code_example: "const skills = [\"HTML\", \"CSS\", \"JavaScript\"];\nfor (const skill of skills) {\n  console.log(\"Learning:\", skill);\n}",
            real_world_use_case: "Processing lists of jobs, calculating totals, and validating multiple form fields.",
            practice_exercise: "Write a for loop that prints numbers 1 through 5 to the console.",
            quiz_question: "Which loop syntax is ideal for iterating directly over values in an array?",
            quiz_options: ["for...of", "switch", "try...catch", "if...else"],
            quiz_answer_index: 0
          },
          {
            slug: "js-functions",
            title: "Functions",
            objectives: "Write reusable functions using function declarations, parameters, return values, and arrow functions.",
            explanation: "Functions bundle reusable logic into named blocks. Parameters accept inputs, and return sends back a result. Arrow functions (const add = (a, b) => a + b) provide a concise syntax.",
            practical_example: "A reusable escapeHtml(value) helper function that sanitizes user text before rendering.",
            code_example: "function greetLearner(name) {\n  return `Welcome back, ${name}!`;\n}\nconst add = (a, b) => a + b;\nconsole.log(greetLearner(\"Asha\"));",
            real_world_use_case: "Keeping code modular, testable, and free of duplication.",
            practice_exercise: "Write an arrow function calculatePercent(done, total) that returns the rounded completion percentage.",
            quiz_question: "What keyword sends a value back from a function to its caller?",
            quiz_options: ["send", "output", "return", "yield-back"],
            quiz_answer_index: 2
          },
          {
            slug: "js-arrays",
            title: "Arrays",
            objectives: "Store ordered lists and transform them with .push(), .map(), .filter(), and .find().",
            explanation: "Arrays hold ordered collections in square brackets []. Modern array methods like .filter() keep matching items and .map() transform every item into a new array—without mutating the original.",
            practical_example: "Filtering job listings to show only 'Local' opportunities using resources.filter(r => r.location === 'Local').",
            code_example: "const jobs = [\n  { title: \"Web Dev\", location: \"Local\" },\n  { title: \"Cloud Ops\", location: \"Remote\" }\n];\nconst localJobs = jobs.filter((j) => j.location === \"Local\");",
            real_world_use_case: "Searching, sorting, and rendering dynamic lists from REST APIs.",
            practice_exercise: "Given [10, 25, 40, 5], use .filter() to keep only numbers >= 20.",
            quiz_question: "Which array method creates a new array containing only elements that pass a test?",
            quiz_options: [".map()", ".filter()", ".push()", ".join()"],
            quiz_answer_index: 1
          },
          {
            slug: "js-objects",
            title: "Objects",
            objectives: "Represent structured entities with key-value pairs, dot/bracket notation, and destructuring.",
            explanation: "Objects group related properties in curly braces {}. Access properties with dot notation (user.name) or destructure them cleanly (const { name, role } = user).",
            practical_example: "Representing a learner profile or an API JSON response.",
            code_example: "const learner = {\n  name: \"Ravi\",\n  track: \"Web Development\",\n  completed: 5\n};\nconst { name, track } = learner;\nconsole.log(`${name} is studying ${track}`);",
            real_world_use_case: "JSON payloads sent between frontend and Node.js/MySQL backends are objects.",
            practice_exercise: "Create a course object with title, duration, and level properties, then destructure title and level.",
            quiz_question: "How do you extract the 'name' property from const user = { name: 'Ana' } using destructuring?",
            quiz_options: ["const [name] = user", "const { name } = user", "const name <- user", "user.extract('name')"],
            quiz_answer_index: 1
          },
          {
            slug: "js-dom-manipulation",
            title: "DOM Manipulation",
            objectives: "Select elements with document.querySelector() and safely update textContent, classes, and attributes.",
            explanation: "The DOM (Document Object Model) is the browser's live tree of HTML elements. Use document.getElementById() or document.querySelector() to grab elements, and prefer .textContent over .innerHTML for user-supplied text to prevent XSS.",
            practical_example: "Updating a progress bar's width and percentage label when a topic is completed.",
            code_example: "const statusEl = document.getElementById(\"status\");\nstatusEl.textContent = \"Topic marked as completed!\";\nstatusEl.classList.add(\"success\");",
            real_world_use_case: "Updating counters, showing/hiding modals, and rendering live search results.",
            practice_exercise: "Select an <h1> element by ID and change its textContent using JavaScript.",
            quiz_question: "Which property safely inserts plain text without parsing it as HTML?",
            quiz_options: ["innerHTML", "outerHTML", "textContent", "insertAdjacentHTML"],
            quiz_answer_index: 2
          },
          {
            slug: "js-events",
            title: "Events",
            objectives: "Respond to user actions (click, submit, input, keydown) using addEventListener().",
            explanation: "Events notify your code when users interact with the page. Always use addEventListener() and call event.preventDefault() on form submissions when handling them via fetch() instead of full page reload.",
            practical_example: "Closing a modal when the user presses the Escape key or submits a search query.",
            code_example: "document.getElementById(\"applyForm\").addEventListener(\"submit\", (event) => {\n  event.preventDefault();\n  console.log(\"Form handled via JS!\");\n});",
            real_world_use_case: "Interactive quizzes, live search filtering, and modal keyboard navigation.",
            practice_exercise: "Attach a click event listener to a button that toggles a CSS class on a card.",
            quiz_question: "What does event.preventDefault() do inside a form submit listener?",
            quiz_options: [
              "Deletes the form inputs",
              "Stops the browser's default page reload on submit",
              "Submits the form twice",
              "Clears localStorage"
            ],
            quiz_answer_index: 1
          },
          {
            slug: "js-es6-fundamentals",
            title: "ES6 Fundamentals",
            objectives: "Use template literals, spread syntax (...), default parameters, and modules.",
            explanation: "ES6 modernized JavaScript with template literals (`Hello ${name}`), spread syntax ({ ...obj, updated: true }) for copying objects/arrays, and default function parameters.",
            practical_example: "Merging default fetch headers with a custom Authorization header using spread syntax.",
            code_example: "const baseHeaders = { \"Content-Type\": \"application/json\" };\nconst authHeaders = { ...baseHeaders, Authorization: \"Bearer token\" };",
            real_world_use_case: "React, Node.js, and modern browser codebases rely heavily on ES6 syntax.",
            practice_exercise: "Use the spread operator (...) to combine two arrays [1, 2] and [3, 4] into one.",
            quiz_question: "Which syntax embeds variables directly inside backtick strings?",
            quiz_options: ["`${variable}`", "\"#{variable}\"", "'%(variable)'", "@{variable}"],
            quiz_answer_index: 0
          },
          {
            slug: "js-async-javascript",
            title: "Async JavaScript",
            objectives: "Fetch data from APIs using Promises, async/await, fetch(), and try/catch error handling.",
            explanation: "Network requests take time, so JavaScript handles them asynchronously without freezing the UI. Marking a function async lets you await fetch() responses and handle errors cleanly with try/catch.",
            practical_example: "Loading live job listings from /api/resources and displaying a friendly error if the network fails.",
            code_example: "async function loadJobs() {\n  try {\n    const res = await fetch(\"/api/resources?type=job\");\n    const data = await res.json();\n    console.log(data.resources);\n  } catch (err) {\n    console.error(\"Failed to load jobs:\", err);\n  }\n}",
            real_world_use_case: "Communicating with Express REST APIs and saving learner progress to MySQL.",
            practice_exercise: "Write an async function that fetches /api/health and logs the JSON response.",
            quiz_question: "Which keyword pauses execution inside an async function until a Promise settles?",
            quiz_options: ["defer", "wait", "await", "pause"],
            quiz_answer_index: 2
          }
        ]
      },
      {
        slug: "react",
        title: "React",
        description: "Build component-driven user interfaces with JSX, props, state, and hooks.",
        icon: "⚛️",
        sort_order: 4,
        topics: [
          {
            slug: "react-components-and-jsx",
            title: "Components and JSX",
            objectives: "Understand reusable React function components and JSX syntax.",
            explanation: "React breaks UIs into independent, reusable pieces called components. Components return JSX—a syntax that looks like HTML inside JavaScript.",
            practical_example: "Creating a reusable <CourseCard /> component rendered for every course in an array.",
            code_example: "function CourseCard({ title, category }) {\n  return (\n    <article className=\"card\">\n      <h3>{title}</h3>\n      <span>{category}</span>\n    </article>\n  );\n}",
            real_world_use_case: "Single-page applications, dashboards, and interactive learning platforms.",
            practice_exercise: "Sketch a <JobCard /> component that accepts title and location props.",
            quiz_question: "In JSX, which attribute is used instead of HTML's 'class'?",
            quiz_options: ["cssClass", "className", "styleClass", "classList"],
            quiz_answer_index: 1
          },
          {
            slug: "react-props-and-state",
            title: "Props and State",
            objectives: "Distinguish read-only props from mutable component state using useState().",
            explanation: "Props pass data down from parent to child components, while state (useState) stores data that changes over time inside a component, triggering re-renders when updated.",
            practical_example: "Tracking whether a topic is marked completed using const [completed, setCompleted] = useState(false).",
            code_example: "const [count, setCount] = useState(0);\nreturn <button onClick={() => setCount(count + 1)}>Clicked {count}</button>;",
            real_world_use_case: "Form inputs, filter toggles, and shopping carts.",
            practice_exercise: "Explain the difference between props and state in one sentence.",
            quiz_question: "Which React hook lets a function component store and update local state?",
            quiz_options: ["useEffect", "useState", "useProps", "useContext"],
            quiz_answer_index: 1
          },
          {
            slug: "react-hooks-and-effects",
            title: "Hooks and Side Effects",
            objectives: "Fetch API data on component mount using useEffect().",
            explanation: "useEffect runs side effects—such as fetching data from an API or subscribing to events—after React renders. Passing an empty dependency array [] runs it once on mount.",
            practical_example: "Fetching /api/resources when a JobsPage component first loads.",
            code_example: "useEffect(() => {\n  fetch(\"/api/resources\").then(r => r.json()).then(setData);\n}, []);",
            real_world_use_case: "Syncing React UIs with backend REST APIs and browser storage.",
            practice_exercise: "Write a useEffect hook that logs 'Component mounted' once.",
            quiz_question: "What does passing [] as the second argument to useEffect do?",
            quiz_options: [
              "Runs the effect on every keystroke",
              "Runs the effect only once after initial mount",
              "Disables the component",
              "Clears state"
            ],
            quiz_answer_index: 1
          }
        ]
      },
      {
        slug: "backend-development",
        title: "Backend Development",
        description: "Build secure REST APIs with Node.js, Express.js, middleware, and JWT authentication.",
        icon: "🖥️",
        sort_order: 5,
        topics: [
          {
            slug: "backend-nodejs-express",
            title: "Node.js & Express Basics",
            objectives: "Understand server-side JavaScript with Node.js and creating an Express HTTP server.",
            explanation: "Node.js runs JavaScript on the server. Express.js is a lightweight framework that simplifies defining routes, parsing JSON bodies, and serving static files.",
            practical_example: "SkillConnect's server.js uses Express to serve public/ files and mount /api routes.",
            code_example: "const express = require(\"express\");\nconst app = express();\napp.get(\"/api/health\", (req, res) => res.json({ ok: true }));\napp.listen(3000);",
            real_world_use_case: "Powering REST APIs, authentication servers, and microservices.",
            practice_exercise: "Write a minimal Express route GET /hello that returns { message: \"Hello\" }.",
            quiz_question: "Which Express method parses incoming JSON request bodies?",
            quiz_options: ["express.json()", "express.textOnly()", "express.html()", "express.parse()"],
            quiz_answer_index: 0
          },
          {
            slug: "backend-rest-apis",
            title: "REST APIs & Routing",
            objectives: "Map CRUD operations to HTTP methods (GET, POST, PUT/PATCH, DELETE) and status codes.",
            explanation: "REST APIs use standard HTTP verbs: GET to read, POST to create, PUT/PATCH to update, and DELETE to remove. Return clear status codes like 200 (OK), 201 (Created), 400 (Bad Request), 401 (Unauthorized), 403 (Forbidden), and 404 (Not Found).",
            practical_example: "POST /api/applications creates a job application and returns 201, or 409 if already applied.",
            code_example: "router.get(\"/:id\", async (req, res) => {\n  res.json({ id: req.params.id });\n});",
            real_world_use_case: "Clean API contracts allow web, mobile, and admin clients to share one backend.",
            practice_exercise: "Match Create, Read, Update, and Delete to their corresponding HTTP methods.",
            quiz_question: "Which HTTP status code indicates a new resource was successfully created?",
            quiz_options: ["200", "201", "400", "404"],
            quiz_answer_index: 1
          },
          {
            slug: "backend-middleware-auth",
            title: "Middleware & Authentication",
            objectives: "Protect routes using Express middleware, bcrypt password hashing, and JWT tokens.",
            explanation: "Middleware functions run before route handlers to verify tokens, enforce admin roles, or validate input. Never store plain-text passwords—always hash them with bcrypt.",
            practical_example: "SkillConnect uses authenticateToken and requireAdmin before admin endpoints.",
            code_example: "router.post(\"/\", authenticateToken, requireAdmin, (req, res) => {\n  res.status(201).json({ success: true });\n});",
            real_world_use_case: "Securing user accounts, private dashboards, and admin consoles.",
            practice_exercise: "Explain why passwords must be hashed with bcrypt instead of stored in plain text.",
            quiz_question: "What status code should an API return when a logged-in learner tries to access an admin-only route?",
            quiz_options: ["200", "401", "403", "500"],
            quiz_answer_index: 2
          }
        ]
      },
      {
        slug: "database",
        title: "Database",
        description: "Design relational schemas, write SQL queries, and connect Node.js securely to MySQL.",
        icon: "🗄️",
        sort_order: 6,
        topics: [
          {
            slug: "db-relational-sql",
            title: "Relational Databases & SQL",
            objectives: "Understand tables, primary keys, foreign keys, and constraints in MySQL.",
            explanation: "Relational databases store structured data in tables linked by primary and foreign keys. Constraints like UNIQUE and FOREIGN KEY enforce data integrity automatically at the database level.",
            practical_example: "SkillConnect's applications table links user_id to users(id) and resource_id to resources(id).",
            code_example: "CREATE TABLE IF NOT EXISTS users (\n  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,\n  email VARCHAR(190) NOT NULL UNIQUE\n);",
            real_world_use_case: "Preventing orphan records and duplicate applications.",
            practice_exercise: "Identify the primary key and foreign keys in SkillConnect's applications table.",
            quiz_question: "Which constraint ensures no two users can register with the exact same email?",
            quiz_options: ["INDEX", "UNIQUE", "DEFAULT", "AUTO_INCREMENT"],
            quiz_answer_index: 1
          },
          {
            slug: "db-crud-and-joins",
            title: "SQL CRUD Queries & Joins",
            objectives: "Write SELECT, INSERT, UPDATE, DELETE, and JOIN queries.",
            explanation: "SQL lets you query and combine data across tables. JOIN combines rows from related tables—for example, joining applications with resources to display the job title alongside application status.",
            practical_example: "Fetching a learner's applications with job titles using JOIN resources r ON r.id = a.resource_id.",
            code_example: "SELECT a.id, a.status, r.title\nFROM applications a\nJOIN resources r ON r.id = a.resource_id\nWHERE a.user_id = ?;",
            real_world_use_case: "Reporting dashboards, user histories, and search filters.",
            practice_exercise: "Write a SELECT query to list all active jobs ordered by created_at DESC.",
            quiz_question: "Which SQL clause combines rows from two tables based on a related column?",
            quiz_options: ["GROUP BY", "JOIN", "ORDER BY", "LIMIT"],
            quiz_answer_index: 1
          },
          {
            slug: "db-nodejs-mysql",
            title: "Connecting Node.js to MySQL",
            objectives: "Use mysql2/promise connection pools and parameterized queries (?) to prevent SQL injection.",
            explanation: "A connection pool reuses database connections efficiently. Always pass user input as ? placeholders rather than concatenating strings—this prevents SQL injection attacks.",
            practical_example: "pool.query(\"SELECT * FROM resources WHERE type = ?\", [type])",
            code_example: "const [rows] = await pool.query(\n  \"SELECT id, title FROM resources WHERE type = ? AND is_active = 1\",\n  [\"job\"]\n);",
            real_world_use_case: "Every secure Node.js + MySQL backend uses parameterized queries.",
            practice_exercise: "Rewrite \"SELECT * FROM users WHERE email = '\" + email + \"'\" using a safe ? placeholder.",
            quiz_question: "Why should you always use ? placeholders in mysql2 queries?",
            quiz_options: [
              "To make queries longer",
              "To prevent SQL injection attacks",
              "To disable indexes",
              "To avoid using async/await"
            ],
            quiz_answer_index: 1
          }
        ]
      }
    ]
  },
  {
    slug: "programming-languages",
    title: "Programming Languages",
    description: "Build strong problem-solving foundations with Python, C, and Java fundamentals.",
    icon: "🐍",
    sort_order: 2,
    modules: [
      {
        slug: "python-basics",
        title: "Python Basics",
        description: "Learn clean Python syntax, variables, loops, and functions for automation and data.",
        icon: "🐍",
        sort_order: 1,
        topics: [
          {
            slug: "python-intro-syntax",
            title: "Python Syntax & Variables",
            objectives: "Write clean, indented Python code using variables, strings, and lists.",
            explanation: "Python uses indentation instead of curly braces to define code blocks, making it one of the most beginner-friendly languages for automation, scripting, and data analysis.",
            practical_example: "Looping over a list of courses and printing each title.",
            code_example: "courses = [\"Web Dev\", \"Data Analytics\"]\nfor c in courses:\n    print(f\"Course: {c}\")",
            real_world_use_case: "Data science, backend APIs, and task automation scripts.",
            practice_exercise: "Write a Python loop that prints numbers 1 to 5.",
            quiz_question: "How does Python define code blocks inside loops and functions?",
            quiz_options: ["Curly braces {}", "Indentation (spaces)", "Semicolons ;", "begin/end keywords"],
            quiz_answer_index: 1
          }
        ]
      },
      {
        slug: "c-and-java-fundamentals",
        title: "C & Java Fundamentals",
        description: "Understand strong typing, memory basics, and object-oriented programming concepts.",
        icon: "☕",
        sort_order: 2,
        topics: [
          {
            slug: "c-java-core-concepts",
            title: "Types, Loops & OOP Basics",
            objectives: "Understand compiled vs interpreted languages and basic classes/objects.",
            explanation: "C teaches how memory and loops work close to the hardware, while Java introduces Object-Oriented Programming (classes, objects, encapsulation) used in enterprise backends and Android.",
            practical_example: "Defining a Learner class in Java with name and email fields.",
            code_example: "public class Learner {\n  String name;\n  public Learner(String name) { this.name = name; }\n}",
            real_world_use_case: "Enterprise systems, embedded devices, and technical coding interviews.",
            practice_exercise: "Write a simple class or struct representing a Job with title and location.",
            quiz_question: "In OOP, what is a blueprint for creating objects called?",
            quiz_options: ["A variable", "A class", "A loop", "A package"],
            quiz_answer_index: 1
          }
        ]
      }
    ]
  },
  {
    slug: "communication-skills",
    title: "Communication Skills",
    description: "Strengthen workplace speaking, active listening, professional writing, and teamwork.",
    icon: "🗣️",
    sort_order: 3,
    modules: [
      {
        slug: "workplace-communication",
        title: "Workplace Communication",
        description: "Master clear speaking, active listening, and professional email etiquette.",
        icon: "✉️",
        sort_order: 1,
        topics: [
          {
            slug: "comm-professional-emails",
            title: "Professional Emails & Etiquette",
            objectives: "Structure clear, polite emails with concise subject lines and actionable requests.",
            explanation: "Good workplace emails start with a specific subject line, a polite greeting, a brief 2-3 sentence purpose, any needed details or deadlines, and a clear sign-off.",
            practical_example: "Emailing a local employer to follow up on an internship application.",
            code_example: "Subject: Follow-up: Web Development Intern Application – [Your Name]\n\nDear Hiring Team,\nI applied for the Web Development Intern role on [Date] and wanted to reaffirm my interest...",
            real_world_use_case: "Communicating with recruiters, mentors, and team members.",
            practice_exercise: "Draft a 4-sentence email inquiring about a local vocational training schedule.",
            quiz_question: "What makes an email subject line effective?",
            quiz_options: [
              "Writing 'URGENT' in all caps",
              "Leaving it blank",
              "Summarizing the exact topic concisely",
              "Writing the entire message in the subject"
            ],
            quiz_answer_index: 2
          },
          {
            slug: "comm-active-listening",
            title: "Active Listening & Presentations",
            objectives: "Practice structured speaking, eye contact, and summarizing key points.",
            explanation: "Effective communication is 50% listening. Paraphrasing what a colleague or interviewer asked ensures you answer the exact question clearly and concisely.",
            practical_example: "Summarizing requirements in a team standup before starting a coding task.",
            code_example: "3-Part Presentation Formula:\n1. Context (What problem are we solving?)\n2. Action (What did we build/learn?)\n3. Result (What is the outcome?)",
            real_world_use_case: "Team meetings, client demos, and group projects.",
            practice_exercise: "Practice explaining your favorite project in 60 seconds using Context -> Action -> Result.",
            quiz_question: "What is a key habit of active listening?",
            quiz_options: [
              "Interrupting to share your opinion",
              "Checking your phone while someone speaks",
              "Summarizing or clarifying what the speaker said",
              "Speaking as fast as possible"
            ],
            quiz_answer_index: 2
          }
        ]
      }
    ]
  },
  {
    slug: "interview-preparation",
    title: "Interview Preparation",
    description: "Prepare resumes, STAR behavioral answers, and technical interview confidence.",
    icon: "🎯",
    sort_order: 4,
    modules: [
      {
        slug: "interview-readiness",
        title: "Resume & Interview Readiness",
        description: "Build an ATS-friendly resume and master HR and technical interviews.",
        icon: "📝",
        sort_order: 1,
        topics: [
          {
            slug: "interview-resume-building",
            title: "Resume & Portfolio Essentials",
            objectives: "Create a clean 1-page resume highlighting skills, projects, and measurable outcomes.",
            explanation: "Keep your resume to 1 page for entry-level roles. Lead with contact info, a 2-line summary, technical/vocational skills, 2-3 concrete projects (with links), and education.",
            practical_example: "Describing SkillConnect on your resume: 'Built a full-stack portal using Node.js, Express, and MySQL with JWT authentication.'",
            code_example: "Action Verb + What You Built + Technology Used + Outcome\nExample: \"Built a searchable job portal using Express.js and MySQL, enabling instant category filtering.\"",
            real_world_use_case: "Applying for internships and entry-level developer/analyst roles.",
            practice_exercise: "Write 2 bullet points describing a project you built using the Action Verb + Tech + Outcome formula.",
            quiz_question: "What is the recommended resume length for entry-level candidates?",
            quiz_options: ["1 page", "4 pages", "10 pages", "Half a paragraph"],
            quiz_answer_index: 0
          },
          {
            slug: "interview-star-method",
            title: "HR & Behavioral Interviews (STAR)",
            objectives: "Answer behavioral questions clearly using Situation, Task, Action, and Result.",
            explanation: "Interviewers ask 'Tell me about a challenge you solved' to see how you work. Use STAR: Situation (context), Task (your goal), Action (what YOU did), Result (what improved).",
            practical_example: "Explaining how you debugged a broken form or collaborated on a college project.",
            code_example: "S: Our team's form didn't validate emails.\nT: I needed to prevent invalid submissions.\nA: I added client-side and Express validation.\nR: Invalid entries dropped to zero.",
            real_world_use_case: "HR rounds, internship interviews, and scholarship panels.",
            practice_exercise: "Write a 4-line STAR story about a time you learned a new skill quickly.",
            quiz_question: "In the STAR interview method, what does the 'A' stand for?",
            quiz_options: ["Application", "Action", "Achievement", "Assessment"],
            quiz_answer_index: 1
          }
        ]
      }
    ]
  }
];

const {
  EXTRA_WEB_MODULES,
  EXTRA_PROGRAMMING_MODULES,
  EXTRA_COMM_MODULES,
  EXTRA_INTERVIEW_MODULES,
  EXTRA_DOMAINS
} = require("./seedAdditionalDomains");

function buildCompleteLearningSeed() {
  const cloned = LEARNING_SEED.map((pathItem) => ({
    ...pathItem,
    modules: pathItem.modules.map((mod) => ({ ...mod, topics: [...mod.topics] }))
  }));

  const web = cloned.find((p) => p.slug === "web-development");
  if (web) {
    // Keep existing 'database' module if present or put Node.js & Express.js before Backend Development
    const backendMod = web.modules.find((m) => m.slug === "backend-development");
    if (backendMod) backendMod.sort_order = 7;
    const dbMod = web.modules.find((m) => m.slug === "database");
    if (dbMod) dbMod.sort_order = 8;
    web.modules.push(...EXTRA_WEB_MODULES);
    web.modules.sort((a, b) => a.sort_order - b.sort_order);
  }

  const prog = cloned.find((p) => p.slug === "programming-languages");
  if (prog) {
    const py = prog.modules.find((m) => m.slug === "python-basics");
    if (py) {
      py.title = "Python";
      py.sort_order = 4;
    }
    const cj = prog.modules.find((m) => m.slug === "c-and-java-fundamentals");
    if (cj) cj.sort_order = 6;
    prog.modules.push(...EXTRA_PROGRAMMING_MODULES);
    prog.modules.sort((a, b) => a.sort_order - b.sort_order);
  }

  const comm = cloned.find((p) => p.slug === "communication-skills");
  if (comm) {
    comm.sort_order = 9;
    comm.modules.push(...EXTRA_COMM_MODULES);
  }

  const interview = cloned.find((p) => p.slug === "interview-preparation");
  if (interview) {
    interview.sort_order = 10;
    interview.modules.push(...EXTRA_INTERVIEW_MODULES);
  }

  return [...cloned, ...EXTRA_DOMAINS].sort((a, b) => a.sort_order - b.sort_order);
}

module.exports = buildCompleteLearningSeed();
