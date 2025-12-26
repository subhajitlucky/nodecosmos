export interface Topic {
    id: string;
    title: string;
    shortDescription: string;
    category: TopicCategory;
    icon: string;
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    mentalModel: string;
    codeExample: string;
    misconceptions: string[];
    relatedTopics: string[];
}

export type TopicCategory =
    | 'fundamentals'
    | 'execution'
    | 'event-loop'
    | 'libuv'
    | 'timers'
    | 'promises'
    | 'threading'
    | 'performance';

export interface LearningPath {
    id: string;
    title: string;
    description: string;
    icon: string;
    color: string;
    topicIds: string[];
}

export const learningPaths: LearningPath[] = [
    {
        id: 'fundamentals',
        title: 'Node.js Fundamentals',
        description: 'Understand what Node.js really is and its core architecture',
        icon: '🏗️',
        color: '#3b82f6',
        topicIds: ['what-is-nodejs', 'nodejs-architecture', 'v8-engine', 'single-threaded-myth'],
    },
    {
        id: 'execution',
        title: 'JavaScript Execution Model',
        description: 'Learn how JavaScript code actually runs in Node.js',
        icon: '⚡',
        color: '#f59e0b',
        topicIds: ['call-stack', 'heap-memory', 'execution-context', 'blocking-vs-nonblocking'],
    },
    {
        id: 'event-loop',
        title: 'Event Loop Deep Dive',
        description: 'Master all phases of the event loop',
        icon: '🔄',
        color: '#10b981',
        topicIds: ['event-loop-overview', 'event-loop-phases', 'timers-phase', 'pending-phase', 'idle-prepare-phase', 'poll-phase', 'check-phase', 'close-phase'],
    },
    {
        id: 'libuv',
        title: 'libuv & Async I/O',
        description: 'Understand the C library powering Node.js async operations',
        icon: '🔧',
        color: '#8b5cf6',
        topicIds: ['libuv-overview', 'io-callbacks', 'network-io', 'dns-operations', 'filesystem-operations'],
    },
    {
        id: 'timers',
        title: 'Timers & Scheduling',
        description: 'Master setTimeout, setImmediate, and process.nextTick',
        icon: '⏰',
        color: '#ec4899',
        topicIds: ['settimeout-vs-setimmediate', 'setimmediate-vs-nexttick', 'timer-internals'],
    },
    {
        id: 'promises',
        title: 'Promises & Microtasks',
        description: 'Understand the microtask queue and async/await',
        icon: '🎯',
        color: '#06b6d4',
        topicIds: ['microtask-queue', 'promise-jobs', 'async-await-execution'],
    },
    {
        id: 'threading',
        title: 'Thread Pool & Native Addons',
        description: 'Learn about Node.js multi-threading capabilities',
        icon: '🧵',
        color: '#f97316',
        topicIds: ['thread-pool', 'worker-threads', 'native-addons'],
    },
    {
        id: 'performance',
        title: 'Performance & Bottlenecks',
        description: 'Identify and fix common performance issues',
        icon: '📊',
        color: '#ef4444',
        topicIds: ['cpu-vs-io-bound', 'backpressure', 'streams-internals', 'performance-bottlenecks', 'common-event-loop-bugs'],
    },
];

