import { motion, AnimatePresence } from 'framer-motion';
import { useExecutionStore } from '../../stores/executionStore';

export function TaskQueueVisualizer() {
    const { macroTaskQueue, microTaskQueue, nextTickQueue } = useExecutionStore();

    return (
        <div className="h-full">
            <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--color-text-primary)' }}>
                Task Queues
            </h3>

            <div className="space-y-3">
                {/* Next Tick Queue */}
                <QueueSection
                    title="process.nextTick"
                    items={nextTickQueue}
                    color="var(--color-nexttick)"
                    emptyText="Empty"
                />

                {/* Microtask Queue */}
                <QueueSection
                    title="Microtasks (Promises)"
                    items={microTaskQueue}
                    color="var(--color-microtask)"
                    emptyText="Empty"
                />

                {/* Macrotask Queue */}
                <QueueSection
                    title="Macrotasks (Timers, I/O)"
                    items={macroTaskQueue}
                    color="var(--color-macrotask)"
                    emptyText="Empty"
                />
            </div>

            {/* Legend */}
            <div className="mt-4 pt-3 border-t text-xs" style={{ borderColor: 'var(--color-border)' }}>
                <p style={{ color: 'var(--color-text-muted)' }}>
                    Priority: nextTick → microtasks → macrotasks
                </p>
            </div>
        </div>
    );
}

interface QueueSectionProps {
    title: string;
    items: { id: string; name: string }[];
    color: string;
    emptyText: string;
}

function QueueSection({ title, items, color, emptyText }: QueueSectionProps) {
    return (
        <div>
            <div className="flex items-center gap-2 mb-1">
                <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: color }}
                />
                <span className="text-xs font-medium" style={{ color: 'var(--color-text-secondary)' }}>
                    {title}
                </span>
                <span
                    className="text-xs px-1.5 py-0.5 rounded"
                    style={{ backgroundColor: color + '20', color }}
                >
                    {items.length}
                </span>
            </div>

            <div
                className="min-h-[32px] rounded p-1 flex items-center gap-1 overflow-x-auto"
                style={{ backgroundColor: 'var(--color-bg-tertiary)' }}
            >
                <AnimatePresence mode="popLayout">
                    {items.length === 0 ? (
                        <span className="text-xs px-2" style={{ color: 'var(--color-text-muted)' }}>
                            {emptyText}
                        </span>
                    ) : (
                        items.map((item) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, scale: 0.8, x: 20 }}
                                animate={{ opacity: 1, scale: 1, x: 0 }}
                                exit={{ opacity: 0, scale: 0.8, x: -20 }}
                                className="px-2 py-1 rounded text-xs whitespace-nowrap"
                                style={{
                                    backgroundColor: color + '20',
                                    color,
                                    border: `1px solid ${color}40`
                                }}
                            >
                                {item.name}
                            </motion.div>
                        ))
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
