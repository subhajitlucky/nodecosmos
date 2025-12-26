import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, BookOpen, Cpu, Zap, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GlassCard } from '../components/ui';

export function Home() {
    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-bg-primary)' }}>
            {/* Hero Section */}
            <section style={{ position: 'relative', paddingTop: '5rem', paddingBottom: '5rem', overflow: 'hidden' }}>
                {/* Subtle Background Gradient */}
                <div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'radial-gradient(ellipse at top, rgba(104, 160, 99, 0.1) 0%, transparent 50%)',
                        pointerEvents: 'none'
                    }}
                />

                <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 2rem', position: 'relative' }}>
                    <div style={{ textAlign: 'center' }}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <span
                                style={{
                                    display: 'inline-block',
                                    padding: '0.375rem 1rem',
                                    borderRadius: '9999px',
                                    fontSize: '0.875rem',
                                    fontWeight: 500,
                                    marginBottom: '1.5rem',
                                    backgroundColor: 'var(--color-bg-tertiary)',
                                    color: 'var(--color-node-green)'
                                }}
                            >
                                🚀 Visual-First Learning
                            </span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            style={{
                                fontSize: 'clamp(2rem, 5vw, 3.75rem)',
                                fontWeight: 700,
                                marginBottom: '1.5rem',
                                color: 'var(--color-text-primary)',
                                lineHeight: 1.1
                            }}
                        >
                            Node.js is a{' '}
                            <span className="gradient-text">Runtime</span>,<br />
                            Not a Language
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            style={{
                                fontSize: '1.125rem',
                                maxWidth: '42rem',
                                margin: '0 auto 2rem',
                                color: 'var(--color-text-secondary)'
                            }}
                        >
                            Master the Event Loop, libuv, async I/O, and threading through
                            interactive visualizations and accurate simulations.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}
                        >
                            <Link to="/playground">
                                <Button size="lg" className="gap-2">
                                    <Play size={20} />
                                    Open Playground
                                </Button>
                            </Link>
                            <Link to="/learn">
                                <Button variant="outline" size="lg" className="gap-2">
                                    <BookOpen size={20} />
                                    Start Learning
                                    <ArrowRight size={18} />
                                </Button>
                            </Link>
                        </motion.div>
                    </div>

                    {/* Runtime Architecture Diagram */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        style={{ marginTop: '4rem' }}
                    >
                        <RuntimeDiagram />
                    </motion.div>
                </div>
            </section>

            {/* Features Section */}
            <section style={{ padding: '5rem 0', backgroundColor: 'var(--color-bg-secondary)' }}>
                <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 2rem' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{ textAlign: 'center', marginBottom: '3rem' }}
                    >
                        <h2 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--color-text-primary)' }}>
                            What You'll Learn
                        </h2>
                        <p style={{ color: 'var(--color-text-secondary)' }}>
                            Deep understanding of how Node.js actually works under the hood
                        </p>
                    </motion.div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                        gap: '1.5rem'
                    }}>
                        {features.map((feature, index) => (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <GlassCard style={{ height: '100%' }}>
                                    <div
                                        style={{
                                            width: '3rem',
                                            height: '3rem',
                                            borderRadius: '0.5rem',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            marginBottom: '1rem',
                                            backgroundColor: feature.color + '20',
                                            color: feature.color
                                        }}
                                    >
                                        {feature.icon}
                                    </div>
                                    <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--color-text-primary)' }}>
                                        {feature.title}
                                    </h3>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                                        {feature.description}
                                    </p>
                                </GlassCard>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section style={{ padding: '5rem 0' }}>
                <div style={{ maxWidth: '56rem', margin: '0 auto', padding: '0 2rem', textAlign: 'center' }}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <GlassCard style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
                            <RefreshCw
                                size={48}
                                className="animate-pulse-glow"
                                style={{ margin: '0 auto 1.5rem', color: 'var(--color-node-green)' }}
                            />
                            <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 1.875rem)', fontWeight: 700, marginBottom: '1rem', color: 'var(--color-text-primary)' }}>
                                Ready to Master the Event Loop?
                            </h2>
                            <p style={{ marginBottom: '2rem', maxWidth: '32rem', margin: '0 auto 2rem', color: 'var(--color-text-secondary)' }}>
                                Explore all 32+ topics with interactive visualizations,
                                or jump straight into the playground simulator.
                            </p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
                                <Link to="/learn">
                                    <Button size="lg" style={{ backgroundColor: 'var(--color-node-green)' }}>
                                        View Learning Paths
                                    </Button>
                                </Link>
                                <Link to="/playground">
                                    <Button variant="secondary" size="lg">
                                        Try the Simulator
                                    </Button>
                                </Link>
                            </div>
                        </GlassCard>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}

function RuntimeDiagram() {
    const layers = [
        { name: 'Your JavaScript Code', color: '#f59e0b', icon: '📝' },
        { name: 'V8 Engine', color: '#3b82f6', icon: '⚡' },
        { name: 'Node.js C++ Bindings', color: '#8b5cf6', icon: '🔗' },
        { name: 'libuv (Event Loop + Thread Pool)', color: '#10b981', icon: '🔄' },
        { name: 'Operating System', color: '#6b7280', icon: '🖥️' },
    ];

    return (
        <div className="glass-card" style={{ maxWidth: '40rem', margin: '0 auto' }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1.5rem', textAlign: 'center', color: 'var(--color-text-primary)' }}>
                Node.js Runtime Architecture
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {layers.map((layer, index) => (
                    <motion.div
                        key={layer.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.15 + 0.5 }}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            padding: '1rem',
                            borderRadius: '0.5rem',
                            backgroundColor: layer.color + '15',
                            borderLeft: `4px solid ${layer.color}`
                        }}
                    >
                        <span style={{ fontSize: '1.5rem' }}>{layer.icon}</span>
                        <span style={{ fontWeight: 500, color: 'var(--color-text-primary)', flex: 1 }}>
                            {layer.name}
                        </span>
                        {index < layers.length - 1 && (
                            <motion.span
                                style={{ fontSize: '1.25rem', color: 'var(--color-text-muted)' }}
                                animate={{ y: [0, 5, 0] }}
                                transition={{ duration: 1, repeat: Infinity, delay: index * 0.2 }}
                            >
                                ↓
                            </motion.span>
                        )}
                    </motion.div>
                ))}
            </div>
            <p style={{ fontSize: '0.875rem', textAlign: 'center', marginTop: '1.5rem', color: 'var(--color-text-muted)' }}>
                Data flows from your code → V8 → Bindings → libuv → OS and back
            </p>
        </div>
    );
}

const features = [
    {
        title: 'Event Loop',
        description: 'Visualize all 6 phases and understand callback execution order',
        icon: <RefreshCw size={24} />,
        color: '#10b981',
    },
    {
        title: 'Task Queues',
        description: 'See microtasks vs macrotasks and their priority',
        icon: <Zap size={24} />,
        color: '#ec4899',
    },
    {
        title: 'Thread Pool',
        description: 'Watch worker threads handle file I/O and crypto',
        icon: <Cpu size={24} />,
        color: '#f97316',
    },
    {
        title: 'Interactive Playground',
        description: 'Step through code and see the runtime in action',
        icon: <Play size={24} />,
        color: '#3b82f6',
    },
];
