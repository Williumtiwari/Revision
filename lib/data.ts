// All static plan content. Edit here to change the plan.

export const ROLES = ["Backend", "Full-Stack", "AI Engineer", "GTM Engineer", "Forward Deployed"] as const;

export type Day = {
  focus: string;
  coding: string;
  output: string;
  /** Question-bank areas to quiz on for this day */
  areas: string[];
  mock?: number;
};

export const DAYS: Day[] = [
  { focus: "Python core: data model, generators, decorators, context managers, GIL, asyncio basics", coding: "2 problems: arrays and hashing", output: "30-second intro said out loud 3 times", areas: ["Python"] },
  { focus: "JavaScript and TypeScript: event loop, closures, promises, this, generics, utility types", coding: "2 problems: two pointers", output: "Event loop explained in 2 minutes", areas: ["JavaScript and TypeScript"] },
  { focus: "SQL: joins, GROUP BY, window functions, CTEs, subqueries", coding: "5 SQL problems", output: "SQL cheat sheet", areas: ["SQL and databases"] },
  { focus: "REST API design and FastAPI: Pydantic, dependencies, async, JWT auth, pagination, idempotency", coding: "2 problems: sliding window", output: "API design checklist", areas: ["Backend and APIs"] },
  { focus: "PostgreSQL deep dive: indexes, EXPLAIN, transactions, isolation levels, locks. Design: URL shortener", coding: "3 problems: mixed", output: "Project 1 started: webhook ingestion service", areas: ["SQL and databases", "System design, distributed systems and cloud"] },
  { focus: "Redis, caching patterns, queues (Celery, SQS, BullMQ), rate limiting. Design: rate limiter", coding: "2 problems: stack", output: "Project 1 done. Mock 1 (baseline)", areas: ["SQL and databases", "Backend and APIs"], mock: 0 },
  { focus: "React internals: rendering, reconciliation, hooks, memoization, state management, React 19", coding: "2 problems: binary search", output: "React answers said out loud", areas: ["React, Next.js and frontend architecture"] },
  { focus: "Next.js App Router: SSR, SSG, ISR, server components, server actions, caching", coding: "2 problems: linked lists", output: "Rendering-modes comparison", areas: ["React, Next.js and frontend architecture"] },
  { focus: "Node.js: event loop phases, streams, Express middleware, error handling, worker threads", coding: "2 problems: trees (DFS)", output: "Node notes", areas: ["Backend and APIs", "JavaScript and TypeScript"] },
  { focus: "Frontend architecture: micro-frontends, Module Federation, Core Web Vitals, testing", coding: "2 problems: trees (BFS)", output: "Micro-frontend story, whiteboard version", areas: ["React, Next.js and frontend architecture"] },
  { focus: "Distributed systems: scaling, load balancing, CAP, replication, sharding, consistency", coding: "2 problems: heaps", output: "System design framework card", areas: ["System design, distributed systems and cloud"] },
  { focus: "Microservices, event-driven design, Kafka. Design: notification system", coding: "3 problems: mixed", output: "Project 2 started: Next.js dashboard", areas: ["System design, distributed systems and cloud"] },
  { focus: "AWS (EC2, Lambda, S3, SQS, IAM, CloudWatch), Docker, CI/CD. Design: webhook ingestion", coding: "2 problems: graphs", output: "Project 2 deployed. Mock 2 (full-stack and design)", areas: ["System design, distributed systems and cloud"], mock: 1 },
  { focus: "LLM basics: tokens, context window, sampling, prompting, structured outputs, tool calling", coding: "2 problems: graphs", output: "First LLM API script", areas: ["AI and LLM engineering"] },
  { focus: "Embeddings and vector DBs: similarity, chunking, pgvector, HNSW, hybrid search", coding: "2 problems: backtracking", output: "Embedding search demo", areas: ["AI and LLM engineering"] },
  { focus: "RAG end to end: retrieval, reranking, citations, hallucination control, evaluation", coding: "2 problems: intervals", output: "RAG architecture sketch", areas: ["AI and LLM engineering"] },
  { focus: "Agents: tool loops, LangChain, LangGraph state graphs, MCP, memory, guardrails", coding: "2 problems: DP intro", output: "Agent loop explained in 2 minutes", areas: ["AI and LLM engineering"] },
  { focus: "ML and DL basics: supervised vs unsupervised, metrics, overfitting, neural nets, fine-tuning vs RAG, LoRA (lighter day)", coding: "1 problem: DP", output: "ML flashcards", areas: ["Machine learning and deep learning basics"] },
  { focus: "AI system design: support bot with RAG, cost and latency tradeoffs", coding: "3 problems: mixed", output: "Project 3: RAG with evals", areas: ["AI and LLM engineering"] },
  { focus: "AI production: evals, observability, prompt versioning, safety. Design: analytics dashboard", coding: "2 problems: DP", output: "Project 4: LangGraph agent. Mock 3 (AI engineer)", areas: ["AI and LLM engineering"], mock: 2 },
  { focus: "GTM systems: CRM data model (leads, contacts, accounts, deals), HubSpot and Salesforce APIs, OAuth, webhooks", coding: "4 SQL problems: windows", output: "CRM data model diagram", areas: ["GTM engineering"] },
  { focus: "GTM automation: Clay, n8n, Zapier, enrichment, lead scoring, routing, AI in sales workflows", coding: "2 problems: greedy", output: "One automation sketched end to end", areas: ["GTM engineering"] },
  { focus: "Forward Deployed Engineering: discovery calls, scoping, messy customer data, debugging live, solution docs", coding: "2 problems: mixed", output: "FDE case practice", areas: ["Forward Deployed Engineer"] },
  { focus: "Behavioral: 8 STAR stories on ownership, conflict, failure, ambiguity, impact", coding: "1 problem: mixed", output: "STAR story bank", areas: ["Behavioral questions", "Resume deep-dive questions"] },
  { focus: "HR and managerial: why switch, career goals, salary, notice period (lighter day)", coding: "1 problem: mixed", output: "All intros timed", areas: ["Managerial and HR questions"] },
  { focus: "GTM and FDE case interviews. Design: lead enrichment platform", coding: "3 problems: mixed", output: "Project 5: AI lead enrichment to CRM. Mock 4 (GTM and FDE)", areas: ["GTM engineering", "Forward Deployed Engineer"], mock: 3 },
  { focus: "Full loop: coding, system design, behavioral. Design: multi-tenant document Q&A", coding: "3 problems: timed", output: "Mock 5 (full loop)", areas: ["Resume deep-dive questions", "System design, distributed systems and cloud"], mock: 4 },
  { focus: "Revision: weak spots from mocks, backend and SQL", coding: "2 problems redone from misses", output: "Gap list closed", areas: ["Backend and APIs", "SQL and databases"] },
  { focus: "Revision: AI, system design, project pitches", coding: "2 problems redone from misses", output: "Project pitches said out loud", areas: ["AI and LLM engineering", "System design, distributed systems and cloud"] },
  { focus: "Final mock for your top role. Add projects to CV and LinkedIn", coding: "1 timed problem", output: "Application plan", areas: ["Behavioral questions", "Managerial and HR questions"], mock: 4 },
];

