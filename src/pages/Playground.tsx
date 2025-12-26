import { useState } from 'react';
import { motion } from 'framer-motion';
import Editor from '@monaco-editor/react';
import { Play, Pause, SkipForward, RotateCcw, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GlassCard } from '../components/ui';
import { useExecutionStore } from '../stores/executionStore';
import { useThemeStore } from '../stores/themeStore';
import { EventLoopVisualizer } from '../components/visualizers/EventLoopVisualizer';
import { TaskQueueVisualizer } from '../components/visualizers/TaskQueueVisualizer';
import { CallStackVisualizer } from '../components/visualizers/CallStackVisualizer';
import { ThreadPoolVisualizer } from '../components/visualizers/ThreadPoolVisualizer';

export function Playground() {
    const { theme } = useThemeStore();
    const {
        code,
        setCode,
        isPlaying,
        play,
        pause,
        step,
        reset,
        speed,
        setSpeed
    } = useExecutionStore();

    const [showSettings, setShowSettings] = useState(false);

    return (
        <div style={{ minHeight: '100vh', padding: '1.5rem 0', backgroundColor: 'var(--color-bg-primary)' }}>
            <div style={{ maxWidth: '90rem', margin: '0 auto', padding: '0 2rem' }}>
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}
                >
                    <div>
                        <h1 style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                            Runtime Playground
                        </h1>
                        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                            Visualize how Node.js executes your code
                        </p>
                    </div>

                    {/* Controls - Premium shadcn buttons */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={reset}
                            className="gap-2"
                        >
                            <RotateCcw size={16} />
                            Reset
                        </Button>
                        <Button
                            variant={isPlaying ? 'secondary' : 'default'}
                            size="sm"
                            onClick={isPlaying ? pause : play}
                            className="gap-2"
                        >
                            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                            {isPlaying ? 'Pause' : 'Play'}
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={step}
                            className="gap-2"
                        >
                            <SkipForward size={16} />
                            Step
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon-sm"
                            onClick={() => setShowSettings(!showSettings)}
                        >
                            <Settings size={18} />
                        </Button>
                    </div>
                </motion.div>

                {/* Settings Panel */}
                {showSettings && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        style={{ marginBottom: '1.5rem' }}
                    >
                        <GlassCard style={{ padding: '1rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <label style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                                        Speed:
                                    </label>
                                    <select
                                        value={speed}
                                        onChange={(e) => setSpeed(Number(e.target.value))}
                                        style={{
                                            padding: '0.375rem 0.75rem',
                                            borderRadius: '0.375rem',
                                            fontSize: '0.875rem',
                                            backgroundColor: 'var(--color-bg-tertiary)',
                                            color: 'var(--color-text-primary)',
                                            border: '1px solid var(--color-border)',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        <option value={0.5}>0.5x</option>
                                        <option value={1}>1x</option>
                                        <option value={2}>2x</option>
                                    </select>
                                </div>
                            </div>
                        </GlassCard>
                    </motion.div>
                )}

                {/* Main Layout - Better spacing */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(350px, 1fr) 2fr',
                    gap: '1.5rem',
                    minHeight: '550px'
                }}>
                    {/* Code Editor */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <GlassCard style={{ height: '550px', overflow: 'hidden', padding: '1rem' }} hover={false}>
                            <h3 style={{
                                fontSize: '0.875rem',
                                fontWeight: 600,
                                marginBottom: '0.75rem',
                                color: 'var(--color-text-primary)',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            }}>
                                <span style={{
                                    width: '0.5rem',
                                    height: '0.5rem',
                                    borderRadius: '50%',
                                    backgroundColor: 'var(--color-node-green)'
                                }} />
                                JavaScript Code
                            </h3>
                            <div style={{ height: 'calc(100% - 2.5rem)', borderRadius: '0.5rem', overflow: 'hidden' }}>
                                <Editor
                                    height="100%"
                                    defaultLanguage="javascript"
                                    value={code}
                                    onChange={(value) => setCode(value || '')}
                                    theme={theme === 'dark' ? 'vs-dark' : 'light'}
                                    options={{
                                        minimap: { enabled: false },
                                        fontSize: 13,
                                        lineNumbers: 'on',
                                        scrollBeyondLastLine: false,
                                        automaticLayout: true,
                                        tabSize: 2,
                                        padding: { top: 12 },
                                    }}
                                />
                            </div>
                        </GlassCard>
                    </motion.div>

                    {/* Visualizers - Better grid */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(2, 1fr)',
                            gap: '1.25rem'
                        }}
                    >
                        {/* Call Stack */}
                        <GlassCard style={{ minHeight: '260px', padding: '1rem' }} hover={false}>
                            <CallStackVisualizer />
                        </GlassCard>

                        {/* Event Loop */}
                        <GlassCard style={{ minHeight: '260px', padding: '1rem' }} hover={false}>
                            <EventLoopVisualizer />
                        </GlassCard>

                        {/* Task Queues */}
                        <GlassCard style={{ minHeight: '260px', padding: '1rem' }} hover={false}>
                            <TaskQueueVisualizer />
                        </GlassCard>

                        {/* Thread Pool */}
                        <GlassCard style={{ minHeight: '260px', padding: '1rem' }} hover={false}>
                            <ThreadPoolVisualizer />
                        </GlassCard>
                    </motion.div>
                </div>

                {/* Info Footer */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    style={{
                        marginTop: '1.5rem',
                        textAlign: 'center',
                        fontSize: '0.875rem',
                        color: 'var(--color-text-muted)',
                        padding: '1rem',
                        borderRadius: '0.5rem',
                        backgroundColor: 'var(--color-bg-secondary)'
                    }}
                >
                    <p>
                        💡 This is a frontend-only simulation for educational purposes.
                        Actual Node.js behavior may differ in edge cases.
                    </p>
                </motion.div>
            </div>
        </div>
    );
}
