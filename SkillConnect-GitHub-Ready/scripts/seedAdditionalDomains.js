// Additional Learning Hub domains & starter courses completing the 10 core domains.
// Imported and merged by scripts/seedLearningData.js without overwriting existing topics.

const EXTRA_WEB_MODULES = [
  {
    slug: "nodejs",
    title: "Node.js",
    description: "Run JavaScript on the server with modules, npm packages, async I/O, and environment config.",
    icon: "🟢",
    level: "intermediate",
    estimated_hours: "4 hours",
    sort_order: 5,
    topics: [
      {
        slug: "nodejs-runtime-and-modules",
        title: "Node.js Runtime & CommonJS Modules",
        unit_name: "Server Foundations",
        objectives: "Understand the Node.js event loop, built-in fs/path modules, and require/module.exports.",
        explanation: "Node.js executes JavaScript outside the browser using Chrome's V8 engine. It excels at non-blocking I/O operations such as API servers, database queries, and file scripts.",
        written_notes: "Key built-in modules: path (safe cross-platform file paths), fs/promises (async file reading/writing), and process.env (environment variables via dotenv).",
        practical_example: "SkillConnect uses require('./config/db') and path.join(__dirname, 'public') to wire modules cleanly.",
        code_example: "const path = require('node:path');\nconst publicDir = path.join(__dirname, 'public');\nconsole.log('Serving static files from:', publicDir);",
        real_world_use_case: "Backend REST APIs, CLI developer tools, and scheduled automation scripts.",
        practice_exercise: "Write a Node.js script that prints the current working directory and joins it with 'package.json'.",
        quiz_question: "Which Node.js built-in module safely builds file paths across Windows and Linux?",
        quiz_options: ["http", "path", "crypto", "url"],
        quiz_answer_index: 1
      },
      {
        slug: "nodejs-env-and-npm",
        title: "NPM & Environment Variables",
        unit_name: "Server Foundations",
        objectives: "Manage dependencies with package.json and store secrets safely in .env files.",
        explanation: "npm tracks project dependencies in package.json and package-lock.json. Never hardcode database passwords or API keys in source code—load them with dotenv from a gitignored .env file.",
        written_notes: "Always keep a .env.example template with placeholder keys so teammates know which environment variables are required.",
        practical_example: "Loading DB_PASSWORD and JWT_SECRET via require('dotenv').config() at the top of server.js.",
        code_example: "require('dotenv').config();\nconst port = process.env.PORT || 3000;\nconsole.log(`Server configured for port ${port}`);",
        real_world_use_case: "Separating local development credentials from staging and production servers.",
        practice_exercise: "List three values that belong in .env instead of server.js.",
        quiz_question: "Why should .env files never be committed to Git repositories?",
        quiz_options: [
          "They slow down Node.js startup",
          "They contain sensitive secrets like passwords and API keys",
          "Git cannot read text files",
          "npm deletes them automatically"
        ],
        quiz_answer_index: 1
      }
    ]
  },
  {
    slug: "expressjs",
    title: "Express.js",
    description: "Build structured Express routers, request validation, rate limiting, and error middleware.",
    icon: "🚂",
    level: "intermediate",
    estimated_hours: "4 hours",
    sort_order: 6,
    topics: [
      {
        slug: "expressjs-routers-and-validation",
        title: "Express Routers & Input Validation",
        unit_name: "API Architecture",
        objectives: "Split endpoints into modular express.Router() files and validate request payloads.",
        explanation: "As an API grows, placing every route in server.js becomes messy. express.Router() groups related endpoints (like /api/auth, /api/resources) into dedicated modules under routes/.",
        written_notes: "Always validate and trim req.body, req.query, and req.params before hitting the database. Return 400 Bad Request with a helpful message on invalid input.",
        practical_example: "SkillConnect separates routes into authRoutes.js, resourceRoutes.js, and learningRoutes.js.",
        code_example: "const express = require('express');\nconst router = express.Router();\nrouter.get('/ping', (req, res) => res.json({ success: true }));\nmodule.exports = router;",
        real_world_use_case: "Maintainable backend APIs in multi-feature web platforms.",
        practice_exercise: "Create a small Express router with a GET /:id route that validates id is a positive integer.",
        quiz_question: "Which Express class helps modularize route handlers across separate files?",
        quiz_options: ["express.Module()", "express.Router()", "express.Split()", "express.Pool()"],
        quiz_answer_index: 1
      }
    ]
  }
];

