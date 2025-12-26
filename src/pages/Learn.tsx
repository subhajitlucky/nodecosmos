import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { GlassCard } from '../components/ui';
import { learningPaths, topics, getTopicsForPath } from '../data/topics';

export function Learn() {
    return (
        <div style={{ minHeight: '100vh', padding: '3rem 0', backgroundColor: 'var(--color-bg-primary)' }}>
            <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1rem' }}>
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ textAlign: 'center', marginBottom: '3rem' }}
                >
                    <h1 style={{ fontSize: '2.25rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--color-text-primary)' }}>
                        Learning Paths
                    </h1>
                    <p style={{ fontSize: '1.125rem', maxWidth: '42rem', margin: '0 auto', color: 'var(--color-text-secondary)' }}>
                        Master Node.js runtime through {topics.length} visual topics organized into {learningPaths.length} learning paths
                    </p>
                </motion.div>

                {/* Learning Paths Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: '1.5rem',
                    marginBottom: '4rem'
                }}>
                    {learningPaths.map((path, index) => (
                        <motion.div
                            key={path.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <LearningPathCard path={path} />
                        </motion.div>
                    ))}
                </div>

                {/* All Topics */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem', color: 'var(--color-text-primary)' }}>
                        All Topics ({topics.length})
                    </h2>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                        gap: '1rem'
                    }}>
                        {topics.map((topic, index) => (
                            <motion.div
                                key={topic.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.02 }}
                            >
                                <Link to={`/learn/${topic.id}`} style={{ textDecoration: 'none' }}>
                                    <GlassCard style={{ height: '100%', padding: '1rem', cursor: 'pointer' }}>
                                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                                            <span style={{ fontSize: '1.5rem' }}>{topic.icon}</span>
                                            <div style={{ flex: 1, minWidth: 0 }}>
                                                <h3 style={{
                                                    fontWeight: 500,
                                                    fontSize: '0.875rem',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                    whiteSpace: 'nowrap',
                                                    color: 'var(--color-text-primary)'
                                                }}>
                                                    {topic.title}
                                                </h3>
                                                <p style={{
                                                    fontSize: '0.75rem',
                                                    marginTop: '0.25rem',
                                                    color: 'var(--color-text-muted)',
                                                    display: '-webkit-box',
                                                    WebkitLineClamp: 2,
                                                    WebkitBoxOrient: 'vertical',
                                                    overflow: 'hidden'
                                                }}>
                                                    {topic.shortDescription}
                                                </p>
                                                <span style={{
                                                    display: 'inline-block',
                                                    fontSize: '0.75rem',
                                                    padding: '0.125rem 0.5rem',
                                                    borderRadius: '0.25rem',
                                                    marginTop: '0.5rem',
                                                    textTransform: 'capitalize',
                                                    backgroundColor: getDifficultyColor(topic.difficulty) + '20',
                                                    color: getDifficultyColor(topic.difficulty)
                                                }}>
                                                    {topic.difficulty}
                                                </span>
                                            </div>
                                        </div>
                                    </GlassCard>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

interface LearningPathCardProps {
    path: typeof learningPaths[0];
}

function LearningPathCard({ path }: LearningPathCardProps) {
    const pathTopics = getTopicsForPath(path.id);

    return (
        <GlassCard style={{ height: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <div style={{
                    width: '3.5rem',
                    height: '3.5rem',
                    borderRadius: 'var(--radius)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                    flexShrink: 0,
                    backgroundColor: path.color + '20'
                }}>
                    {path.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.25rem', color: 'var(--color-text-primary)' }}>
                        {path.title}
                    </h3>
                    <p style={{ fontSize: '0.875rem', marginBottom: '0.75rem', color: 'var(--color-text-secondary)' }}>
                        {path.description}
                    </p>

                    {/* Topics Preview */}
                    <div style={{ marginBottom: '1rem' }}>
                        {pathTopics.slice(0, 3).map((topic) => (
                            <Link
                                key={topic.id}
                                to={`/learn/${topic.id}`}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    fontSize: '0.875rem',
                                    marginBottom: '0.25rem',
                                    textDecoration: 'none',
                                    color: 'var(--color-text-muted)'
                                }}
                            >
                                <CheckCircle size={14} style={{ color: path.color }} />
                                <span>{topic.title}</span>
                            </Link>
                        ))}
                        {pathTopics.length > 3 && (
                            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                                +{pathTopics.length - 3} more topics
                            </span>
                        )}
                    </div>

                    <Link
                        to={`/learn/${pathTopics[0]?.id || ''}`}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.25rem',
                            fontSize: '0.875rem',
                            fontWeight: 500,
                            textDecoration: 'none',
                            color: path.color
                        }}
                    >
                        Start Path
                        <ArrowRight size={16} />
                    </Link>
                </div>
            </div>
        </GlassCard>
    );
}

function getDifficultyColor(difficulty: string): string {
    switch (difficulty) {
        case 'beginner':
            return '#10b981';
        case 'intermediate':
            return '#f59e0b';
        case 'advanced':
            return '#ef4444';
        default:
            return '#6b7280';
    }
}
