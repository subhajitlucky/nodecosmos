import { motion } from 'framer-motion';
import { useExecutionStore } from '../../stores/executionStore';

export function ThreadPoolVisualizer() {
    const { threadPool } = useExecutionStore();

    return (
        <div className="h-full">
            <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--color-text-primary)' }}>
                libuv Thread Pool
            </h3>

            <div className="grid grid-cols-2 gap-2">
                {threadPool.map((task, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-3 rounded-lg relative overflow-hidden"
                        style={{
                            backgroundColor: task
                                ? 'var(--color-thread-active)' + '15'
                                : 'var(--color-bg-tertiary)',
                            border: task
                                ? '1px solid var(--color-thread-active)40'
                                : '1px solid var(--color-border)'
                        }}
                    >
                        {/* Thread Label */}
                        <div className="flex items-center gap-2 mb-2">
                            <div
                                className="w-2 h-2 rounded-full"
                                style={{
                                    backgroundColor: task
                                        ? 'var(--color-thread-active)'
                                        : 'var(--color-thread-idle)'
                                }}
                            />
                            <span
                                className="text-xs font-mono"
                                style={{ color: 'var(--color-text-secondary)' }}
                            >
                                Thread {index + 1}
                            </span>
                        </div>

                        {/* Task Info */}
                        {task ? (
                            <div>
                                <span
                                    className="text-xs font-medium block truncate"
                                    style={{ color: 'var(--color-text-primary)' }}
                                >
                                    {task.name}
                                </span>
                                <div className="mt-2">
                                    {/* Progress Bar */}
                                    <div
                                        className="h-1 rounded-full overflow-hidden"
                                        style={{ backgroundColor: 'var(--color-bg-tertiary)' }}
                                    >
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${task.progress}%` }}
                                            className="h-full rounded-full"
                                            style={{ backgroundColor: 'var(--color-thread-active)' }}
                                        />
                                    </div>
                                    <span
                                        className="text-xs mt-1 block"
                                        style={{ color: 'var(--color-text-muted)' }}
                                    >
                                        {task.progress}%
                                    </span>
                                </div>
                            </div>
                        ) : (
                            <span
                                className="text-xs"
                                style={{ color: 'var(--color-text-muted)' }}
                            >
                                Idle
                            </span>
                        )}
                    </motion.div>
                ))}
            </div>

            {/* Info */}
            <div className="mt-3 text-xs" style={{ color: 'var(--color-text-muted)' }}>
                <p>Used for: File I/O, DNS, Crypto, Compression</p>
                <p className="mt-1">Default size: 4 threads (UV_THREADPOOL_SIZE)</p>
            </div>
        </div>
    );
}