const EXTRA_PROGRAMMING_MODULES = [
  {
    slug: "c-programming",
    title: "C Programming",
    description: "Master C syntax, pointers, arrays, structs, and memory fundamentals.",
    icon: "⚙️",
    level: "beginner",
    estimated_hours: "6 hours",
    sort_order: 1,
    topics: [
      {
        slug: "c-basics-and-pointers",
        title: "C Fundamentals, Loops & Pointers",
        unit_name: "Core C",
        objectives: "Understand compiled C programs, variables, functions, and memory addresses.",
        explanation: "C is a fast, compiled language that gives direct control over memory. Variables occupy memory addresses; a pointer stores the address of another variable using * and &.",
        written_notes: "Format specifiers in printf/scanf: %d for int, %f for float, %s for strings, %p for pointer addresses.",
        practical_example: "Swapping two numbers in-place using pointers.",
        code_example: "#include <stdio.h>\nint main() {\n  int x = 10;\n  int *ptr = &x;\n  printf(\"Value: %d\\n\", *ptr);\n  return 0;\n}",
        real_world_use_case: "Operating systems, embedded microcontrollers, and database engines like MySQL.",
        practice_exercise: "Write a C loop that calculates the sum of numbers from 1 to 10.",
        quiz_question: "Which operator gets the memory address of a variable in C?",
        quiz_options: ["*", "&", "#", "->"],
        quiz_answer_index: 1
      }
    ]
  },
  {
    slug: "cpp-programming",
    title: "C++",
    description: "Learn C++ object-oriented programming, references, and the Standard Template Library (STL).",
    icon: "💠",
    level: "intermediate",
    estimated_hours: "6 hours",
    sort_order: 2,
    topics: [
      {
        slug: "cpp-stl-vectors-maps",
        title: "C++ Classes & STL Vectors",
        unit_name: "Modern C++",
        objectives: "Use std::vector, std::string, and basic classes in C++.",
        explanation: "C++ builds on C with classes, templates, and the Standard Template Library (STL). std::vector provides dynamic arrays that resize automatically and know their own .size().",
        written_notes: "Prefer range-based for loops (for (const auto& item : items)) and std::vector over raw arrays in modern C++.",
        practical_example: "Storing dynamic scores in a vector and sorting them with std::sort.",
        code_example: "#include <iostream>\n#include <vector>\nint main() {\n  std::vector<int> nums = {3, 1, 4};\n  nums.push_back(2);\n  std::cout << \"Count: \" << nums.size() << std::endl;\n}",
        real_world_use_case: "Game engines, competitive programming, and high-frequency systems.",
        practice_exercise: "Create a std::vector<std::string> of 3 skills and print each with a range-based loop.",
        quiz_question: "Which STL container represents a resizable dynamic array in C++?",
        quiz_options: ["std::array", "std::vector", "std::tuple", "std::bitset"],
        quiz_answer_index: 1
      }
    ]
  },
  {
    slug: "java-programming",
    title: "Java",
    description: "Build platform-independent applications using Java classes, inheritance, interfaces, and collections.",
    icon: "☕",
    level: "beginner",
    estimated_hours: "6 hours",
    sort_order: 3,
    topics: [
      {
        slug: "java-oop-collections",
        title: "Java OOP & Collections",
        unit_name: "Java Core",
        objectives: "Understand classes, constructors, interfaces, ArrayList, and HashMap.",
        explanation: "Java runs on the JVM (Java Virtual Machine) and enforces strong object-oriented design. Use ArrayList for ordered lists and HashMap for fast key-value lookups.",
        written_notes: "Four OOP pillars: Encapsulation, Abstraction, Inheritance, and Polymorphism.",
        practical_example: "Modeling an Internship opportunity class with encapsulated fields and getter methods.",
        code_example: "import java.util.*;\npublic class Demo {\n  public static void main(String[] args) {\n    List<String> skills = List.of(\"Java\", \"SQL\");\n    System.out.println(skills);\n  }\n}",
        real_world_use_case: "Enterprise web backends (Spring Boot), Android apps, and banking systems.",
        practice_exercise: "Write a Java class Course with title and hours fields and a constructor.",
        quiz_question: "Which Java collection stores unique keys mapped to values?",
        quiz_options: ["ArrayList", "HashMap", "LinkedList", "Stack"],
        quiz_answer_index: 1
      }
    ]
  },
  {
    slug: "js-language-basics",
    title: "JavaScript",
    description: "Core JavaScript programming concepts, closures, array transforms, and problem solving.",
    icon: "🟨",
    level: "beginner",
    estimated_hours: "5 hours",
    sort_order: 5,
    topics: [
      {
        slug: "js-lang-problem-solving",
        title: "JavaScript Logic, Scope & Array Methods",
        unit_name: "Language Core",
        objectives: "Master lexical scope, map/filter/reduce, and writing clean pure functions.",
        explanation: "Beyond DOM scripting, JavaScript is a versatile multi-paradigm language used on servers (Node.js) and mobile apps. Understanding block scope (let/const) and array pipelines (map/filter/reduce) is essential for interviews.",
        written_notes: "Pure functions avoid mutating inputs and always return the same output for the same arguments.",
        practical_example: "Calculating total completed lesson minutes using Array.prototype.reduce().",
        code_example: "const minutes = [15, 20, 10];\nconst total = minutes.reduce((sum, m) => sum + m, 0);\nconsole.log(total); // 45",
        real_world_use_case: "Full-stack Node.js services, React interfaces, and coding assessments.",
        practice_exercise: "Use .filter() and .map() to get uppercase titles of completed lessons.",
        quiz_question: "Which array method reduces an array of values down to a single accumulated value?",
        quiz_options: [".map()", ".some()", ".reduce()", ".slice()"],
        quiz_answer_index: 2
      }
    ]
  }
];