export const DAY_TASKS = ["Study the focus topic", "Coding practice done", "Answered questions out loud", "Output produced"];

export type Topic = { p: 0 | 1 | 2; t: string; roles: string };
export const TOPICS: { area: string; items: Topic[] }[] = [
  { area: "Python", items: [
    { p: 0, t: "Data types, mutability, list/dict/set internals, comprehensions", roles: "All" },
    { p: 0, t: "Functions, *args/**kwargs, closures, decorators", roles: "All" },
    { p: 0, t: "Generators, iterators, context managers", roles: "BE, AI" },
    { p: 0, t: "asyncio: event loop, async/await, gather", roles: "BE, AI, GTM" },
    { p: 1, t: "OOP: dunder methods, dataclasses, composition, ABCs", roles: "BE, AI" },
    { p: 1, t: "GIL, threading vs multiprocessing vs async", roles: "BE, AI" },
    { p: 1, t: "Type hints, Pydantic, error handling, logging", roles: "BE, AI, FDE" },
    { p: 2, t: "Memory management, garbage collection, packaging", roles: "BE" },
  ] },
  { area: "JavaScript and TypeScript", items: [
    { p: 0, t: "Event loop, microtasks vs macrotasks, promises, async/await", roles: "FS, BE" },
    { p: 0, t: "Closures, scope, hoisting, this, prototypes", roles: "FS" },
    { p: 0, t: "TypeScript: generics, unions, narrowing, utility types", roles: "FS" },
    { p: 1, t: "ES modules, bundling, Webpack, tree shaking", roles: "FS" },
    { p: 1, t: "Debounce, throttle, deep clone, polyfills", roles: "FS" },
  ] },
  { area: "DSA", items: [
    { p: 0, t: "Arrays, hashing, two pointers, sliding window", roles: "All" },
    { p: 0, t: "Stacks, queues, linked lists, binary search", roles: "All" },
    { p: 0, t: "Trees and graphs: BFS, DFS, topological sort", roles: "BE, FS, AI" },
    { p: 1, t: "Heaps, intervals, greedy", roles: "BE, FS" },
    { p: 1, t: "Dynamic programming: 1D and 2D", roles: "BE, FS" },
    { p: 1, t: "Big-O analysis of your own code", roles: "All" },
    { p: 2, t: "Tries, union-find, backtracking", roles: "BE" },
  ] },
  { area: "SQL and databases", items: [
    { p: 0, t: "Joins, GROUP BY, HAVING, subqueries, CTEs", roles: "All" },
    { p: 0, t: "Window functions: ROW_NUMBER, RANK, LAG, running totals", roles: "BE, GTM, AI" },
    { p: 0, t: "Indexes: B-tree, composite, covering, EXPLAIN", roles: "BE" },
    { p: 0, t: "Transactions, ACID, isolation levels, locking", roles: "BE" },
    { p: 1, t: "Schema design and normalization", roles: "BE, FS, GTM" },
    { p: 1, t: "MongoDB: modeling, indexes, aggregation", roles: "BE" },
    { p: 1, t: "Redis: structures, caching, TTL, eviction, rate limiting", roles: "BE" },
    { p: 2, t: "Replication, partitioning, connection pooling", roles: "BE" },
  ] },
  { area: "Backend and APIs", items: [
    { p: 0, t: "REST design: status codes, versioning, pagination, filtering", roles: "BE, FS, GTM, FDE" },
    { p: 0, t: "FastAPI: Pydantic, dependencies, background tasks, async DB", roles: "BE, AI" },
    { p: 0, t: "Auth: sessions vs JWT, OAuth 2.0, API keys", roles: "BE, FS, GTM" },
    { p: 0, t: "Webhooks: signatures, retries, idempotency, ordering", roles: "BE, GTM, FDE" },
    { p: 1, t: "Node.js and Express: middleware, streams, errors", roles: "BE, FS" },
    { p: 1, t: "Queues and background jobs, dead-letter queues", roles: "BE, GTM" },
    { p: 1, t: "Testing: unit, integration, mocking", roles: "All" },
    { p: 2, t: "GraphQL vs REST vs gRPC", roles: "BE, FS" },
  ] },
  { area: "Frontend and full-stack", items: [
    { p: 0, t: "React rendering, keys, hooks rules, useEffect pitfalls", roles: "FS" },
    { p: 0, t: "State management and server state", roles: "FS" },
    { p: 0, t: "Next.js: App Router, SSR/SSG/ISR, server components, actions", roles: "FS" },
    { p: 1, t: "Performance: memoization, code splitting, Core Web Vitals", roles: "FS" },
    { p: 1, t: "Micro-frontends and Module Federation", roles: "FS" },
    { p: 1, t: "React 19 features and your migration", roles: "FS" },
    { p: 2, t: "Accessibility, CSS layout, frontend testing", roles: "FS" },
  ] },
  { area: "System design and cloud", items: [
    { p: 0, t: "Design framework: 7 steps", roles: "BE, FS, AI" },
    { p: 0, t: "Scaling: load balancers, caching layers, CDNs", roles: "BE, FS" },
    { p: 0, t: "Replication, sharding, consistency, CAP", roles: "BE" },
    { p: 1, t: "Queues, Kafka, event-driven design, backpressure", roles: "BE, GTM" },
    { p: 1, t: "Microservices vs monolith, API gateway", roles: "BE" },
    { p: 1, t: "AWS: EC2, Lambda, S3, SQS, IAM, CloudWatch", roles: "BE, FDE" },
    { p: 1, t: "Docker, CI/CD, Kubernetes basics", roles: "BE, FDE" },
    { p: 2, t: "Observability: logs, metrics, traces, alerting", roles: "BE, FDE" },
  ] },
  { area: "AI and LLM engineering", items: [
    { p: 0, t: "LLM basics: tokens, context, temperature, structured outputs, tool calling", roles: "AI, GTM, FDE" },
    { p: 0, t: "Embeddings, cosine similarity, chunking", roles: "AI" },
    { p: 0, t: "Vector DBs: pgvector, HNSW, metadata filters, hybrid search", roles: "AI" },
    { p: 0, t: "RAG pipeline: ingestion, retrieval, reranking, citations", roles: "AI, FDE" },
    { p: 0, t: "Agents: tool loop, LangChain, LangGraph, MCP", roles: "AI, GTM" },
    { p: 0, t: "Evaluation: golden sets, LLM-as-judge, retrieval metrics", roles: "AI, FDE" },
    { p: 1, t: "Production: latency, cost, caching, guardrails, prompt injection", roles: "AI, FDE" },
    { p: 1, t: "ML basics: overfitting, precision/recall/F1", roles: "AI" },
    { p: 1, t: "Deep learning: neural nets, backprop, transformers", roles: "AI" },
    { p: 1, t: "Fine-tuning vs RAG vs prompting, LoRA", roles: "AI" },
  ] },
  { area: "GTM and forward deployed", items: [
    { p: 0, t: "CRM data model: leads, contacts, accounts, deals, stages", roles: "GTM" },
    { p: 0, t: "HubSpot and Salesforce APIs, OAuth, rate limits, dedup", roles: "GTM" },
    { p: 0, t: "Workflow automation: triggers, enrichment, scoring, routing", roles: "GTM" },
    { p: 0, t: "Customer discovery and scoping", roles: "FDE, GTM" },
    { p: 1, t: "Clay, n8n, Zapier, Make, Segment, Slack APIs", roles: "GTM" },
    { p: 1, t: "Messy data integration: CSVs, legacy APIs, mapping", roles: "FDE, GTM" },
    { p: 1, t: "Live debugging and incident communication", roles: "FDE" },
    { p: 1, t: "GTM metrics: funnel, MQL to SQL, attribution", roles: "GTM" },
    { p: 2, t: "Solution docs and demos for non-technical buyers", roles: "FDE, GTM" },
  ] },
];

