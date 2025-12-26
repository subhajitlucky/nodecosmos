import { Link } from 'react-router-dom';
import { Github, Heart } from 'lucide-react';

export function Footer() {
    return (
        <footer style={{
            borderTop: '1px solid var(--color-border)',
            padding: '2rem 0',
            backgroundColor: 'var(--color-bg-secondary)'
        }}>
            <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1rem' }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '2rem'
                }}>
                    {/* Brand */}
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                            <div style={{
                                width: '1.5rem',
                                height: '1.5rem',
                                borderRadius: 'var(--radius)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: 'var(--color-node-green)'
                            }}>
                                <span style={{ color: 'white', fontWeight: 700, fontSize: '0.875rem' }}>N</span>
                            </div>
                            <span style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>
                                NodeCosmos
                            </span>
                        </div>
                        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                            Visual-first learning for Node.js runtime internals.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 style={{ fontWeight: 600, marginBottom: '0.75rem', color: 'var(--color-text-primary)' }}>
                            Explore
                        </h4>
                        <ul style={{ listStyle: 'none', padding: 0, fontSize: '0.875rem' }}>
                            <li style={{ marginBottom: '0.5rem' }}>
                                <Link
                                    to="/learn"
                                    style={{ textDecoration: 'none', color: 'var(--color-text-secondary)' }}
                                >
                                    Learning Paths
                                </Link>
                            </li>
                            <li style={{ marginBottom: '0.5rem' }}>
                                <Link
                                    to="/playground"
                                    style={{ textDecoration: 'none', color: 'var(--color-text-secondary)' }}
                                >
                                    Interactive Playground
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/about"
                                    style={{ textDecoration: 'none', color: 'var(--color-text-secondary)' }}
                                >
                                    About
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Disclaimer */}
                    <div>
                        <h4 style={{ fontWeight: 600, marginBottom: '0.75rem', color: 'var(--color-text-primary)' }}>
                            Important Notes
                        </h4>
                        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                            This is a frontend-only educational simulation.
                            Actual Node.js runtime behavior may differ in edge cases.
                        </p>
                    </div>
                </div>

                <div style={{
                    marginTop: '2rem',
                    paddingTop: '1.5rem',
                    borderTop: '1px solid var(--color-border)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem'
                }}>
                    <p style={{ fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--color-text-muted)' }}>
                        Made with <Heart size={14} style={{ color: '#ef4444' }} /> for the Node.js community
                    </p>
                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            fontSize: '0.875rem',
                            textDecoration: 'none',
                            color: 'var(--color-text-secondary)'
                        }}
                    >
                        <Github size={16} />
                        Open Source
                    </a>
                </div>
            </div>
        </footer>
    );
}