const EXTRA_DOMAINS = [
  {
    slug: "data-structures-and-algorithms",
    title: "Data Structures and Algorithms",
    description: "Master core problem-solving structures and algorithms for technical interviews and efficient software.",
    icon: "🧩",
    sort_order: 3,
    modules: [
      {
        slug: "dsa-arrays",
        title: "Arrays",
        description: "Contiguous memory indexing, prefix sums, sliding window, and two-pointer techniques.",
        icon: "📊",
        level: "beginner",
        estimated_hours: "4 hours",
        sort_order: 1,
        topics: [
          {
            slug: "dsa-arrays-two-pointers",
            title: "Array Traversal & Two Pointers",
            unit_name: "Linear Structures",
            objectives: "Understand O(1) index access, O(n) scans, and the two-pointer pattern.",
            explanation: "Arrays store elements in contiguous memory, giving instant O(1) lookup by index. The two-pointer pattern uses left and right indices to solve pair-sum or palindrome problems in O(n) time without nested loops.",
            written_notes: "Time complexities: Access O(1), Search O(n) unsorted / O(log n) sorted, Insert/Delete at middle O(n).",
            practical_example: "Finding two sorted numbers that add up to a target sum in linear time.",
            code_example: "function hasPairSum(nums, target) {\n  let l = 0, r = nums.length - 1;\n  while (l < r) {\n    const sum = nums[l] + nums[r];\n    if (sum === target) return true;\n    sum < target ? l++ : r--;\n  }\n  return false;\n}",
            real_world_use_case: "Image pixel buffers, time-series metrics, and leaderboard rankings.",
            practice_exercise: "Reverse an array in-place using left and right pointers.",
            quiz_question: "What is the time complexity of accessing an array element by index?",
            quiz_options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"],
            quiz_answer_index: 0
          }
        ]
      },
      {
        slug: "dsa-strings",
        title: "Strings",
        description: "Character manipulation, frequency maps, anagrams, and substring matching.",
        icon: "🔤",
        level: "beginner",
        estimated_hours: "3 hours",
        sort_order: 2,
        topics: [
          {
            slug: "dsa-strings-frequency-maps",
            title: "Strings & Character Frequency Maps",
            unit_name: "Text Processing",
            objectives: "Solve anagram and palindrome problems using hash maps.",
            explanation: "Strings are sequences of characters (immutable in JavaScript, Python, and Java). Counting character frequencies in a map lets you check anagrams in O(n) time instead of O(n log n) sorting.",
            written_notes: "Remember to normalize case or strip whitespace when specified by problem requirements.",
            practical_example: "Checking whether two words are anagrams using a frequency counter.",
            code_example: "function isAnagram(a, b) {\n  if (a.length !== b.length) return false;\n  const counts = {};\n  for (const ch of a) counts[ch] = (counts[ch] || 0) + 1;\n  for (const ch of b) {\n    if (!counts[ch]) return false;\n    counts[ch]--;\n  }\n  return true;\n}",
            real_world_use_case: "Search autocomplete, spell checkers, and input sanitizers.",
            practice_exercise: "Write a function to check if a string reads the same forwards and backwards.",
            quiz_question: "Why is a character frequency map faster than sorting for checking anagrams?",
            quiz_options: ["It runs in O(n) time vs O(n log n)", "It uses zero memory", "Strings cannot be sorted", "It runs in O(1) time"],
            quiz_answer_index: 0
          }
        ]
      },
      {
        slug: "dsa-linked-lists",
        title: "Linked Lists",
        description: "Singly & doubly linked nodes, pointer rewiring, and cycle detection.",
        icon: "🔗",
        level: "intermediate",
        estimated_hours: "4 hours",
        sort_order: 3,
        topics: [
          {
            slug: "dsa-linked-list-basics",
            title: "Singly Linked Lists & Fast/Slow Pointers",
            unit_name: "Pointer Structures",
            objectives: "Traverse, insert, reverse, and detect cycles in linked lists.",
            explanation: "A linked list stores nodes containing a value and a next pointer. Unlike arrays, inserting at the head is O(1), while random access takes O(n).",
            written_notes: "Use a dummy head node to simplify edge cases when inserting or deleting the first node.",
            practical_example: "Finding the middle node of a list in one pass using slow (+1) and fast (+2) pointers.",
            code_example: "function reverseList(head) {\n  let prev = null, curr = head;\n  while (curr) {\n    const next = curr.next;\n    curr.next = prev;\n    prev = curr;\n    curr = next;\n  }\n  return prev;\n}",
            real_world_use_case: "Browser history, music playlists, and LRU cache implementations.",
            practice_exercise: "Trace reverseList on 1 -> 2 -> 3 -> null step by step.",
            quiz_question: "What is the time complexity to insert a new node at the head of a singly linked list?",
            quiz_options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
            quiz_answer_index: 0
          }
        ]
      },
      {
        slug: "dsa-stacks-and-queues",
        title: "Stacks and Queues",
        description: "LIFO stacks, FIFO queues, balanced parentheses, and BFS scheduling.",
        icon: "📚",
        level: "beginner",
        estimated_hours: "3 hours",
        sort_order: 4,
        topics: [
          {
            slug: "dsa-stacks-queues-intro",
            title: "LIFO Stacks & FIFO Queues",
            unit_name: "Abstract Data Types",
            objectives: "Apply stacks (Last-In-First-Out) and queues (First-In-First-Out).",
            explanation: "A Stack pushes and pops from the top (LIFO)—ideal for undo history and matching brackets. A Queue enqueues at the back and dequeues from the front (FIFO)—ideal for task scheduling.",
            written_notes: "Stack: push, pop, peek. Queue: enqueue, dequeue, front.",
            practical_example: "Validating balanced brackets '({[]})' using a stack.",
            code_example: "function isValidBrackets(str) {\n  const stack = [], pairs = { ')': '(', ']': '[', '}': '{' };\n  for (const ch of str) {\n    if ('([{'.includes(ch)) stack.push(ch);\n    else if (stack.pop() !== pairs[ch]) return false;\n  }\n  return stack.length === 0;\n}",
            real_world_use_case: "Function call stacks, print queues, and message brokers.",
            practice_exercise: "Simulate a print queue by adding 3 jobs and processing them in FIFO order.",
            quiz_question: "Which data structure follows the Last-In, First-Out (LIFO) principle?",
            quiz_options: ["Queue", "Stack", "Hash Table", "Graph"],
            quiz_answer_index: 1
          }
        ]
      },
      {
        slug: "dsa-trees",
        title: "Trees",
        description: "Binary trees, Binary Search Trees (BST), DFS traversals, and level-order BFS.",
        icon: "🌳",
        level: "intermediate",
        estimated_hours: "5 hours",
        sort_order: 5,
        topics: [
          {
            slug: "dsa-trees-traversals",
            title: "Binary Trees & Traversals (DFS / BFS)",
            unit_name: "Hierarchical Structures",
            objectives: "Traverse trees using Preorder, Inorder, Postorder, and Level-order.",
            explanation: "Trees represent hierarchical data with a root node and child subtrees. Inorder traversal of a Binary Search Tree visits values in sorted ascending order.",
            written_notes: "DFS uses recursion or a stack; BFS (level-order) uses a queue.",
            practical_example: "Computing the maximum depth of a binary tree recursively.",
            code_example: "function maxDepth(root) {\n  if (!root) return 0;\n  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));\n}",
            real_world_use_case: "HTML DOM tree, file systems, and database B-Tree indexes.",
            practice_exercise: "Write an inorder traversal function (left -> root -> right).",
            quiz_question: "Which traversal of a Binary Search Tree yields elements in sorted order?",
            quiz_options: ["Preorder", "Inorder", "Postorder", "Level-order"],
            quiz_answer_index: 1
          }
        ]
      },
      {
        slug: "dsa-graphs",
        title: "Graphs",
        description: "Adjacency lists, Breadth-First Search (BFS), Depth-First Search (DFS), and shortest paths.",
        icon: "🕸️",
        level: "intermediate",
        estimated_hours: "5 hours",
        sort_order: 6,
        topics: [
          {
            slug: "dsa-graphs-bfs-dfs",
            title: "Graph Representation, BFS & DFS",
            unit_name: "Network Algorithms",
            objectives: "Model vertices/edges with adjacency lists and avoid cycles using a visited set.",
            explanation: "Graphs connect nodes (vertices) via edges. Use an adjacency list for sparse graphs, and always track visited nodes so cycles don't cause infinite loops.",
            written_notes: "BFS finds the shortest path in unweighted graphs; DFS explores paths deeply and detects cycles.",
            practical_example: "Recommending courses or finding shortest connections in a network.",
            code_example: "function bfs(graph, start) {\n  const visited = new Set([start]), queue = [start];\n  while (queue.length) {\n    const node = queue.shift();\n    for (const next of graph[node] || []) {\n      if (!visited.has(next)) { visited.add(next); queue.push(next); }\n    }\n  }\n  return [...visited];\n}",
            real_world_use_case: "GPS navigation, social networks, and dependency resolution.",
            practice_exercise: "Represent a 4-node undirected graph as a JavaScript adjacency list object.",
            quiz_question: "Which algorithm guarantees the shortest path (fewest edges) in an unweighted graph?",
            quiz_options: ["DFS", "BFS", "Bubble Sort", "Binary Search"],
            quiz_answer_index: 1
          }
        ]
      },
      {
        slug: "dsa-sorting-and-searching",
        title: "Sorting and Searching",
        description: "Binary search, merge sort, quicksort, and O(n log n) divide-and-conquer.",
        icon: "🔎",
        level: "intermediate",
        estimated_hours: "4 hours",
        sort_order: 7,
        topics: [
          {
            slug: "dsa-binary-search-merge-sort",
            title: "Binary Search & Merge Sort",
            unit_name: "Divide & Conquer",
            objectives: "Search sorted arrays in O(log n) time and understand O(n log n) sorting.",
            explanation: "Binary search halves the search range each step on a sorted array. Merge sort splits the array in half, sorts each half recursively, and merges them in O(n log n) worst-case time.",
            written_notes: "Compute mid as left + Math.floor((right - left) / 2) to prevent integer overflow.",
            practical_example: "Locating a target value in a sorted million-item catalog in ~20 comparisons.",
            code_example: "function binarySearch(arr, target) {\n  let l = 0, r = arr.length - 1;\n  while (l <= r) {\n    const mid = l + Math.floor((r - l) / 2);\n    if (arr[mid] === target) return mid;\n    arr[mid] < target ? (l = mid + 1) : (r = mid - 1);\n  }\n  return -1;\n}",
            real_world_use_case: "Database index lookups and git bisect debugging.",
            practice_exercise: "Trace binarySearch([2, 5, 8, 12, 16], 12).",
            quiz_question: "What precondition must hold before running standard Binary Search on an array?",
            quiz_options: ["All numbers must be positive", "The array must be sorted", "Length must be even", "No duplicates allowed"],
            quiz_answer_index: 1
          }
        ]
      },
      {
        slug: "dsa-dynamic-programming",
        title: "Dynamic Programming",
        description: "Overlapping subproblems, memoization, tabulation, and state transitions.",
        icon: "📈",
        level: "advanced",
        estimated_hours: "6 hours",
        sort_order: 8,
        topics: [
          {
            slug: "dsa-dp-memoization-tabulation",
            title: "Memoization vs Tabulation",
            unit_name: "Optimization",
            objectives: "Convert exponential recursion into O(n) dynamic programming.",
            explanation: "Dynamic Programming solves complex problems by caching subproblem results. Top-down memoization caches recursive calls; bottom-up tabulation fills an array iteratively.",
            written_notes: "Steps: 1) Define state, 2) Write recurrence relation, 3) Set base cases, 4) Choose memo or table.",
            practical_example: "Climbing Stairs: ways(n) = ways(n-1) + ways(n-2).",
            code_example: "function climbStairs(n) {\n  if (n <= 2) return n;\n  let a = 1, b = 2;\n  for (let i = 3; i <= n; i++) { [a, b] = [b, a + b]; }\n  return b;\n}",
            real_world_use_case: "Route cost optimization, text diff algorithms, and resource scheduling.",
            practice_exercise: "Implement Fibonacci with a memo object.",
            quiz_question: "Which two properties indicate a problem can be solved with Dynamic Programming?",
            quiz_options: [
              "Sorted input and O(1) space",
              "Overlapping subproblems and optimal substructure",
              "Cyclic graphs and random weights",
              "Pointers and recursion only"
            ],
            quiz_answer_index: 1
          }
        ]
      }
    ]
  },
  {
    slug: "database-management",
    title: "Database Management",
    description: "Master SQL queries, MySQL administration, relational database design, and MongoDB NoSQL.",
    icon: "🗄️",
    sort_order: 4,
    modules: [
      {
        slug: "sql-course",
        title: "SQL",
        description: "Querying, filtering, aggregating (GROUP BY), and joining relational tables.",
        icon: "📑",
        level: "beginner",
        estimated_hours: "4 hours",
        sort_order: 1,
        topics: [
          {
            slug: "sql-aggregations-and-grouping",
            title: "SQL Aggregations, GROUP BY & HAVING",
            unit_name: "Analytical SQL",
            objectives: "Summarize datasets with COUNT, SUM, AVG, GROUP BY, and HAVING.",
            explanation: "Aggregate functions compute summary statistics across rows. GROUP BY groups rows sharing a column value (such as job category), and HAVING filters those groups.",
            written_notes: "WHERE filters individual rows BEFORE grouping; HAVING filters groups AFTER GROUP BY.",
            practical_example: "Counting how many active resources exist per resource type in SkillConnect.",
            code_example: "SELECT type, COUNT(*) AS total\nFROM resources\nWHERE is_active = 1\nGROUP BY type\nHAVING COUNT(*) > 0;",
            real_world_use_case: "Dashboard analytics, sales summaries, and completion metrics.",
            practice_exercise: "Write a SQL query to count applications grouped by status.",
            quiz_question: "Which SQL clause filters grouped results after GROUP BY?",
            quiz_options: ["WHERE", "HAVING", "ORDER BY", "DISTINCT"],
            quiz_answer_index: 1
          }
        ]
      },
      {
        slug: "mysql-course",
        title: "MySQL",
        description: "Indexes, transactions (ACID), InnoDB foreign keys, and safe schema migrations.",
        icon: "🐬",
        level: "intermediate",
        estimated_hours: "4 hours",
        sort_order: 2,
        topics: [
          {
            slug: "mysql-indexes-and-transactions",
            title: "MySQL Indexes & Transactions",
            unit_name: "MySQL Internals",
            objectives: "Speed up lookups with indexes and protect multi-step writes with transactions.",
            explanation: "Indexes act like a book's index so MySQL avoids scanning every row on WHERE lookups. Transactions (BEGIN, COMMIT, ROLLBACK) ensure multi-statement changes succeed together or roll back cleanly.",
            written_notes: "Avoid over-indexing write-heavy tables; index columns frequently used in WHERE, JOIN, and ORDER BY.",
            practical_example: "SkillConnect indexes (type, is_active) on resources for fast filtering.",
            code_example: "CREATE INDEX idx_resources_type_active ON resources(type, is_active);",
            real_world_use_case: "Banking transfers, order checkouts, and high-traffic web portals.",
            practice_exercise: "Explain when to use ROLLBACK inside a MySQL transaction.",
            quiz_question: "What does COMMIT do at the end of a MySQL transaction?",
            quiz_options: [
              "Undoes all changes",
              "Permanently saves all changes made in the transaction",
              "Deletes the table",
              "Disables foreign keys"
            ],
            quiz_answer_index: 1
          }
        ]
      },
      {
        slug: "database-design",
        title: "Database Design",
        description: "Entity-Relationship modeling, normalization (1NF–3NF), and one-to-many / many-to-many schemas.",
        icon: "📐",
        level: "intermediate",
        estimated_hours: "4 hours",
        sort_order: 3,
        topics: [
          {
            slug: "db-design-normalization",
            title: "ER Modeling & Normalization",
            unit_name: "Schema Architecture",
            objectives: "Eliminate redundant data using 1NF, 2NF, 3NF, and junction tables.",
            explanation: "Normalization organizes tables to reduce duplication and update anomalies. Many-to-many relationships (like users saving multiple resources) use a junction table such as saved_items(user_id, item_id).",
            written_notes: "1NF: atomic values; 2NF: full dependency on primary key; 3NF: no transitive non-key dependencies.",
            practical_example: "SkillConnect's applications table models the many-to-many link between users and resources.",
            code_example: "CREATE TABLE saved_items (\n  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,\n  user_id BIGINT UNSIGNED NOT NULL,\n  item_id BIGINT UNSIGNED NOT NULL,\n  UNIQUE KEY (user_id, item_id)\n);",
            real_world_use_case: "Designing scalable, bug-free schemas before building APIs.",
            practice_exercise: "Design tables for Students, Courses, and Enrollments.",
            quiz_question: "How is a many-to-many relationship represented in a relational database?",
            quiz_options: [
              "Comma-separated IDs in one column",
              "A junction (bridge) table with two foreign keys",
              "Duplicate user rows",
              "Disabling primary keys"
            ],
            quiz_answer_index: 1
          }
        ]
      },
      {
        slug: "mongodb-course",
        title: "MongoDB",
        description: "Document data modeling, JSON/BSON collections, CRUD operations, and indexing.",
        icon: "🍃",
        level: "beginner",
        estimated_hours: "3 hours",
        sort_order: 4,
        topics: [
          {
            slug: "mongodb-documents-crud",
            title: "Documents, Collections & CRUD",
            unit_name: "NoSQL Basics",
            objectives: "Compare relational rows/tables with MongoDB documents/collections.",
            explanation: "MongoDB is a document database storing flexible JSON-like (BSON) records in collections. It shines when schemas evolve rapidly or nested objects belong together.",
            written_notes: "SQL Table -> MongoDB Collection; SQL Row -> MongoDB Document; Primary Key -> _id.",
            practical_example: "Querying active web courses in MongoDB using find() and projection.",
            code_example: "db.courses.find({ domain: 'web', isActive: true }, { title: 1, duration: 1 });",
            real_world_use_case: "Content catalogs, event logs, and real-time analytics.",
            practice_exercise: "Compare when to choose MySQL vs MongoDB for a job portal.",
            quiz_question: "In MongoDB, what corresponds to a row in a SQL table?",
            quiz_options: ["A collection", "A document", "A schema", "A foreign key"],
            quiz_answer_index: 1
          }
        ]
      }
    ]
  },
  {
    slug: "ai-and-machine-learning",
    title: "Artificial Intelligence and Machine Learning",
    description: "Explore Python for AI, Machine Learning, Deep Learning, Generative AI, and NLP.",
    icon: "🤖",
    sort_order: 5,
    modules: [
      {
        slug: "python-for-ai",
        title: "Python for AI",
        description: "NumPy arrays, Pandas DataFrames, and data cleaning workflows.",
        icon: "🐍",
        level: "beginner",
        estimated_hours: "4 hours",
        sort_order: 1,
        topics: [
          {
            slug: "ai-python-numpy-pandas",
            title: "NumPy & Pandas Essentials",
            unit_name: "Data Foundations",
            objectives: "Load tabular data with Pandas and perform vectorized math with NumPy.",
            explanation: "NumPy provides fast multidimensional arrays, while Pandas provides DataFrames for inspecting, filtering, and cleaning CSV/JSON datasets before training models.",
            written_notes: "Always inspect missing values (df.isna().sum()) and split train/test sets before scaling features.",
            practical_example: "Computing mean scores across student datasets with Pandas.",
            code_example: "import pandas as pd\ndf = pd.DataFrame({'score': [78, 85, 92]})\nprint('Average:', df['score'].mean())",
            real_world_use_case: "Exploratory data analysis and ML preprocessing pipelines.",
            practice_exercise: "Create a small Pandas DataFrame and filter rows where score >= 80.",
            quiz_question: "Which Python library is primarily used for tabular DataFrames and CSV analysis?",
            quiz_options: ["Pandas", "Flask", "Tkinter", "Pygame"],
            quiz_answer_index: 0
          }
        ]
      },
      {
        slug: "machine-learning",
        title: "Machine Learning",
        description: "Supervised vs unsupervised learning, train/test splits, regression, and classification.",
        icon: "🧠",
        level: "intermediate",
        estimated_hours: "6 hours",
        sort_order: 2,
        topics: [
          {
            slug: "ml-supervised-basics",
            title: "Supervised Learning & Model Evaluation",
            unit_name: "ML Core",
            objectives: "Distinguish regression vs classification and avoid overfitting.",
            explanation: "Supervised learning trains models on labeled examples (e.g., predicting house prices = regression, detecting spam = classification). Splitting data into training and test sets verifies the model generalizes to unseen data.",
            written_notes: "Watch out for overfitting (high train accuracy, poor test accuracy) and data leakage.",
            practical_example: "Training a scikit-learn classifier with train_test_split.",
            code_example: "from sklearn.model_selection import train_test_split\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)",
            real_world_use_case: "Credit risk scoring, recommendation systems, and demand forecasting.",
            practice_exercise: "Give one real-world example of classification and one of regression.",
            quiz_question: "Why do we hold out a separate test set when training an ML model?",
            quiz_options: [
              "To make training slower",
              "To evaluate how well the model generalizes to unseen data",
              "To delete noisy rows",
              "To avoid choosing features"
            ],
            quiz_answer_index: 1
          }
        ]
      },
      {
        slug: "deep-learning",
        title: "Deep Learning",
        description: "Neural networks, activation functions, backpropagation, and CNN/Transformer concepts.",
        icon: "🧬",
        level: "advanced",
        estimated_hours: "6 hours",
        sort_order: 3,
        topics: [
          {
            slug: "dl-neural-networks-intro",
            title: "Perceptrons & Neural Network Layers",
            unit_name: "Neural Architectures",
            objectives: "Understand weights, biases, ReLU activation, and loss optimization.",
            explanation: "Neural networks stack layers of weighted sums followed by non-linear activations (like ReLU). During training, backpropagation computes gradients so an optimizer updates weights to minimize loss.",
            written_notes: "Without non-linear activation functions, stacked linear layers collapse into a single linear model.",
            practical_example: "Forward pass concept: output = ReLU(W * x + b).",
            code_example: "def relu(x):\n    return max(0.0, x)\nprint(relu(-3.5), relu(2.0))",
            real_world_use_case: "Computer vision, speech recognition, and medical imaging.",
            practice_exercise: "Trace relu(w*x + b) for x=2, w=1.5, b=-4.",
            quiz_question: "What is the role of an activation function like ReLU in a neural network?",
            quiz_options: [
              "Introduce non-linearity so the network can learn complex patterns",
              "Store images on disk",
              "Replace training data",
              "Sort array indices"
            ],
            quiz_answer_index: 0
          }
        ]
      },
      {
        slug: "generative-ai",
        title: "Generative AI",
        description: "Large Language Models (LLMs), prompt engineering, RAG grounding, and responsible AI.",
        icon: "✨",
        level: "intermediate",
        estimated_hours: "4 hours",
        sort_order: 4,
        topics: [
          {
            slug: "genai-prompting-and-rag",
            title: "LLMs, Prompting & Grounded RAG",
            unit_name: "Applied GenAI",
            objectives: "Design structured prompts and ground AI assistants with real database context.",
            explanation: "Large Language Models predict tokens based on context. To stop an assistant from inventing facts (hallucinating), Retrieval-Augmented Generation (RAG) injects verified database records into the prompt.",
            written_notes: "Never expose LLM API keys in frontend JS; proxy all AI calls through your backend with rate limits.",
            practical_example: "SkillConnect's chatbot queries MySQL for real courses and jobs before answering.",
            code_example: "const systemPrompt = 'Answer ONLY using these verified SkillConnect listings: ' + JSON.stringify(dbRows);",
            real_world_use_case: "Customer support assistants, documentation search, and study tutors.",
            practice_exercise: "Write a system prompt instructing an assistant to say 'not listed' when a job is absent.",
            quiz_question: "How does RAG (Retrieval-Augmented Generation) reduce AI hallucinations?",
            quiz_options: [
              "By increasing temperature to 2.0",
              "By supplying retrieved verified records in the prompt context",
              "By running the model in browser CSS",
              "By disabling input validation"
            ],
            quiz_answer_index: 1
          }
        ]
      },
      {
        slug: "natural-language-processing",
        title: "Natural Language Processing",
        description: "Tokenization, embeddings, text classification, and semantic similarity.",
        icon: "💬",
        level: "intermediate",
        estimated_hours: "4 hours",
        sort_order: 5,
        topics: [
          {
            slug: "nlp-tokenization-embeddings",
            title: "Tokenization & Text Embeddings",
            unit_name: "Language Understanding",
            objectives: "Understand how raw text is split into tokens and mapped to vector embeddings.",
            explanation: "Computers process numbers, not raw words. Tokenizers break text into subwords/tokens, and embeddings map semantically similar words closer together in vector space.",
            written_notes: "Cosine similarity compares the angle between two embedding vectors to measure meaning similarity.",
            practical_example: "Matching user search queries like 'frontend intern' to 'Web Development Intern'.",
            code_example: "const tokens = 'Learn React and Node'.toLowerCase().split(/\\s+/);\nconsole.log(tokens);",
            real_world_use_case: "Semantic search, translation, and sentiment analysis.",
            practice_exercise: "Normalize and tokenize a sample job description into unique lowercase keywords.",
            quiz_question: "What do text embeddings represent in NLP?",
            quiz_options: [
              "HTML style tags",
              "Numeric vectors capturing semantic meaning",
              "Compressed ZIP archives",
              "SQL table names"
            ],
            quiz_answer_index: 1
          }
        ]
      }
    ]
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    description: "Learn security fundamentals, network defense, and OWASP web application security.",
    icon: "🔐",
    sort_order: 6,
    modules: [
      {
        slug: "cybersecurity-fundamentals",
        title: "Cybersecurity Fundamentals",
        description: "CIA Triad, threat modeling, password hygiene, and least-privilege access.",
        icon: "🛡️",
        level: "beginner",
        estimated_hours: "3 hours",
        sort_order: 1,
        topics: [
          {
            slug: "cyber-cia-triad",
            title: "The CIA Triad & Authentication Security",
            unit_name: "Security Principles",
            objectives: "Understand Confidentiality, Integrity, Availability, and secure password hashing.",
            explanation: "Security rests on Confidentiality (only authorized access), Integrity (data isn't tampered with), and Availability (systems stay online). Passwords must be salted and hashed with slow algorithms like bcrypt.",
            written_notes: "Principle of Least Privilege: give each user and service only the minimum permissions required.",
            practical_example: "SkillConnect enforces role='learner' vs role='admin' via requireAdmin middleware.",
            code_example: "const hash = await bcrypt.hash(password, 12);\nconst ok = await bcrypt.compare(inputPassword, hash);",
            real_world_use_case: "Protecting user accounts, healthcare records, and enterprise infrastructure.",
            practice_exercise: "Identify how Confidentiality, Integrity, and Availability apply to a job portal.",
            quiz_question: "What do the letters C-I-A stand for in cybersecurity?",
            quiz_options: [
              "Code, Input, Access",
              "Confidentiality, Integrity, Availability",
              "Control, Inspection, Audit",
              "Crypto, Identity, Auth"
            ],
            quiz_answer_index: 1
          }
        ]
      },
      {
        slug: "web-application-security",
        title: "Web Application Security",
        description: "Preventing SQL Injection, XSS, CSRF, broken access control, and secret leaks.",
        icon: "🔒",
        level: "intermediate",
        estimated_hours: "4 hours",
        sort_order: 2,
        topics: [
          {
            slug: "cyber-sqli-xss-prevention",
            title: "Preventing SQL Injection & XSS",
            unit_name: "OWASP Top 10",
            objectives: "Defend apps with parameterized queries, output escaping, and URL protocol checks.",
            explanation: "SQL Injection happens when untrusted input alters SQL structure—prevent it with parameterized ? placeholders. XSS happens when untrusted text executes as HTML/JS—prevent it by escaping HTML and validating http/https URLs.",
            written_notes: "Always validate authorization on the server, never only by hiding buttons in the frontend.",
            practical_example: "SkillConnect's escapeHtml() and isValidHttpUrl() block javascript: links and script tags.",
            code_example: "pool.query('SELECT id, title FROM resources WHERE id = ?', [id]);",
            real_world_use_case: "Securing public web applications and REST APIs.",
            practice_exercise: "Audit a sample fetch handler to verify HTML escaping is applied.",
            quiz_question: "Which technique effectively prevents SQL Injection in MySQL queries?",
            quiz_options: [
              "String concatenation with trim()",
              "Parameterized queries using ? placeholders",
              "Hiding the input field with CSS",
              "Base64 encoding the SQL string"
            ],
            quiz_answer_index: 1
          }
        ]
      }
    ]
  },
  {
    slug: "cloud-computing-and-devops",
    title: "Cloud Computing and DevOps",
    description: "Learn cloud architecture, Linux & Git workflows, containers, and CI/CD automation.",
    icon: "☁️",
    sort_order: 7,
    modules: [
      {
        slug: "cloud-basics",
        title: "Cloud Computing Fundamentals",
        description: "IaaS, PaaS, SaaS, regions, scaling, and managed databases.",
        icon: "☁️",
        level: "beginner",
        estimated_hours: "3 hours",
        sort_order: 1,
        topics: [
          {
            slug: "cloud-service-models",
            title: "IaaS, PaaS, SaaS & Horizontal Scaling",
            unit_name: "Cloud Foundations",
            objectives: "Compare cloud service models and vertical vs horizontal scaling.",
            explanation: "IaaS gives virtual servers/networks, PaaS manages runtime deployment, and SaaS delivers finished software. Horizontal scaling adds more server instances behind a load balancer for high availability.",
            written_notes: "Keep web servers stateless (store sessions/data in DB or Redis) so they can scale horizontally.",
            practical_example: "Deploying SkillConnect Express API on a PaaS with a managed MySQL instance.",
            code_example: "GET /api/health -> 200 OK (used by cloud load balancers for health checks)",
            real_world_use_case: "Hosting reliable web apps with zero-downtime deployments.",
            practice_exercise: "Classify EC2, Cloud Run/Heroku, and Gmail into IaaS, PaaS, and SaaS.",
            quiz_question: "Why do cloud load balancers poll an endpoint like /api/health?",
            quiz_options: [
              "To delete old database rows",
              "To verify an instance is healthy before routing user traffic to it",
              "To compile CSS files",
              "To reset user passwords"
            ],
            quiz_answer_index: 1
          }
        ]
      },
      {
        slug: "linux-git-devops",
        title: "Linux, Git & Containers",
        description: "Version control branching, Dockerfile basics, and automated CI/CD checks.",
        icon: "🐳",
        level: "intermediate",
        estimated_hours: "4 hours",
        sort_order: 2,
        topics: [
          {
            slug: "devops-git-and-docker",
            title: "Git Workflows & Docker Basics",
            unit_name: "Delivery Pipelines",
            objectives: "Use feature branches, pull requests, and container images.",
            explanation: "Git tracks code history safely across branches. Docker packages an app and its dependencies into a portable container image so it runs identically on every machine.",
            written_notes: "Always include node_modules and .env in .gitignore and .dockerignore.",
            practical_example: "Running automated tests in CI before merging a feature branch.",
            code_example: "FROM node:20-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --only=production\nCOPY . .\nCMD [\"node\", \"server.js\"]",
            real_world_use_case: "Reproducible builds and automated testing pipelines.",
            practice_exercise: "List the Git commands to create a new branch, stage changes, and commit.",
            quiz_question: "What problem does Docker solve for software teams?",
            quiz_options: [
              "It replaces SQL databases",
              "It packages an app and runtime dependencies consistently across environments",
              "It generates YouTube API keys",
              "It writes unit tests automatically"
            ],
            quiz_answer_index: 1
          }
        ]
      }
    ]
  },
  {
    slug: "mobile-application-development",
    title: "Mobile Application Development",
    description: "Learn mobile UI ergonomics, React Native cross-platform components, and Flutter basics.",
    icon: "📱",
    sort_order: 8,
    modules: [
      {
        slug: "mobile-ui-fundamentals",
        title: "Mobile UI & Responsive Design",
        description: "Touch targets, navigation patterns, offline states, and mobile performance.",
        icon: "📲",
        level: "beginner",
        estimated_hours: "3 hours",
        sort_order: 1,
        topics: [
          {
            slug: "mobile-ergonomics-and-states",
            title: "Touch Targets, Navigation & Loading States",
            unit_name: "Mobile UX",
            objectives: "Design thumb-friendly buttons, drawer navigation, and graceful offline fallbacks.",
            explanation: "Mobile screens require >= 44px touch targets, clear visual hierarchy, and fast feedback on slow networks (loading skeletons, concise error states, and retry actions).",
            written_notes: "Always test layouts at 360px width to catch horizontal overflow early.",
            practical_example: "SkillConnect's slide-out mobile sidebar drawer with accessible toggle button.",
            code_example: ".mobile-btn {\n  min-height: 44px;\n  min-width: 44px;\n  padding: 12px 16px;\n}",
            real_world_use_case: "Responsive web apps (PWAs) and native mobile apps.",
            practice_exercise: "Inspect a mobile viewport in DevTools and verify no horizontal scrollbar appears.",
            quiz_question: "What is the recommended minimum touch-target size for mobile buttons?",
            quiz_options: ["12px", "20px", "44px", "120px"],
            quiz_answer_index: 2
          }
        ]
      },
      {
        slug: "react-native-basics",
        title: "React Native Basics",
        description: "Core View, Text, ScrollView, FlatList, and consuming REST APIs on iOS and Android.",
        icon: "⚛️",
        level: "intermediate",
        estimated_hours: "4 hours",
        sort_order: 2,
        topics: [
          {
            slug: "rn-core-components",
            title: "React Native Views, Lists & API Calls",
            unit_name: "Cross-Platform",
            objectives: "Map React web concepts (div, p, map) to React Native (View, Text, FlatList).",
            explanation: "React Native lets JavaScript/React developers build native iOS and Android apps using components like <View>, <Text>, and <FlatList> instead of HTML tags.",
            written_notes: "Use FlatList instead of ScrollView + .map() for long lists so off-screen items are virtualized.",
            practical_example: "Displaying SkillConnect jobs from /api/resources?type=job inside a FlatList.",
            code_example: "import { View, Text } from 'react-native';\nexport default function JobRow({ title }) {\n  return <View><Text>{title}</Text></View>;\n}",
            real_world_use_case: "Cross-platform startup and career apps sharing code between iOS and Android.",
            practice_exercise: "Convert a simple HTML card component into React Native View and Text tags.",
            quiz_question: "Which React Native component efficiently renders long scrollable lists?",
            quiz_options: ["<div>", "FlatList", "Table", "Canvas"],
            quiz_answer_index: 1
          }
        ]
      }
    ]
  }
];

