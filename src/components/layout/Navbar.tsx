import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useThemeStore } from '../../stores/themeStore';

const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/learn', label: 'Learn' },
    { path: '/playground', label: 'Playground' },
    { path: '/about', label: 'About' },
];

export function Navbar() {
    const { theme, toggleTheme } = useThemeStore();
    const location = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <nav style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 50,
            background: 'var(--glass-bg)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            borderBottom: '1px solid var(--glass-border)',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
            <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '4rem' }}>
                    {/* Logo */}
                    <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
                        <motion.div
                            style={{
                                width: '2rem',
                                height: '2rem',
                                borderRadius: '0.5rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: 'var(--color-node-green)'
                            }}
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <span style={{ color: 'white', fontWeight: 700, fontSize: '1.125rem' }}>N</span>
                        </motion.div>
                        <span style={{ fontWeight: 700, fontSize: '1.125rem', color: 'var(--color-text-primary)' }}>
                            NodeCosmos
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                style={{
                                    position: 'relative',
                                    padding: '0.5rem 1rem',
                                    borderRadius: '0.5rem',
                                    fontSize: '0.875rem',
                                    fontWeight: 500,
                                    textDecoration: 'none',
                                    transition: 'color 0.2s',
                                    color: location.pathname === link.path
                                        ? 'var(--color-node-green)'
                                        : 'var(--color-text-secondary)',
                                }}
                            >
                                {link.label}
                                {location.pathname === link.path && (
                                    <motion.div
                                        layoutId="navbar-indicator"
                                        style={{
                                            position: 'absolute',
                                            bottom: 0,
                                            left: '0.5rem',
                                            right: '0.5rem',
                                            height: '2px',
                                            borderRadius: '9999px',
                                            backgroundColor: 'var(--color-node-green)'
                                        }}
                                    />
                                )}
                            </Link>
                        ))}
                    </div>

                    {/* Right Actions */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        {/* Theme Toggle */}
                        <motion.button
                            onClick={toggleTheme}
                            style={{
                                padding: '0.5rem',
                                borderRadius: 'var(--radius)',
                                border: '1px solid var(--color-border)',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: 'transparent',
                                color: 'var(--color-text-primary)',
                                transition: 'background-color 0.2s'
                            }}
                            whileHover={{ backgroundColor: 'var(--color-bg-tertiary)' }}
                            whileTap={{ scale: 0.95 }}
                            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                        >
                            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                        </motion.button>

                        {/* Mobile Menu Toggle */}
                        <button
                            style={{
                                display: 'none',
                                padding: '0.5rem',
                                borderRadius: '0.5rem',
                                border: 'none',
                                cursor: 'pointer',
                                backgroundColor: 'transparent',
                                color: 'var(--color-text-primary)'
                            }}
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    style={{
                        display: 'none',
                        borderTop: '1px solid var(--color-border)',
                        backgroundColor: 'var(--color-bg-secondary)'
                    }}
                >
                    <div style={{ padding: '0.5rem 1rem' }}>
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                onClick={() => setMobileMenuOpen(false)}
                                style={{
                                    display: 'block',
                                    padding: '0.5rem 1rem',
                                    borderRadius: '0.5rem',
                                    fontSize: '0.875rem',
                                    fontWeight: 500,
                                    textDecoration: 'none',
                                    color: location.pathname === link.path
                                        ? 'var(--color-node-green)'
                                        : 'var(--color-text-secondary)',
                                    backgroundColor: location.pathname === link.path
                                        ? 'var(--color-bg-tertiary)'
                                        : 'transparent'
                                }}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </motion.div>
            )}
        </nav>
    );
}
