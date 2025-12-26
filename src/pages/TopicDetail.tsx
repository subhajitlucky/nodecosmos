import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, AlertTriangle, Lightbulb, Code } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GlassCard, CodeBlock } from '../components/ui';
import { getTopicById, topics } from '../data/topics';

export function TopicDetail() {
    const { topicId } = useParams<{ topicId: string }>();
    const topic = getTopicById(topicId || '');

    if (!topic) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--color-bg-primary)' }}>
                <GlassCard style={{ textAlign: 'center' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--color-text-primary)' }}>
                        Topic Not Found
                    </h2>
                    <p style={{ marginBottom: '1rem', color: 'var(--color-text-secondary)' }}>
                        The topic you're looking for doesn't exist.
                    </p>
                    <Link to="/learn">
                        <Button>Back to Learning Paths</Button>
                    </Link>
                </GlassCard>
            </div>
        );
    }

    // Find prev/next topics
    const currentIndex = topics.findIndex((t) => t.id === topic.id);
    const prevTopic = currentIndex > 0 ? topics[currentIndex - 1] : null;
    const nextTopic = currentIndex < topics.length - 1 ? topics[currentIndex + 1] : null;

    return (
        <div style={{ minHeight: '100vh', padding: '3rem 0', backgroundColor: 'var(--color-bg-primary)' }}>
            <div style={{ maxWidth: '56rem', margin: '0 auto', padding: '0 2rem' }}>
                {/* Breadcrumb */}
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ marginBottom: '2rem' }}
                >
                    <Link
                        to="/learn"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            fontSize: '0.875rem',
                            textDecoration: 'none',
                            color: 'var(--color-text-muted)'
                        }}
                    >
                        <ArrowLeft size={16} />
                        Back to Learning Paths
                    </Link>
                </motion.div>

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ marginBottom: '2rem' }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                        <span style={{ fontSize: '2.5rem' }}>{topic.icon}</span>
                        <div>
                            <span style={{
                                display: 'inline-block',
                                fontSize: '0.75rem',
                                padding: '0.125rem 0.5rem',
                                borderRadius: '0.25rem',
                                marginBottom: '0.5rem',
                                textTransform: 'capitalize',
                                backgroundColor: getDifficultyColor(topic.difficulty) + '20',
                                color: getDifficultyColor(topic.difficulty)
                            }}>
                                {topic.difficulty}
                            </span>
                            <h1 style={{ fontSize: '1.875rem', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                                {topic.title}
                            </h1>
                        </div>
                    </div>
                    <p style={{ fontSize: '1.125rem', color: 'var(--color-text-secondary)' }}>
                        {topic.shortDescription}
                    </p>
                </motion.div>

                {/* Mental Model */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <GlassCard style={{ marginBottom: '1.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                            <Lightbulb
                                size={24}
                                style={{ flexShrink: 0, marginTop: '0.25rem', color: '#f59e0b' }}
                            />
                            <div>
                                <h2 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--color-text-primary)' }}>
                                    Mental Model
                                </h2>
                                <p style={{ color: 'var(--color-text-secondary)' }}>
                                    {topic.mentalModel}
                                </p>
                            </div>
                        </div>
                    </GlassCard>
                </motion.div>

                {/* Code Example */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <GlassCard style={{ marginBottom: '1.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                            <Code size={20} style={{ color: 'var(--color-node-green)' }} />
                            <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                                Code Example
                            </h2>
                        </div>
                        <CodeBlock code={topic.codeExample} />
                    </GlassCard>
                </motion.div>

                {/* Misconceptions */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <GlassCard style={{ marginBottom: '2rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                            <AlertTriangle size={20} style={{ color: '#ef4444' }} />
                            <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                                Common Misconceptions
                            </h2>
                        </div>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            {topic.misconceptions.map((misconception, index) => (
                                <li
                                    key={index}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'flex-start',
                                        gap: '0.5rem',
                                        fontSize: '0.875rem',
                                        marginBottom: '0.5rem',
                                        color: 'var(--color-text-secondary)'
                                    }}
                                >
                                    <span style={{ color: '#ef4444' }}>✕</span>
                                    {misconception}
                                </li>
                            ))}
                        </ul>
                    </GlassCard>
                </motion.div>

                {/* Related Topics */}
                {topic.relatedTopics.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        style={{ marginBottom: '2rem' }}
                    >
                        <h2 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--color-text-primary)' }}>
                            Related Topics
                        </h2>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                            {topic.relatedTopics.map((relatedId) => {
                                const related = getTopicById(relatedId);
                                if (!related) return null;
                                return (
                                    <Link key={relatedId} to={`/learn/${relatedId}`}>
                                        <Button variant="outline" size="sm">
                                            {related.icon} {related.title}
                                        </Button>
                                    </Link>
                                );
                            })}
                        </div>
                    </motion.div>
                )}

                {/* Navigation */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        paddingTop: '2rem',
                        borderTop: '1px solid var(--color-border)'
                    }}
                >
                    {prevTopic ? (
                        <Link to={`/learn/${prevTopic.id}`}>
                            <Button variant="ghost" className="gap-2">
                                <ArrowLeft size={18} />
                                <span>{prevTopic.title}</span>
                            </Button>
                        </Link>
                    ) : (
                        <div />
                    )}
                    {nextTopic ? (
                        <Link to={`/learn/${nextTopic.id}`}>
                            <Button variant="ghost" className="gap-2">
                                <span>{nextTopic.title}</span>
                                <ArrowRight size={18} />
                            </Button>
                        </Link>
                    ) : (
                        <Link to="/learn">
                            <Button>Back to All Topics</Button>
                        </Link>
                    )}
                </motion.div>
            </div>
        </div>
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