module.exports = {
  EXTRA_WEB_MODULES,
  EXTRA_PROGRAMMING_MODULES,
  EXTRA_COMM_MODULES: [
    {
      slug: "public-speaking-and-teamwork",
      title: "Presentation & Teamwork",
      description: "Build confidence presenting ideas, collaborating in teams, and handling feedback.",
      icon: "🎤",
      level: "beginner",
      estimated_hours: "3 hours",
      sort_order: 2,
      topics: [
        {
          slug: "comm-team-collaboration",
          title: "Team Collaboration & Feedback",
          unit_name: "Team Skills",
          objectives: "Give constructive feedback and communicate clearly in daily team standups.",
          explanation: "Strong teams share progress openly, ask clarifying questions early, and separate code/work feedback from personal criticism.",
          written_notes: "Use the 'What went well / What to improve / Next step' structure when reviewing peer work.",
          practical_example: "Giving a concise 30-second update during a daily project check-in.",
          code_example: "Yesterday: Built login validation.\nToday: Adding unit tests.\nBlockers: Need MySQL credentials.",
          real_world_use_case: "Agile software teams, apprenticeships, and workplace projects.",
          practice_exercise: "Write a 3-line daily standup update for a project you worked on.",
          quiz_question: "What makes feedback constructive in a team setting?",
          quiz_options: [
            "Focusing on specific work improvements with clear next steps",
            "Waiting until the project deadline to mention issues",
            "Using vague criticism",
            "Skipping questions"
          ],
          quiz_answer_index: 0
        }
      ]
    }
  ],
  EXTRA_INTERVIEW_MODULES: [
    {
      slug: "technical-coding-interviews",
      title: "Technical & Coding Interviews",
      description: "Think aloud through coding problems, analyze time/space complexity, and test edge cases.",
      icon: "💻",
      level: "intermediate",
      estimated_hours: "4 hours",
      sort_order: 2,
      topics: [
        {
          slug: "interview-problem-solving-framework",
          title: "Coding Interview Approach & Edge Cases",
          unit_name: "Technical Rounds",
          objectives: "Apply a 5-step interview framework: clarify, examples, brute force, optimize, test.",
          explanation: "Interviewers evaluate how you reason—not just memorized code. Restate the problem, confirm constraints (empty input, negatives, duplicates), explain a simple baseline, optimize, and trace edge cases out loud.",
          written_notes: "Always state Time Complexity (Big-O) and Space Complexity after writing your solution.",
          practical_example: "Clarifying whether an input array is sorted before choosing binary search vs hash map.",
          code_example: "// Edge cases to test:\n// 1. Empty array []\n// 2. Single element [5]\n// 3. Duplicate values [2, 2, 3]",
          real_world_use_case: "Technical screening rounds for internships and junior developer roles.",
          practice_exercise: "List 3 edge cases for a function that finds the second largest number in an array.",
          quiz_question: "What should you do FIRST when given a coding interview problem?",
          quiz_options: [
            "Start typing code immediately without speaking",
            "Clarify requirements, constraints, and edge cases",
            "Assume the input is always sorted",
            "Skip testing"
          ],
          quiz_answer_index: 1
        }
      ]
    }
  ],
  EXTRA_DOMAINS
};
