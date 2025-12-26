# NodeCosmos - Visual Node.js Runtime Learning

A visual-first, interactive educational microsite that explains how the Node.js runtime works under the hood. The site covers the Event Loop, libuv, async I/O, timers, microtasks, thread pool, and interaction with the operating system using accurate, animated simulations.

![NodeCosmos Screenshot](./docs/screenshot.png)

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 🎯 Features

### Learning Paths
- **Node.js Fundamentals** - What Node.js is (runtime, not language)
- **JavaScript Execution Model** - Call stack, heap, execution context
- **Event Loop Deep Dive** - All 6 phases with visualizations
- **libuv & Async I/O** - Thread pool, network I/O, file operations
- **Timers & Scheduling** - setTimeout vs setImmediate vs nextTick
- **Promises & Microtasks** - Microtask queue and async/await
- **Thread Pool & Native Addons** - Worker threads, native code
- **Performance & Bottlenecks** - Common issues and solutions

### Interactive Playground
- Monaco-powered code editor
- Visual call stack
- Event loop phase timeline
- Macro/micro task queue visualization
- Thread pool activity display
- Step-by-step execution mode

### 32+ Topics Covered
Each topic includes:
- Short definition
- Mental model or analogy
- Code example
- Common misconceptions
- Related topics

## 🧠 What is Simulated

This is a **frontend-only** educational simulation. The playground visualizes:

| What's Simulated | What's NOT Simulated |
|-----------------|---------------------|
| Call stack push/pop | Actual JS execution |
| Event loop phases | Real async timing |
| Queue visualization | OS-level I/O |
| Thread pool concept | Actual threads |
| Execution order | Performance metrics |

The simulation is designed to build **mental models**, not to replace actual Node.js execution.

## ⚠️ Limitations

1. **No Backend**: Everything runs in the browser. No actual Node.js runtime.
2. **Simplified Timing**: Real event loop timing depends on OS, load, etc.
3. **Approximate I/O**: I/O operations are simulated, not real.
4. **Educational Focus**: Some details may be simplified for clarity.

## 🛠️ Tech Stack

- **React 19** + **TypeScript**
- **Vite** for fast development
- **TailwindCSS** for styling
- **Framer Motion** for animations
- **Monaco Editor** for code editing
- **Zustand** for state management
- **React Router** for navigation

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/         # Navbar, Footer, Layout
│   ├── ui/             # GlassCard, Button, CodeBlock
│   └── visualizers/    # Event loop, queues, thread pool
├── pages/              # Home, Learn, Playground, About
├── data/               # Topic content and definitions
├── stores/             # Zustand stores (theme, execution)
└── index.css           # Theme variables and animations
```

## 🎨 Theming

Supports dark and light modes with localStorage persistence:
- Toggle via navbar button
- System preference detection
- Respects `prefers-reduced-motion`

## 📚 Topics Reference

<details>
<summary>All 32 Topics</summary>

1. What is Node.js
2. Node.js Architecture
3. V8 JavaScript Engine
4. Single-Threaded Myth
5. Call Stack
6. Heap & Memory Model
7. Execution Context
8. Blocking vs Non-Blocking
9. Event Loop Overview
10. Event Loop Phases
11. Timers Phase
12. Pending Callbacks Phase
13. Idle & Prepare Phase
14. Poll Phase
15. Check Phase
16. Close Callbacks Phase
17. setTimeout vs setImmediate
18. setImmediate vs process.nextTick
19. Timer Internals
20. Microtask Queue
21. Promise Jobs
22. async/await Execution
23. libuv Overview
24. I/O Callbacks
25. Network I/O
26. DNS & File System Operations
27. File System Operations
28. Thread Pool
29. Worker Threads
30. Native Addons
31. CPU-bound vs I/O-bound
32. Backpressure
33. Streams Internals
34. Performance Bottlenecks
35. Common Event Loop Bugs

</details>

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs or inaccuracies
- Suggest new topics
- Improve visualizations
- Fix typos

## 📄 License

MIT

---

Made with ❤️ for the Node.js community
