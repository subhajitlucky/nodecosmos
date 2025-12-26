import { motion } from 'framer-motion';
import { GlassCard } from '../components/ui';
import { Heart, Github, AlertCircle, Monitor, BookOpen } from 'lucide-react';

export function About() {
    return (
        <div style={{ minHeight: '100vh', padding: '3rem 0', backgroundColor: 'var(--color-bg-primary)' }}>
            <div style={{ maxWidth: '56rem', margin: '0 auto', padding: '0 1rem' }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ textAlign: 'center', marginBottom: '3rem' }}
                >
                    <h1 style={{ fontSize: '2.25rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--color-text-primary)' }}>
                        About NodeCosmos
                    </h1>
                    <p style={{ fontSize: '1.125rem', color: 'var(--color-text-secondary)' }}>
                        Visual-first learning for Node.js runtime internals
                    </p>
                </motion.div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {/* Mission */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        <GlassCard>
                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                                <div style={{
                                    width: '3rem',
                                    height: '3rem',
                                    borderRadius: '0.5rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexShrink: 0,
                                    backgroundColor: 'rgba(104, 160, 99, 0.2)'
                                }}>
                                    <Heart size={24} style={{ color: 'var(--color-node-green)' }} />
                                </div>
                                <div>
                                    <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--color-text-primary)' }}>
                                        Mission
                                    </h2>
                                    <p style={{ color: 'var(--color-text-secondary)' }}>
                                        NodeCosmos aims to demystify the Node.js runtime through interactive, visual learning.
                                        Instead of reading lengthy documentation, you'll see how the event loop, libuv,
                                        and async operations actually work through animated simulations and step-by-step
                                        visualizations.
                                    </p>
                                </div>
                            </div>
                        </GlassCard>
                    </motion.div>

                    {/* Educational Disclaimer */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <GlassCard>
                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                                <div style={{
                                    width: '3rem',
                                    height: '3rem',
                                    borderRadius: '0.5rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexShrink: 0,
                                    backgroundColor: 'rgba(245, 158, 11, 0.2)'
                                }}>
                                    <BookOpen size={24} style={{ color: '#f59e0b' }} />
                                </div>
                                <div>
                                    <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--color-text-primary)' }}>
                                        Educational Disclaimer
                                    </h2>
                                    <p style={{ color: 'var(--color-text-secondary)' }}>
                                        This is an educational resource designed for learning mental models. While we strive
                                        for accuracy, some details may be simplified for clarity. For production code and
                                        edge cases, always consult the official Node.js documentation and libuv source code.
                                    </p>
                                </div>
                            </div>
                        </GlassCard>
                    </motion.div>

                    {/* Frontend-Only Notice */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        <GlassCard>
                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                                <div style={{
                                    width: '3rem',
                                    height: '3rem',
                                    borderRadius: '0.5rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexShrink: 0,
                                    backgroundColor: 'rgba(239, 68, 68, 0.2)'
                                }}>
                                    <AlertCircle size={24} style={{ color: '#ef4444' }} />
                                </div>
                                <div>
                                    <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--color-text-primary)' }}>
                                        Frontend-Only Simulation
                                    </h2>
                                    <p style={{ marginBottom: '0.75rem', color: 'var(--color-text-secondary)' }}>
                                        The playground simulator runs entirely in your browser. It does NOT execute actual
                                        Node.js code or perform real async operations.
                                    </p>
                                    <ul style={{ listStyle: 'none', padding: 0, fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                                        <li style={{ marginBottom: '0.25rem' }}>• No backend server or actual runtime</li>
                                        <li style={{ marginBottom: '0.25rem' }}>• Simulated execution for educational purposes</li>
                                        <li style={{ marginBottom: '0.25rem' }}>• Timing and order based on Node.js specifications</li>
                                        <li>• Edge cases may not be perfectly accurate</li>
                                    </ul>
                                </div>
                            </div>
                        </GlassCard>
                    </motion.div>

                    {/* Browser Requirement */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <GlassCard>
                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                                <div style={{
                                    width: '3rem',
                                    height: '3rem',
                                    borderRadius: '0.5rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexShrink: 0,
                                    backgroundColor: 'rgba(59, 130, 246, 0.2)'
                                }}>
                                    <Monitor size={24} style={{ color: '#3b82f6' }} />
                                </div>
                                <div>
                                    <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--color-text-primary)' }}>
                                        Browser Requirements
                                    </h2>
                                    <p style={{ color: 'var(--color-text-secondary)' }}>
                                        Best experienced on modern browsers (Chrome, Firefox, Safari, Edge).
                                        We recommend a screen width of 1024px or larger for the best playground experience.
                                        Mobile devices can view all learning content but may have a simplified playground.
                                    </p>
                                </div>
                            </div>
                        </GlassCard>
                    </motion.div>

                    {/* Open Source */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                    >
                        <GlassCard>
                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                                <div style={{
                                    width: '3rem',
                                    height: '3rem',
                                    borderRadius: '0.5rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexShrink: 0,
                                    backgroundColor: 'rgba(139, 92, 246, 0.2)'
                                }}>
                                    <Github size={24} style={{ color: '#8b5cf6' }} />
                                </div>
                                <div>
                                    <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--color-text-primary)' }}>
                                        Open Source
                                    </h2>
                                    <p style={{ color: 'var(--color-text-secondary)' }}>
                                        NodeCosmos is open source and contributions are welcome! If you find errors,
                                        have suggestions, or want to add new topics, feel free to open an issue or
                                        submit a pull request.
                                    </p>
                                </div>
                            </div>
                        </GlassCard>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
