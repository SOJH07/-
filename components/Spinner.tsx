import React from 'react';

interface SpinnerProps {
    title?: string;
    message?: string;
    svgString?: string;
}

const Spinner: React.FC<SpinnerProps> = ({ 
    title = "توليد الأسطورة...", 
    message = "اللولب الأسود يدور. يرجى الانتظار.",
    svgString
}) => {
    if (svgString) {
        return (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', color: 'var(--color-text-secondary)', margin: 'auto' }}>
                <div className="sigil-container" dangerouslySetInnerHTML={{ __html: svgString }} />
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, marginTop: '1rem', color: 'var(--color-text-primary)' }}>{title}</h3>
                <p style={{ marginTop: '0.5rem', fontSize: '1rem' }}>{message}</p>
                <style>{`
                    .sigil-container svg {
                        height: 4rem;
                        width: 4rem;
                        color: var(--realm-accent-color, var(--color-accent));
                        animation: pulse-sigil 2.5s infinite ease-in-out;
                    }
                    @keyframes pulse-sigil {
                        0%, 100% {
                            opacity: 0.7;
                            transform: scale(0.95);
                            filter: drop-shadow(0 0 4px color-mix(in srgb, var(--realm-accent-color) 40%, transparent));
                        }
                        50% {
                            opacity: 1;
                            transform: scale(1.05);
                            filter: drop-shadow(0 0 10px color-mix(in srgb, var(--realm-accent-color) 60%, transparent));
                        }
                    }
                `}</style>
            </div>
        );
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', color: 'var(--color-text-secondary)', margin: 'auto' }}>
             <svg style={{ animation: 'spin 1.5s linear infinite', height: '3rem', width: '3rem', color: 'var(--realm-accent-color, var(--color-accent))' }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle style={{ opacity: 0.25 }} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path style={{ opacity: 0.75 }} fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, marginTop: '1rem', color: 'var(--color-text-primary)' }}>{title}</h3>
            <p style={{ marginTop: '0.5rem', fontSize: '1rem' }}>{message}</p>
             <style>{`
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
};

export default Spinner;