export type Problem = { name: string; slug: string; diff: "E" | "M" | "H"; pattern: string; day: number };
const P = (day: number, pattern: string, list: [string, string, "E" | "M" | "H"][]): Problem[] =>
  list.map(([name, slug, diff]) => ({ name, slug, diff, pattern, day }));

export const PROBLEMS: Problem[] = [
  ...P(1, "Arrays and hashing", [["Two Sum", "two-sum", "E"], ["Contains Duplicate", "contains-duplicate", "E"], ["Group Anagrams", "group-anagrams", "M"], ["Top K Frequent Elements", "top-k-frequent-elements", "M"]]),
  ...P(2, "Two pointers", [["Valid Palindrome", "valid-palindrome", "E"], ["3Sum", "3sum", "M"], ["Container With Most Water", "container-with-most-water", "M"]]),
  ...P(4, "Sliding window", [["Best Time to Buy and Sell Stock", "best-time-to-buy-and-sell-stock", "E"], ["Longest Substring Without Repeating Characters", "longest-substring-without-repeating-characters", "M"], ["Minimum Window Substring", "minimum-window-substring", "H"]]),
  ...P(5, "Mixed review", [["Product of Array Except Self", "product-of-array-except-self", "M"], ["Longest Consecutive Sequence", "longest-consecutive-sequence", "M"], ["Encode and Decode Strings", "encode-and-decode-strings", "M"]]),
  ...P(6, "Stack", [["Valid Parentheses", "valid-parentheses", "E"], ["Min Stack", "min-stack", "M"], ["Daily Temperatures", "daily-temperatures", "M"]]),
  ...P(7, "Binary search", [["Binary Search", "binary-search", "E"], ["Search in Rotated Sorted Array", "search-in-rotated-sorted-array", "M"], ["Koko Eating Bananas", "koko-eating-bananas", "M"]]),
  ...P(8, "Linked lists", [["Reverse Linked List", "reverse-linked-list", "E"], ["Merge Two Sorted Lists", "merge-two-sorted-lists", "E"], ["Linked List Cycle", "linked-list-cycle", "E"], ["LRU Cache", "lru-cache", "M"]]),
  ...P(9, "Trees", [["Invert Binary Tree", "invert-binary-tree", "E"], ["Maximum Depth of Binary Tree", "maximum-depth-of-binary-tree", "E"], ["Validate Binary Search Tree", "validate-binary-search-tree", "M"]]),
  ...P(10, "Trees", [["Binary Tree Level Order Traversal", "binary-tree-level-order-traversal", "M"], ["Lowest Common Ancestor of a BST", "lowest-common-ancestor-of-a-binary-search-tree", "M"]]),
  ...P(11, "Heaps", [["Kth Largest Element in an Array", "kth-largest-element-in-an-array", "M"], ["K Closest Points to Origin", "k-closest-points-to-origin", "M"], ["Merge k Sorted Lists", "merge-k-sorted-lists", "H"]]),
  ...P(12, "Mixed review", [["Subtree of Another Tree", "subtree-of-another-tree", "E"], ["Kth Smallest Element in a BST", "kth-smallest-element-in-a-bst", "M"], ["Time Based Key-Value Store", "time-based-key-value-store", "M"]]),
  ...P(13, "Graphs", [["Number of Islands", "number-of-islands", "M"], ["Clone Graph", "clone-graph", "M"]]),
  ...P(14, "Graphs", [["Course Schedule", "course-schedule", "M"], ["Rotting Oranges", "rotting-oranges", "M"]]),
  ...P(15, "Backtracking", [["Subsets", "subsets", "M"], ["Combination Sum", "combination-sum", "M"], ["Permutations", "permutations", "M"]]),
  ...P(16, "Intervals", [["Merge Intervals", "merge-intervals", "M"], ["Insert Interval", "insert-interval", "M"], ["Non-overlapping Intervals", "non-overlapping-intervals", "M"]]),
  ...P(17, "Dynamic programming", [["Climbing Stairs", "climbing-stairs", "E"], ["House Robber", "house-robber", "M"]]),
  ...P(18, "Dynamic programming", [["Coin Change", "coin-change", "M"]]),
  ...P(20, "Dynamic programming", [["Longest Increasing Subsequence", "longest-increasing-subsequence", "M"], ["Unique Paths", "unique-paths", "M"], ["Longest Common Subsequence", "longest-common-subsequence", "M"]]),
  ...P(22, "Greedy", [["Maximum Subarray", "maximum-subarray", "M"], ["Jump Game", "jump-game", "M"], ["Gas Station", "gas-station", "M"]]),
];

