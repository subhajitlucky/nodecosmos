import { create } from 'zustand';

export interface ExecutionFrame {
    id: string;
    name: string;
    type: 'function' | 'global' | 'callback' | 'promise' | 'async';
    line?: number;
}

export interface QueueItem {
    id: string;
    name: string;
    type: 'timer' | 'immediate' | 'io' | 'promise' | 'nexttick';
    callback: string;
    delay?: number;
    addedAt: number;
}

export interface ThreadTask {
    id: string;
    name: string;
    type: 'fs' | 'dns' | 'crypto' | 'zlib';
    progress: number;
    threadId: number;
}

export type EventLoopPhase =
    | 'timers'
    | 'pending'
    | 'idle'
    | 'poll'
    | 'check'
    | 'close';

interface ExecutionState {
    // Playback state
    isPlaying: boolean;
    isPaused: boolean;
    speed: number; // 0.5x, 1x, 2x
    currentStep: number;
    totalSteps: number;

    // Runtime state
    callStack: ExecutionFrame[];
    macroTaskQueue: QueueItem[];
    microTaskQueue: QueueItem[];
    nextTickQueue: QueueItem[];
    currentPhase: EventLoopPhase;
    threadPool: (ThreadTask | null)[];

    // Code
    code: string;
    currentLine: number;

    // Actions
    setCode: (code: string) => void;
    play: () => void;
    pause: () => void;
    step: () => void;
    reset: () => void;
    setSpeed: (speed: number) => void;

    // Runtime mutations
    pushToCallStack: (frame: ExecutionFrame) => void;
    popFromCallStack: () => void;
    addMacroTask: (item: QueueItem) => void;
    addMicroTask: (item: QueueItem) => void;
    addNextTick: (item: QueueItem) => void;
    setPhase: (phase: EventLoopPhase) => void;
    setCurrentLine: (line: number) => void;
}

const initialState = {
    isPlaying: false,
    isPaused: false,
    speed: 1,
    currentStep: 0,
    totalSteps: 0,
    callStack: [],
    macroTaskQueue: [],
    microTaskQueue: [],
    nextTickQueue: [],
    currentPhase: 'poll' as EventLoopPhase,
    threadPool: [null, null, null, null],
    code: `// Try this example!
console.log('Start');

setTimeout(() => {
  console.log('Timeout 1');
}, 0);

Promise.resolve().then(() => {
  console.log('Promise 1');
}).then(() => {
  console.log('Promise 2');
});

setTimeout(() => {
  console.log('Timeout 2');
}, 0);

console.log('End');`,
    currentLine: 0,
};

export const useExecutionStore = create<ExecutionState>()((set, get) => ({
    ...initialState,

    setCode: (code) => set({ code }),

    play: () => set({ isPlaying: true, isPaused: false }),

    pause: () => set({ isPlaying: false, isPaused: true }),

    step: () => {
        const { currentStep, totalSteps } = get();
        if (currentStep < totalSteps) {
            set({ currentStep: currentStep + 1 });
        }
    },

    reset: () => set({
        ...initialState,
        code: get().code,
    }),

    setSpeed: (speed) => set({ speed }),

    pushToCallStack: (frame) => set((state) => ({
        callStack: [...state.callStack, frame],
    })),

    popFromCallStack: () => set((state) => ({
        callStack: state.callStack.slice(0, -1),
    })),

    addMacroTask: (item) => set((state) => ({
        macroTaskQueue: [...state.macroTaskQueue, item],
    })),

    addMicroTask: (item) => set((state) => ({
        microTaskQueue: [...state.microTaskQueue, item],
    })),

    addNextTick: (item) => set((state) => ({
        nextTickQueue: [...state.nextTickQueue, item],
    })),

    setPhase: (phase) => set({ currentPhase: phase }),

    setCurrentLine: (line) => set({ currentLine: line }),
}));
