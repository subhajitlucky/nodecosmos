interface CodeBlockProps {
    code: string;
    language?: string;
    showLineNumbers?: boolean;
}

export function CodeBlock({ code, showLineNumbers = true }: CodeBlockProps) {
    const lines = code.split('\n');

    return (
        <div className="code-block overflow-x-auto">
            <pre className="text-sm">
                {lines.map((line, index) => (
                    <div key={index} className="flex">
                        {showLineNumbers && (
                            <span
                                className="select-none pr-4 text-right w-8"
                                style={{ color: 'var(--color-text-muted)' }}
                            >
                                {index + 1}
                            </span>
                        )}
                        <code style={{ color: 'var(--color-text-primary)' }}>{line || ' '}</code>
                    </div>
                ))}
            </pre>
        </div>
    );
}