export const MOCKS = [
  { name: "Baseline", day: 6, format: "5 min intro · 25 min coding · 25 min resume deep-dive · 5 min your questions", qs: ["90-second intro", "Code: Group Anagrams", "Deep-dive on Zorcha's 1M+ messages a day pipeline", "Why are you leaving Verint?"], sections: [["Intro", 5], ["Coding", 25], ["Resume deep-dive", 25], ["Your questions", 5]] },
  { name: "Full-stack and design", day: 13, format: "10 min React/JS · 15 min coding · 30 min system design", qs: ["Event loop output puzzle", "Explain Module Federation", "Code: debounce", "Design a real-time analytics dashboard"], sections: [["React and JS concepts", 10], ["Coding", 15], ["System design", 30]] },
  { name: "AI engineer", day: 20, format: "15 min LLM concepts · 30 min AI system design · 15 min project deep-dive", qs: ["Chunking tradeoffs", "How would you evaluate RAG?", "Design an AI support assistant", "Walk through Project 3's evals"], sections: [["LLM concepts", 15], ["AI system design", 30], ["Project deep-dive", 15]] },
  { name: "GTM and FDE", day: 26, format: "10 min GTM concepts · 30 min customer case · 20 min behavioral", qs: ["Explain the CRM data model", "Case: our reps waste hours researching leads, can you help?", "Conflict story", "Working with non-technical stakeholders"], sections: [["GTM concepts", 10], ["Customer case", 30], ["Behavioral", 20]] },
  { name: "Full loop", day: 27, format: "20 min coding · 25 min system design · 15 min behavioral and HR", qs: ["Code: Course Schedule", "Design a lead enrichment platform", "Failure story", "Salary and notice period"], sections: [["Coding", 20], ["System design", 25], ["Behavioral and HR", 15]] },
] as const;

