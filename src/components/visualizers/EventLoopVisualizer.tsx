import { motion } from 'framer-motion';
import { useExecutionStore } from '../../stores/executionStore';
import type { EventLoopPhase } from '../../stores/executionStore';

const phases: { id: EventLoopPhase; label: string; color: string }[] = [
    { id: 'timers', label: 'Timers', color: 'var(--color-phase-timers)' },
    { id: 'pending', label: 'Pending', color: 'var(--color-phase-pending)' },
    { id: 'idle', label: 'Idle', color: 'var(--color-phase-idle)' },
    { id: 'poll', label: 'Poll', color: 'var(--color-phase-poll)' },
    { id: 'check', label: 'Check', color: 'var(--color-phase-check)' },
    { id: 'close', label: 'Close', color: 'var(--color-phase-close)' },
];

export function EventLoopVisualizer() {
    const { currentPhase } = useExecutionStore();

    return (
        <div className="h-full">
            <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--color-text-primary)' }}>
                Event Loop Phases
            </h3>

            <div className="flex flex-wrap gap-2">
                {phases.map((phase, index) => (
                    <motion.div
                        key={phase.id}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{
                            opacity: 1,
                            scale: currentPhase === phase.id ? 1.05 : 1,
                        }}
                        transition={{ delay: index * 0.05 }}
                        className="relative flex-1 min-w-[80px] p-3 rounded-lg text-center transition-all"
                        style={{
                            backgroundColor: phase.color + (currentPhase === phase.id ? '30' : '15'),
                            border: currentPhase === phase.id ? `2px solid ${phase.color}` : '2px solid transparent',
                        }}
                    >
                        {currentPhase === phase.id && (
                            <motion.div
                                layoutId="phase-indicator"
                                className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 rounded-full"
                                style={{ backgroundColor: phase.color }}
                            />
                        )}
                        <span
                            className="text-xs font-medium"
                            style={{ color: phase.color }}
                        >
                            {phase.label}
                        </span>
                    </motion.div>
                ))}
            </div>

            {/* Phase Flow Arrows */}
            <div className="mt-4 flex items-center justify-center">
                <svg width="100%" height="30" viewBox="0 0 300 30" className="max-w-[300px]">
                    <defs>
                        <marker
                            id="arrowhead"
                            markerWidth="6"
                            markerHeight="6"
                            refX="5"
                            refY="3"
                            orient="auto"
                        >
                            <polygon
                                points="0 0, 6 3, 0 6"
                                fill="var(--color-text-muted)"
                            />
                        </marker>
                    </defs>
                    <path
                        d="M 10 15 Q 75 5, 150 15 T 290 15"
                        fill="none"
                        stroke="var(--color-text-muted)"
                        strokeWidth="1.5"
                        strokeDasharray="4 2"
                        markerEnd="url(#arrowhead)"
                    />
                    <text x="150" y="28" textAnchor="middle" fill="var(--color-text-muted)" fontSize="10">
                        Loop continues →
                    </text>
                </svg>
            </div>

            {/* Legend */}
            <div className="mt-4 text-xs" style={{ color: 'var(--color-text-muted)' }}>
                <p className="text-center">
                    Current: <strong style={{ color: 'var(--color-text-primary)' }}>{currentPhase}</strong> phase
                </p>
            </div>
        </div>
    );
}