export const topics: Topic[] = [
    // === Fundamentals ===
    {
        id: 'what-is-nodejs',
        title: 'What is Node.js?',
        shortDescription: 'Node.js is a runtime, not a programming language',
        category: 'fundamentals',
        icon: '🟢',
        difficulty: 'beginner',
        mentalModel: 'Think of Node.js as a "JavaScript player" - just like a CD player plays CDs, Node.js plays JavaScript code outside the browser. It bundles the V8 engine (from Chrome) with system-level APIs.',
        codeExample: `// This runs in Node.js, not a browser!
const fs = require('fs');
const http = require('http');

// Node.js can access the file system
fs.readFile('./data.txt', (err, data) => {
  console.log(data);
});

// And create servers
http.createServer((req, res) => {
  res.end('Hello from Node.js!');
}).listen(3000);`,
        misconceptions: [
            'Node.js is NOT a programming language',
            'Node.js is NOT a framework like Express',
            'Node.js is NOT single-threaded (it uses a thread pool)',
        ],
        relatedTopics: ['nodejs-architecture', 'v8-engine'],
    },
    {
        id: 'nodejs-architecture',
        title: 'Node.js Architecture',
        shortDescription: 'The layered structure: JavaScript → V8 → Node.js bindings → libuv → OS',
        category: 'fundamentals',
        icon: '🏛️',
        difficulty: 'beginner',
        mentalModel: 'Imagine a stack of interpreters: Your JS code talks to V8, V8 talks to Node.js C++ bindings, bindings talk to libuv, and libuv talks to the operating system.',
        codeExample: `// Your JavaScript code (top layer)
fs.readFile('./file.txt', callback);

// ↓ V8 compiles this to machine code
// ↓ Node.js C++ binding catches fs.readFile  
// ↓ libuv handles the async I/O
// ↓ Operating System does the actual file read
// ↑ Result bubbles back up through the layers`,
        misconceptions: [
            'Node.js does NOT run JavaScript directly - V8 does',
            'Async operations are NOT handled by JavaScript',
        ],
        relatedTopics: ['v8-engine', 'libuv-overview'],
    },
    {
        id: 'v8-engine',
        title: 'V8 JavaScript Engine',
        shortDescription: 'Google\'s high-performance JavaScript and WebAssembly engine',
        category: 'fundamentals',
        icon: '🔥',
        difficulty: 'intermediate',
        mentalModel: 'V8 is like a super-fast translator that converts JavaScript to machine code on-the-fly. It uses JIT (Just-In-Time) compilation for speed.',
        codeExample: `// V8 compiles this JavaScript...
function add(a, b) {
  return a + b;
}

// ...into optimized machine code
// (invisible to you, but blazingly fast!)

// V8 also manages:
// - Memory allocation (heap)
// - Garbage collection
// - Call stack execution`,
        misconceptions: [
            'V8 does NOT handle async operations',
            'V8 is NOT specific to Node.js (Chrome uses it too)',
        ],
        relatedTopics: ['call-stack', 'heap-memory'],
    },
    {
        id: 'single-threaded-myth',
        title: 'The Single-Threaded Myth',
        shortDescription: 'JavaScript is single-threaded, but Node.js is not',
        category: 'fundamentals',
        icon: '🧠',
        difficulty: 'intermediate',
        mentalModel: 'Your JavaScript code runs on ONE thread (the main thread). But Node.js has a pool of worker threads (via libuv) that handle heavy operations like file I/O and DNS lookups.',
        codeExample: `// Main thread (single)
console.log('This runs on main thread');

// These operations use the thread pool!
const crypto = require('crypto');

// 4 threads (default) handle these in parallel
crypto.pbkdf2('password', 'salt', 100000, 64, 'sha512', () => {});
crypto.pbkdf2('password', 'salt', 100000, 64, 'sha512', () => {});
crypto.pbkdf2('password', 'salt', 100000, 64, 'sha512', () => {});
crypto.pbkdf2('password', 'salt', 100000, 64, 'sha512', () => {});`,
        misconceptions: [
            'Node.js is NOT purely single-threaded',
            'The main JavaScript thread is single-threaded',
            'libuv thread pool handles CPU-intensive async work',
        ],
        relatedTopics: ['thread-pool', 'libuv-overview'],
    },

    // === Execution Model ===
    {
        id: 'call-stack',
        title: 'Call Stack',
        shortDescription: 'The LIFO data structure tracking function execution',
        category: 'execution',
        icon: '📚',
        difficulty: 'beginner',
        mentalModel: 'Imagine a stack of plates. Each function call adds a plate on top. When a function returns, its plate is removed. You can only access the top plate.',
        codeExample: `function first() {
  console.log('first');
  second();
  console.log('first done');
}

function second() {
  console.log('second');
  third();
}

function third() {
  console.log('third');
}

first();

// Call Stack evolution:
// 1. [first]
// 2. [first, second]
// 3. [first, second, third]
// 4. [first, second]
// 5. [first]
// 6. []`,
        misconceptions: [
            'Stack overflow happens when the stack gets too deep',
            'Async callbacks do NOT go on the call stack immediately',
        ],
        relatedTopics: ['execution-context', 'event-loop-overview'],
    },
    {
        id: 'heap-memory',
        title: 'Heap & Memory Model',
        shortDescription: 'Where JavaScript objects live in memory',
        category: 'execution',
        icon: '🗄️',
        difficulty: 'intermediate',
        mentalModel: 'The heap is like a warehouse where all your objects, arrays, and functions are stored. The call stack holds references (addresses) to items in the warehouse.',
        codeExample: `// These live on the HEAP
const user = { name: 'Alice' };
const numbers = [1, 2, 3];
const greet = function() {};

// The STACK holds references to heap locations
// Stack: user → 0x1234 → { name: 'Alice' }

// Garbage collection cleans up unreachable heap items
user = null; // { name: 'Alice' } becomes garbage`,
        misconceptions: [
            'Primitives (numbers, strings) are stored on the stack',
            'The heap is much larger than the stack',
        ],
        relatedTopics: ['call-stack', 'v8-engine'],
    },
    {
        id: 'execution-context',
        title: 'Execution Context',
        shortDescription: 'The environment where JavaScript code is evaluated',
        category: 'execution',
        icon: '🌍',
        difficulty: 'intermediate',
        mentalModel: 'Each function call creates a new "room" with its own variables, this binding, and scope chain. The call stack is a stack of these rooms.',
        codeExample: `// Global Execution Context created first
var globalVar = 'global';

function outer() {
  // New Execution Context for outer()
  var outerVar = 'outer';
  
  function inner() {
    // New Execution Context for inner()
    var innerVar = 'inner';
    console.log(globalVar, outerVar, innerVar);
  }
  
  inner();
}

outer();`,
        misconceptions: [
            'this is determined by how a function is called, not defined',
            'Arrow functions inherit the parent execution context',
        ],
        relatedTopics: ['call-stack', 'heap-memory'],
    },
    {
        id: 'blocking-vs-nonblocking',
        title: 'Blocking vs Non-Blocking Code',
        shortDescription: 'Understanding what blocks the event loop',
        category: 'execution',
        icon: '🚦',
        difficulty: 'beginner',
        mentalModel: 'Blocking code is like waiting in line at a slow cashier. Non-blocking code is like taking a number and coming back when called.',
        codeExample: `// BLOCKING - holds up everything
const fs = require('fs');
const data = fs.readFileSync('./large-file.txt'); // Waits here!
console.log('File read'); // Only runs after file is read

// NON-BLOCKING - doesn't wait
fs.readFile('./large-file.txt', (err, data) => {
  console.log('File read'); // Runs later via callback
});
console.log('This runs immediately!');`,
        misconceptions: [
            'All I/O in Node.js should be non-blocking',
            'CPU-intensive JS code IS blocking (no escape)',
        ],
        relatedTopics: ['event-loop-overview', 'cpu-vs-io-bound'],
    },

    // === Event Loop ===
    {
        id: 'event-loop-overview',
        title: 'Event Loop Overview',
        shortDescription: 'The heart of Node.js asynchronous programming',
        category: 'event-loop',
        icon: '🔄',
        difficulty: 'intermediate',
        mentalModel: 'The event loop is like a waiter in a restaurant. It takes orders (callbacks), delivers them when ready, and keeps checking for new orders. It never stops until the restaurant closes.',
        codeExample: `// The event loop processes in this order:
// 1. Execute synchronous code
// 2. Check process.nextTick queue
// 3. Check microtask queue (Promises)
// 4. Enter event loop phases:
//    → Timers → Pending → Idle → Poll → Check → Close
// 5. Repeat until nothing left to do

console.log('1. Sync');

process.nextTick(() => console.log('2. nextTick'));

Promise.resolve().then(() => console.log('3. Promise'));

setTimeout(() => console.log('4. setTimeout'), 0);

setImmediate(() => console.log('5. setImmediate'));

// Output: 1, 2, 3, 4 or 5 (order of 4/5 depends on context)`,
        misconceptions: [
            'The event loop is NOT a separate thread',
            "It does NOT 'wait' - it continuously checks queues",
        ],
        relatedTopics: ['event-loop-phases', 'microtask-queue'],
    },
    {
        id: 'event-loop-phases',
        title: 'Event Loop Phases',
        shortDescription: 'The 6 phases that make up one iteration of the event loop',
        category: 'event-loop',
        icon: '🎡',
        difficulty: 'advanced',
        mentalModel: 'Think of the event loop as a Ferris wheel with 6 stops. At each stop, it processes specific types of callbacks before moving to the next.',
        codeExample: `/*
┌───────────────────────────┐
│         timers            │ ← setTimeout, setInterval
├───────────────────────────┤
│   pending callbacks       │ ← I/O callbacks (deferred)
├───────────────────────────┤
│   idle, prepare           │ ← internal use only
├───────────────────────────┤
│         poll              │ ← retrieve new I/O events
├───────────────────────────┤
│         check             │ ← setImmediate callbacks
├───────────────────────────┤
│    close callbacks        │ ← socket.on('close')
└───────────────────────────┘
*/`,
        misconceptions: [
            'Microtasks run between EVERY phase, not in a phase',
            'The poll phase can block waiting for I/O',
        ],
        relatedTopics: ['timers-phase', 'poll-phase', 'check-phase'],
    },
    {
        id: 'timers-phase',
        title: 'Timers Phase',
        shortDescription: 'Execute callbacks scheduled by setTimeout and setInterval',
        category: 'event-loop',
        icon: '⏲️',
        difficulty: 'intermediate',
        mentalModel: 'The timers phase is like an alarm clock collection. It checks which alarms have gone off and runs their callbacks.',
        codeExample: `// Timers are checked in the timers phase
setTimeout(() => console.log('Timer 1'), 100);
setTimeout(() => console.log('Timer 2'), 50);
setTimeout(() => console.log('Timer 3'), 50);

// If called at the same time, order is:
// Timer 2, Timer 3, Timer 1
// (sorted by expiration time)

// NOTE: Timers are NOT guaranteed exact timing
// setTimeout(cb, 100) means "at least 100ms"`,
        misconceptions: [
            'setTimeout(cb, 0) does NOT run immediately',
            'Timer callbacks are batched per loop iteration',
        ],
        relatedTopics: ['settimeout-vs-setimmediate', 'event-loop-phases'],
    },
    {
        id: 'pending-phase',
        title: 'Pending Callbacks Phase',
        shortDescription: 'Execute I/O callbacks deferred from the previous loop',
        category: 'event-loop',
        icon: '📬',
        difficulty: 'advanced',
        mentalModel: "Some I/O callbacks can't run immediately due to system limits. They wait in a queue and run in this phase on the next loop iteration.",
        codeExample: `// Most I/O callbacks run in the poll phase
// But some system operations defer to pending:

// - TCP errors (ECONNREFUSED)
// - Some DNS callbacks
// - Pipe errors

// You rarely interact with this phase directly
// It's an internal optimization mechanism`,
        misconceptions: [
            'Not all I/O callbacks go through pending phase',
            'This phase handles edge cases, not regular I/O',
        ],
        relatedTopics: ['poll-phase', 'event-loop-phases'],
    },
    {
        id: 'idle-prepare-phase',
        title: 'Idle & Prepare Phase',
        shortDescription: 'Internal phases used by Node.js internals',
        category: 'event-loop',
        icon: '💤',
        difficulty: 'advanced',
        mentalModel: 'These are housekeeping phases. Idle runs when the loop is about to start a new iteration. Prepare runs right before polling for I/O.',
        codeExample: `// These phases are internal to libuv
// You cannot schedule callbacks here from JavaScript

// They're used for:
// - Internal Node.js housekeeping
// - Preparing for the poll phase
// - Cleanup tasks

// As a developer, you can safely ignore these phases`,
        misconceptions: [
            'Idle does not mean the loop is idle/sleeping',
            'These are not exposed to JavaScript code',
        ],
        relatedTopics: ['poll-phase', 'event-loop-phases'],
    },
    {
        id: 'poll-phase',
        title: 'Poll Phase',
        shortDescription: 'The main phase that retrieves new I/O events',
        category: 'event-loop',
        icon: '📡',
        difficulty: 'advanced',
        mentalModel: 'The poll phase is like checking your mailbox. It waits for new mail (I/O events) and processes what arrives. It may wait indefinitely if nothing else is scheduled.',
        codeExample: `// The poll phase:
// 1. Calculates how long to block for I/O
// 2. Processes I/O events in the poll queue

const fs = require('fs');

fs.readFile('./file.txt', (err, data) => {
  // This callback runs in the poll phase!
  console.log('File read complete');
});

// If there are:
// - Timers scheduled → poll blocks until timer expires
// - setImmediate scheduled → poll doesn't block, moves to check
// - Neither → poll may block indefinitely`,
        misconceptions: [
            'Poll can block the entire event loop (by design)',
            'Most I/O callbacks execute in this phase',
        ],
        relatedTopics: ['check-phase', 'io-callbacks'],
    },
    {
        id: 'check-phase',
        title: 'Check Phase',
        shortDescription: 'Execute setImmediate callbacks',
        category: 'event-loop',
        icon: '✅',
        difficulty: 'intermediate',
        mentalModel: 'The check phase is a dedicated stop for setImmediate callbacks. It runs right after the poll phase completes.',
        codeExample: `// setImmediate runs in the check phase
setImmediate(() => {
  console.log('setImmediate callback');
});

// Inside an I/O callback, setImmediate ALWAYS runs before setTimeout
const fs = require('fs');

fs.readFile('./file.txt', () => {
  setTimeout(() => console.log('timeout'), 0);
  setImmediate(() => console.log('immediate'));
});

// Output: immediate, timeout (guaranteed in I/O context)`,
        misconceptions: [
            'setImmediate is NOT truly "immediate"',
            'It runs after I/O, before the next timers phase',
        ],
        relatedTopics: ['settimeout-vs-setimmediate', 'poll-phase'],
    },
    {
        id: 'close-phase',
        title: 'Close Callbacks Phase',
        shortDescription: "Execute close event callbacks like socket.on('close')",
        category: 'event-loop',
        icon: '🚪',
        difficulty: 'intermediate',
        mentalModel: "This is the cleanup crew. When sockets, handles, or connections close, their 'close' event callbacks run here.",
        codeExample: `const net = require('net');

const server = net.createServer((socket) => {
  socket.on('close', () => {
    // This runs in the close callbacks phase
    console.log('Socket closed');
  });
  
  socket.destroy();
});

// Also catches:
// - process.on('exit')
// - Handle cleanup callbacks`,
        misconceptions: [
            'Not all cleanup runs here (some is synchronous)',
            'This is the last phase before the loop restarts',
        ],
        relatedTopics: ['event-loop-phases'],
    },

    // === Timers ===
    {
        id: 'settimeout-vs-setimmediate',
        title: 'setTimeout vs setImmediate',
        shortDescription: 'Understanding the subtle timing differences',
        category: 'timers',
        icon: '⚔️',
        difficulty: 'advanced',
        mentalModel: 'setTimeout schedules for the timers phase, setImmediate for the check phase. The order depends on when you call them.',
        codeExample: `// Top-level: order is NON-DETERMINISTIC
setTimeout(() => console.log('timeout'), 0);
setImmediate(() => console.log('immediate'));
// Could be either order!

// Inside I/O callback: ALWAYS immediate first
const fs = require('fs');
fs.readFile('./file.txt', () => {
  setTimeout(() => console.log('timeout'), 0);
  setImmediate(() => console.log('immediate'));
  // Always: immediate, timeout
});`,
        misconceptions: [
            'setTimeout(fn, 0) is NOT the same as setImmediate(fn)',
            'The order at top-level depends on system timer resolution',
        ],
        relatedTopics: ['timers-phase', 'check-phase'],
    },
    {
        id: 'setimmediate-vs-nexttick',
        title: 'setImmediate vs process.nextTick',
        shortDescription: 'nextTick runs before I/O, setImmediate runs after',
        category: 'timers',
        icon: '🔀',
        difficulty: 'advanced',
        mentalModel: 'process.nextTick is like cutting in line - it runs before ANYTHING else. setImmediate waits its turn in the check phase.',
        codeExample: `setImmediate(() => console.log('1. setImmediate'));
process.nextTick(() => console.log('2. nextTick'));
Promise.resolve().then(() => console.log('3. Promise'));

// Output: 2, 3, 1

// nextTick runs after current operation completes
// Microtasks (Promises) run after nextTick
// setImmediate waits for the check phase`,
        misconceptions: [
            'nextTick is NOT part of the event loop phases',
            'Too many nextTicks can starve I/O',
        ],
        relatedTopics: ['microtask-queue', 'check-phase'],
    },
    {
        id: 'timer-internals',
        title: 'Timer Internals',
        shortDescription: 'How Node.js manages timers internally',
        category: 'timers',
        icon: '⚙️',
        difficulty: 'advanced',
        mentalModel: 'Timers are stored in a priority queue sorted by expiration time. libuv uses operating system timers efficiently.',
        codeExample: `// Timers with same delay share internal structures
for (let i = 0; i < 1000; i++) {
  setTimeout(() => {}, 100); // All share one timer!
}

// Different delays = different internal timers
setTimeout(() => {}, 100);
setTimeout(() => {}, 200);

// clearTimeout just marks the callback as inactive
const t = setTimeout(() => {}, 100);
clearTimeout(t); // Callback won't run, but timer may still fire`,
        misconceptions: [
            'setTimeout precision is NOT millisecond-accurate',
            'Many timeouts with same delay are batched',
        ],
        relatedTopics: ['timers-phase', 'libuv-overview'],
    },

    // === Promises & Microtasks ===
    {
        id: 'microtask-queue',
        title: 'Microtask Queue',
        shortDescription: 'The highest priority callback queue',
        category: 'promises',
        icon: '⚡',
        difficulty: 'intermediate',
        mentalModel: 'Microtasks are VIP callbacks. They cut in line and run after EVERY event loop phase, before moving to the next phase.',
        codeExample: `// Microtasks include:
// - Promise.then/catch/finally
// - queueMicrotask()

console.log('1. sync');

setTimeout(() => console.log('4. timeout'), 0);

Promise.resolve().then(() => {
  console.log('2. microtask 1');
  Promise.resolve().then(() => console.log('3. microtask 2'));
});

// Output: 1, 2, 3, 4
// Microtasks drain completely before next phase!`,
        misconceptions: [
            'Infinite microtasks can starve the event loop',
            'Microtasks run between event loop phases',
        ],
        relatedTopics: ['promise-jobs', 'event-loop-phases'],
    },
    {
        id: 'promise-jobs',
        title: 'Promise Jobs',
        shortDescription: 'How Promises schedule their callbacks',
        category: 'promises',
        icon: '🎁',
        difficulty: 'intermediate',
        mentalModel: 'When a Promise resolves, its .then() callbacks become "jobs" added to the microtask queue.',
        codeExample: `const p = new Promise((resolve) => {
  console.log('1. Promise executor (sync!)');
  resolve('done');
});

p.then((value) => {
  console.log('3. then callback:', value);
});

console.log('2. after then');

// Output: 1, 2, 3
// The executor runs synchronously!
// Only the .then() callback is async`,
        misconceptions: [
            'Promise constructor callback is SYNCHRONOUS',
            'Only .then/.catch/.finally are async',
        ],
        relatedTopics: ['microtask-queue', 'async-await-execution'],
    },
    {
        id: 'async-await-execution',
        title: 'async/await Execution',
        shortDescription: 'Syntactic sugar over Promises',
        category: 'promises',
        icon: '🍬',
        difficulty: 'intermediate',
        mentalModel: 'async/await is just Promises in disguise. await pauses the function and resumes via the microtask queue.',
        codeExample: `async function demo() {
  console.log('1. async start');
  
  await Promise.resolve();
  // Everything after await is wrapped in .then()
  
  console.log('3. after await');
}

demo();
console.log('2. after call');

// Output: 1, 2, 3

// Equivalent to:
function demoDesugared() {
  console.log('1. async start');
  return Promise.resolve().then(() => {
    console.log('3. after await');
  });
}`,
        misconceptions: [
            'await does NOT block the thread',
            'Code before first await runs synchronously',
        ],
        relatedTopics: ['promise-jobs', 'microtask-queue'],
    },

    // === libuv ===
    {
        id: 'libuv-overview',
        title: 'libuv Overview',
        shortDescription: 'The cross-platform async I/O library powering Node.js',
        category: 'libuv',
        icon: '🔌',
        difficulty: 'intermediate',
        mentalModel: 'libuv is the translator between Node.js and the operating system. It provides a unified API for async I/O across Windows, Linux, and macOS.',
        codeExample: `// libuv provides:
// ✓ Event loop implementation
// ✓ Async file system operations  
// ✓ Async DNS operations
// ✓ Thread pool for CPU-intensive work
// ✓ Child process management
// ✓ TCP/UDP sockets
// ✓ Timers

// Written in C for performance
// Node.js C++ bindings call into libuv`,
        misconceptions: [
            'libuv is NOT JavaScript',
            'Network I/O uses OS async primitives (epoll, kqueue, IOCP)',
            'File I/O uses the thread pool (no OS async support)',
        ],
        relatedTopics: ['thread-pool', 'nodejs-architecture'],
    },
    {
        id: 'io-callbacks',
        title: 'I/O Callbacks',
        shortDescription: 'How async I/O results are delivered back to JavaScript',
        category: 'libuv',
        icon: '📥',
        difficulty: 'intermediate',
        mentalModel: 'I/O callbacks are like pizza delivery. You order (start I/O), continue your life, and the pizza (callback) arrives when ready.',
        codeExample: `const fs = require('fs');

// You start the "order"
fs.readFile('./file.txt', (err, data) => {
  // This callback is "delivered" via the poll phase
  console.log('File contents:', data);
});

// Your code continues immediately
console.log('Order placed, doing other things...');

// libuv handles:
// 1. Delegating to thread pool
// 2. Waiting for completion
// 3. Queuing callback for poll phase`,
        misconceptions: [
            'I/O callbacks do not block the main thread',
            'Most I/O callbacks run in the poll phase',
        ],
        relatedTopics: ['poll-phase', 'libuv-overview'],
    },
    {
        id: 'network-io',
        title: 'Network I/O',
        shortDescription: 'How Node.js handles network operations asynchronously',
        category: 'libuv',
        icon: '🌐',
        difficulty: 'intermediate',
        mentalModel: 'Network I/O uses the operating system\'s native async APIs (epoll on Linux, kqueue on macOS, IOCP on Windows). It does NOT use the thread pool.',
        codeExample: `const http = require('http');

// Network I/O is truly async via OS primitives
http.get('http://example.com', (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => console.log(data));
});

// This does NOT use the thread pool!
// The OS kernel handles the async waiting
// libuv just wraps the OS APIs`,
        misconceptions: [
            'Network I/O does NOT use the thread pool',
            'It uses OS-level async (very efficient)',
        ],
        relatedTopics: ['libuv-overview', 'filesystem-operations'],
    },
    {
        id: 'dns-operations',
        title: 'DNS & File System Operations',
        shortDescription: 'Thread pool operations: DNS lookups and file I/O',
        category: 'libuv',
        icon: '🗂️',
        difficulty: 'intermediate',
        mentalModel: 'Unlike network I/O, file operations and DNS lookups use the thread pool because operating systems don\'t provide good async APIs for them.',
        codeExample: `const dns = require('dns');
const fs = require('fs');

// DNS lookup uses thread pool
dns.lookup('google.com', (err, address) => {
  console.log('IP:', address);
});

// File operations use thread pool
fs.readFile('./file.txt', (err, data) => {
  console.log('Content:', data);
});

// Both compete for the same 4 threads (default)
// Heavy file I/O can slow down DNS!`,
        misconceptions: [
            'File I/O is NOT truly async at OS level',
            'The thread pool has only 4 threads by default',
            'UV_THREADPOOL_SIZE can increase this (max 1024)',
        ],
        relatedTopics: ['thread-pool', 'libuv-overview'],
    },
    {
        id: 'filesystem-operations',
        title: 'File System Operations',
        shortDescription: 'Async file I/O through the thread pool',
        category: 'libuv',
        icon: '📁',
        difficulty: 'intermediate',
        mentalModel: 'File operations are offloaded to worker threads because no operating system provides truly async file I/O. The thread pool simulates async behavior.',
        codeExample: `const fs = require('fs');

// Async (uses thread pool)
fs.readFile('./large-file.txt', (err, data) => {
  // Runs after thread pool worker completes
});

// Sync (blocks main thread!)
const data = fs.readFileSync('./large-file.txt');

// Streams are async but still use thread pool
const stream = fs.createReadStream('./large-file.txt');`,
        misconceptions: [
            'Async file I/O still uses threads internally',
            "It's not magic - threads do the blocking work",
        ],
        relatedTopics: ['thread-pool', 'streams-internals'],
    },

    // === Threading ===
    {
        id: 'thread-pool',
        title: 'Thread Pool',
        shortDescription: 'The libuv worker threads for CPU-intensive operations',
        category: 'threading',
        icon: '🏊',
        difficulty: 'intermediate',
        mentalModel: 'The thread pool is like a team of helper workers. They handle tasks that would block the main thread, like file I/O and crypto operations.',
        codeExample: `const crypto = require('crypto');

// Default: 4 threads in the pool
// These run in PARALLEL on different threads!
crypto.pbkdf2('pw', 'salt', 100000, 64, 'sha512', () => console.log('1'));
crypto.pbkdf2('pw', 'salt', 100000, 64, 'sha512', () => console.log('2'));
crypto.pbkdf2('pw', 'salt', 100000, 64, 'sha512', () => console.log('3'));
crypto.pbkdf2('pw', 'salt', 100000, 64, 'sha512', () => console.log('4'));
// 5th one waits for a free thread
crypto.pbkdf2('pw', 'salt', 100000, 64, 'sha512', () => console.log('5'));

// Increase thread pool: UV_THREADPOOL_SIZE=8`,
        misconceptions: [
            'Thread pool is NOT for your JS code (use Worker Threads)',
            'Network I/O does NOT use the thread pool',
            'Default is 4 threads, max is 1024',
        ],
        relatedTopics: ['worker-threads', 'dns-operations'],
    },
    {
        id: 'worker-threads',
        title: 'Worker Threads',
        shortDescription: 'Run JavaScript in parallel threads',
        category: 'threading',
        icon: '👷',
        difficulty: 'advanced',
        mentalModel: 'Worker Threads let you run JavaScript in separate threads. Each worker has its own V8 instance and event loop. They communicate via message passing.',
        codeExample: `const { Worker, isMainThread, parentPort } = require('worker_threads');

if (isMainThread) {
  // Main thread
  const worker = new Worker(__filename);
  worker.on('message', (msg) => console.log('From worker:', msg));
  worker.postMessage('Hello, Worker!');
} else {
  // Worker thread
  parentPort.on('message', (msg) => {
    console.log('From main:', msg);
    parentPort.postMessage('Hello, Main!');
  });
}`,
        misconceptions: [
            'Workers do NOT share memory (by default)',
            'Each worker has its OWN event loop',
            'Use SharedArrayBuffer for shared memory',
        ],
        relatedTopics: ['thread-pool', 'cpu-vs-io-bound'],
    },
    {
        id: 'native-addons',
        title: 'Native Addons (Conceptual)',
        shortDescription: 'Extend Node.js with C++ code',
        category: 'threading',
        icon: '🔧',
        difficulty: 'advanced',
        mentalModel: 'Native addons are C++ modules that can be called from JavaScript. They\'re used for performance-critical code or accessing OS APIs not exposed by Node.js.',
        codeExample: `// Native addons are written in C++
// They can:
// - Run code on separate threads
// - Access low-level OS APIs
// - Optimize CPU-intensive operations
// - Interface with C libraries

// Example use cases:
// - Image/video processing (sharp)
// - Database drivers (better-sqlite3)
// - Cryptography (argon2)
// - System information (systeminformation)

// Built with node-gyp or cmake-js`,
        misconceptions: [
            'Native addons are NOT portable (must recompile)',
            'They can crash the entire Node.js process',
        ],
        relatedTopics: ['worker-threads', 'thread-pool'],
    },

    // === Performance ===
    {
        id: 'cpu-vs-io-bound',
        title: 'CPU-bound vs I/O-bound Tasks',
        shortDescription: 'Understanding what slows down your Node.js app',
        category: 'performance',
        icon: '⚖️',
        difficulty: 'intermediate',
        mentalModel: 'I/O-bound: waiting for data (network, disk). CPU-bound: crunching numbers. Node.js excels at I/O-bound, struggles with CPU-bound.',
        codeExample: `// I/O-BOUND (Node.js handles well)
// - Database queries
// - HTTP requests
// - File reads
// Node.js waits efficiently, handling many connections

// CPU-BOUND (blocks the event loop!)
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

fibonacci(45); // This BLOCKS everything!

// Solutions for CPU-bound:
// 1. Worker Threads
// 2. Child Processes
// 3. Microservice offloading`,
        misconceptions: [
            'Node.js is NOT good for CPU-intensive tasks',
            'Use worker threads for CPU-heavy work',
        ],
        relatedTopics: ['worker-threads', 'blocking-vs-nonblocking'],
    },
    {
        id: 'backpressure',
        title: 'Backpressure',
        shortDescription: 'Handling producer-consumer speed mismatches',
        category: 'performance',
        icon: '🚰',
        difficulty: 'advanced',
        mentalModel: 'Backpressure is like a water pipe. If you pour too fast (producer), the pipe overflows. Backpressure signals the source to slow down.',
        codeExample: `const fs = require('fs');

const readable = fs.createReadStream('./huge-file.txt');
const writable = fs.createWriteStream('./copy.txt');

// BAD: Ignoring backpressure
readable.on('data', (chunk) => {
  writable.write(chunk); // May overflow buffer!
});

// GOOD: Respecting backpressure
readable.pipe(writable); // pipe() handles it automatically

// Or manually:
readable.on('data', (chunk) => {
  const canContinue = writable.write(chunk);
  if (!canContinue) {
    readable.pause();
    writable.once('drain', () => readable.resume());
  }
});`,
        misconceptions: [
            'pipe() automatically handles backpressure',
            'Ignoring backpressure causes memory issues',
        ],
        relatedTopics: ['streams-internals', 'performance-bottlenecks'],
    },
    {
        id: 'streams-internals',
        title: 'Streams Internals',
        shortDescription: 'How Node.js streams work under the hood',
        category: 'performance',
        icon: '🌊',
        difficulty: 'advanced',
        mentalModel: 'Streams are like conveyor belts. Data flows through piece by piece instead of loading everything into memory at once.',
        codeExample: `const { Readable, Writable, Transform } = require('stream');

// Streams have internal buffers
// highWaterMark controls buffer size (16KB default)

const readable = new Readable({
  highWaterMark: 16 * 1024, // 16KB buffer
  read(size) {
    this.push(getNextChunk());
  }
});

// Data flows: Readable → Transform → Writable
readable
  .pipe(transformStream)
  .pipe(writable);

// Streams emit events:
// - 'data' when chunk is available
// - 'end' when source is exhausted
// - 'drain' when buffer has space`,
        misconceptions: [
            'Streams do NOT load everything into memory',
            'Each stream type has an internal buffer',
        ],
        relatedTopics: ['backpressure', 'filesystem-operations'],
    },
    {
        id: 'performance-bottlenecks',
        title: 'Node.js Performance Bottlenecks',
        shortDescription: 'Common issues that slow down Node.js applications',
        category: 'performance',
        icon: '🐌',
        difficulty: 'intermediate',
        mentalModel: 'Most bottlenecks come from blocking the event loop or running out of resources (memory, threads, connections).',
        codeExample: `// BOTTLENECK 1: Blocking the event loop
JSON.parse(hugeString); // Blocks!

// BOTTLENECK 2: Sync operations
fs.readFileSync('./huge-file.txt'); // Blocks!

// BOTTLENECK 3: Too many open connections
// Not closing DB connections, HTTP requests

// BOTTLENECK 4: Memory leaks
global.leakyArray = [];
setInterval(() => {
  global.leakyArray.push(new Array(1000000));
}, 100);

// BOTTLENECK 5: Unhandled promise rejections
Promise.reject('oops'); // Crashes in newer Node.js`,
        misconceptions: [
            'Most bottlenecks are developer errors',
            'The event loop is rarely the actual bottleneck',
        ],
        relatedTopics: ['common-event-loop-bugs', 'cpu-vs-io-bound'],
    },
    {
        id: 'common-event-loop-bugs',
        title: 'Common Event Loop Bugs',
        shortDescription: 'Mistakes developers make with async code',
        category: 'performance',
        icon: '🐛',
        difficulty: 'intermediate',
        mentalModel: 'Most async bugs come from misunderstanding execution order or forgetting that operations are non-blocking.',
        codeExample: `// BUG 1: Expecting sync behavior
let result;
fs.readFile('./file.txt', (err, data) => {
  result = data;
});
console.log(result); // undefined!

// BUG 2: Infinite microtask loop
function badLoop() {
  Promise.resolve().then(badLoop);
}
badLoop(); // Starves the event loop!

// BUG 3: Uncaught async errors
async function fetch() {
  throw new Error('oops');
}
fetch(); // Unhandled rejection!

// BUG 4: Callback hell / pyramid of doom
fs.readFile('./a', (err, a) => {
  fs.readFile('./b', (err, b) => {
    fs.readFile('./c', (err, c) => {
      // Nesting hell...
    });
  });
});`,
        misconceptions: [
            'async/await makes code look sync but it isnt',
            'Always handle promise rejections',
        ],
        relatedTopics: ['async-await-execution', 'microtask-queue'],
    },
];

export function getTopicById(id: string): Topic | undefined {
    return topics.find((t) => t.id === id);
}

export function getTopicsByCategory(category: TopicCategory): Topic[] {
    return topics.filter((t) => t.category === category);
}

export function getLearningPathById(id: string): LearningPath | undefined {
    return learningPaths.find((p) => p.id === id);
}

export function getTopicsForPath(pathId: string): Topic[] {
    const path = getLearningPathById(pathId);
    if (!path) return [];
    return path.topicIds
        .map((id) => getTopicById(id))
        .filter((t): t is Topic => t !== undefined);
}