export const DIMENSIONS = [
  { name: "Problem solving", levels: ["Jumps to code, misses the core idea", "Finds the approach with hints", "Finds an optimal approach alone, explains why", "Compares approaches, picks one with clear tradeoffs"] },
  { name: "Coding", levels: ["Doesn't run, messy", "Works, bugs fixed late", "Clean, correct, tests edge cases", "Idiomatic, well named, tests unprompted"] },
  { name: "Technical depth", levels: ["Buzzwords only", "Correct definitions", "Explains how it works plus one pitfall", "Connects to real systems, failure modes, numbers"] },
  { name: "System design", levels: ["No structure", "Some components, few tradeoffs", "Follows the framework, sound data model, handles scale", "Drives the conversation, deep dives, cost and operations"] },
  { name: "AI judgment", levels: ["Can't explain RAG or agents", "Explains concepts only", "Designs with evals, guardrails and cost in mind", "Brings real numbers from own projects"] },
  { name: "Communication", levels: ["Silent or rambling", "Explains when asked", "Thinks out loud, checks in", "Clear, concise, adapts to the listener"] },
  { name: "Ownership and impact", levels: ["Vague, \"we did\"", "Clear STAR, weak result", "Clear \"I\", measurable result, a lesson", "Judgment, influence and growth across stories"] },
  { name: "Customer sense", levels: ["Jumps to a solution", "Asks some questions", "Clarifies goal, metric, constraints first", "Reframes, scopes a pilot, manages expectations"] },
];

