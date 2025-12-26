import { motion, AnimatePresence } from 'framer-motion';
import { useExecutionStore } from '../../stores/executionStore';

export function CallStackVisualizer() {
    const { callStack } = useExecutionStore();

    return (
        <div className="h-full">
            <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--color-text-primary)' }}>
                Call Stack
            </h3>

            <div
                className="h-[180px] rounded-lg p-2 flex flex-col-reverse overflow-y-auto"
                style={{ backgroundColor: 'var(--color-bg-tertiary)' }}
            >
                <AnimatePresence mode="popLayout">
                    {callStack.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex items-center justify-center h-full"
                        >
                            <span className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                                Stack is empty
                            </span>
                        </motion.div>
                    ) : (
                        callStack.map((frame, index) => (
                            <motion.div
                                key={frame.id}
                                layout
                                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -20, scale: 0.9 }}
                                className="mb-1 px-3 py-2 rounded text-sm font-mono"
                                style={{
                                    backgroundColor: index === callStack.length - 1
                                        ? 'var(--color-node-green)' + '30'
                                        : 'var(--color-bg-secondary)',
                                    borderLeft: index === callStack.length - 1
                                        ? '3px solid var(--color-node-green)'
                                        : '3px solid var(--color-border)',
                                    color: 'var(--color-text-primary)'
                                }}
                            >
                                <div className="flex items-center justify-between">
                                    <span className="flex items-center gap-2">
                                        <FrameTypeIcon type={frame.type} />
                                        {frame.name}
                                    </span>
                                    {frame.line && (
                                        <span
                                            className="text-xs"
                                            style={{ color: 'var(--color-text-muted)' }}
                                        >
                                            line {frame.line}
                                        </span>
                                    )}
                                </div>
                            </motion.div>
                        ))
                    )}
                </AnimatePresence>
            </div>

            {/* Stack Info */}
            <div className="mt-2 flex items-center justify-between text-xs" style={{ color: 'var(--color-text-muted)' }}>
                <span>Depth: {callStack.length}</span>
                <span>LIFO (Last In, First Out)</span>
            </div>
        </div>
    );
}

function FrameTypeIcon({ type }: { type: string }) {
    const icons: Record<string, { icon: string; color: string }> = {
        global: { icon: '🌍', color: '#6b7280' },
        function: { icon: 'ƒ', color: '#3b82f6' },
        callback: { icon: '↩', color: '#10b981' },
        promise: { icon: '⏳', color: '#ec4899' },
        async: { icon: '⚡', color: '#f59e0b' },
    };

    const config = icons[type] || icons.function;

    return (
        <span
            className="w-5 h-5 rounded text-xs flex items-center justify-center"
            style={{ backgroundColor: config.color + '20', color: config.color }}
        >
            {config.icon}
        </span>
    );
}