export const STORIES = [
  "PoC to production: Process Discovery at Verint",
  "Mermaid replacing BPMN, 30% cheaper",
  "Zorcha's 1M+ messages a day",
  "Innovation Dashboard, solo end to end",
  "Hackathon: CX Anomaly Detector",
  "React 19 migration on shared widgets",
  "Design feedback, Zephyr tests, Black Duck fixes",
  "KuberX SEO, +40% traffic",
];

export const INTROS = [
  { id: "30", label: "30 seconds", target: 30, text: "Hi, I'm Willium. I'm a full-stack software engineer with about two and a half years of experience, currently at Verint in Bangalore. There I took Intelligent Process Discovery from a proof of concept to an enterprise product, work that earned Verint's Bravo Award. Before that I was a founding engineer at Zorcha. I built a webhook-driven automation platform there that handled over a million messages a day on FastAPI, PostgreSQL and MongoDB. I like taking fuzzy ideas to production, and that's why this role interests me." },
  { id: "90", label: "90 seconds", target: 90, text: "Hi, I'm Willium. I graduated from IIIT Nagpur in 2024 and I've spent about two and a half years building production systems across frontend and backend.\n\nRight now I'm a software engineer at Verint. I led the frontend for Intelligent Task Discovery and built the Intelligent Process Discovery proof of concept, then took it to a production enterprise product. Along the way I replaced a BPMN viewer with a Mermaid-based workflow editor, which cut diagram generation costs by 30 percent. I also work on our micro-frontend platform with Webpack Module Federation, and I prototyped our React 19 setup and migrated shared widgets to it. The Process Discovery work earned Verint's Bravo Award.\n\nBefore Verint, I was a founding engineer at Zorcha, a small startup. I built a webhook-driven DM automation platform processing over a million messages a day, using React, TypeScript, Python, FastAPI, PostgreSQL and MongoDB. Earlier, at CredFlow, I built the KuberX platform on Node and Express, including a lead-data API for the business team.\n\nLately I've been going deep on LLM engineering: RAG, embeddings and agents with LangGraph. I've built projects like [your RAG project]. I'm looking for a role where I can combine solid backend and product engineering with AI, and that's what drew me to [company]." },
  { id: "180", label: "3 minutes", target: 180, text: "Who I am. I'm Willium, a software engineer with about two and a half years of experience. I have a B.Tech in Electronics and Communication from IIIT Nagpur. I moved into software through building things: a MERN internship, then full-time roles in a fintech, a startup and an enterprise company.\n\nCurrent role. At Verint, I work on process intelligence products. My biggest piece of work was Intelligent Process Discovery. It started as a proof of concept I built and owned. I integrated a Mermaid editor for workflow modeling, then led the move to a production enterprise product with a scalable frontend architecture. I replaced BPMN rendering with a lightweight text-based Mermaid editor, which cut diagram generation costs by 30 percent and made workflows easier to author. On the platform side, I build widgets in a micro-frontend architecture using Webpack Module Federation. I integrate them with REST APIs, with server-side filtering, pagination and Auth0 token handling. I also prototyped our React 19 setup and migrated shared components. Outside my main product, I built the Verint Innovation Dashboard end to end on React and FastAPI. I also built a CX anomaly detector at a company hackathon that reached the semi-finals. My Process Discovery work earned Verint's Bravo Award, its highest company award.\n\nStartup experience. Before Verint, I was a founding engineer at Zorcha. With a tiny team, I built a webhook-driven DM automation platform that processed over a million messages a day. I owned features across React and TypeScript on the frontend and Python and FastAPI on the backend. I designed the storage on PostgreSQL and MongoDB for reliability at that volume. That's where I learned to think about idempotency, retries and async processing under real load.\n\nEarlier. At CredFlow, I built the KuberX platform from scratch on Node and Express. I added SEO work that grew traffic by 40 percent and an API that pushed lead data into the business team's workflow.\n\nWhat I'm building now. Over the last month I've been going deep on AI engineering. I built a RAG system with pgvector and evaluations, a LangGraph agent, and an AI lead-enrichment workflow that writes into a CRM. [Swap in your strongest project.]\n\nWhy this role. I'm at my best when I take something ambiguous, talk to the people who need it, and ship a production version fast. [Company] does exactly that with [product], and I'd like to bring my backend, full-stack and automation experience to it." },
];

export const ROLE_ANGLES: Record<string, string> = {
  Backend: "I enjoy designing APIs and data systems that stay reliable under load, like the million-message pipeline at Zorcha, and I want to go deeper on distributed systems.",
  "Full-Stack": "I've shipped end to end, from micro-frontend architecture and React 19 migrations to FastAPI services, and I like owning a feature from database to UI.",
  "AI Engineer": "I already ship production web and backend systems. Now I'm applying that to LLM products: RAG, agents and evaluations, with the same focus on reliability and cost.",
  "GTM Engineer": "A lot of my work has been business automation, from Zorcha's DM engagement workflows to CredFlow's lead-data API. I want to build the systems that make revenue teams faster, with AI in the loop.",
  "Forward Deployed": "My best work has been turning a vague idea into a production product with the people who'll use it, as with Process Discovery at Verint. I'd love to do that directly with customers.",
};
