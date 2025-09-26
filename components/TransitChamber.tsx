import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { WORLDS } from '../constants';
import { determineAlignment } from '../services/geminiService';
import type { World } from '../types';
import Spinner from './Spinner';

const TransitChamber: React.FC = () => {
    const [response, setResponse] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<World | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!response.trim()) {
            setError('An answer is required to determine alignment.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setResult(null);

        try {
            const { worldId } = await determineAlignment(response, dilemma);
            const foundWorld = WORLDS.find(w => w.id === worldId);
            if (foundWorld) {
                setResult(foundWorld);
                document.documentElement.style.setProperty('--realm-accent-color', foundWorld.palette[2]);
            } else {
                throw new Error('Alignment resulted in an unknown realm.');
            }
        } catch (e) {
            setError(e instanceof Error ? e.message : 'An unknown error occurred during alignment.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleReset = () => {
        setResult(null);
        setResponse('');
        setError(null);
        document.documentElement.style.setProperty('--realm-accent-color', 'var(--color-accent)');
    }

    const dilemma = "A perfect, unbreakable law guarantees peace for all, but eliminates all individual freedom. A world of absolute freedom allows for the greatest triumphs and the most terrible evils, with no safety net. If you had to choose one foundation for a new reality, which would you anchor it to, and why?";

    return (
        <div className="transit-chamber">
            {isLoading && (
                <div className="transit-loading-overlay">
                    <Spinner />
                </div>
            )}
            <div className="transit-content">
                {!result ? (
                    <>
                        <h1 className="transit-title">The Transit Chamber</h1>
                        <p className="transit-subtitle">Alignment must be proven before passage is granted.</p>

                        <div className="dilemma-box">
                            <p className="dilemma-question">"{dilemma}"</p>
                        </div>

                        <form className="response-form" onSubmit={handleSubmit}>
                            <textarea
                                className="response-textarea"
                                value={response}
                                onChange={(e) => setResponse(e.target.value)}
                                placeholder="Explain your choice..."
                                aria-label="Your response to the dilemma"
                                disabled={isLoading}
                            />
                            {error && <p style={{ color: 'var(--color-destructive)', marginTop: '0.5rem' }}>{error}</p>}
                            <button type="submit" className="btn submit-alignment-btn" disabled={isLoading || !response.trim()}>
                                {isLoading ? 'Analyzing...' : 'Submit for Alignment'}
                            </button>
                        </form>
                    </>
                ) : (
                    <div className="transit-result-display">
                        <div className="transit-result-sigil" style={{ animationDelay: '0.2s' }} dangerouslySetInnerHTML={{ __html: result.icon_svg }} />
                        <p className="transit-result-text" style={{ animationDelay: '0.4s' }}>Your resonance aligns with...</p>
                        <h2 className="transit-result-realm" style={{ animationDelay: '0.5s' }}>{result.name}</h2>
                        <p className="transit-subtitle" style={{marginTop: '1rem', maxWidth: '500px', margin: '1rem auto', animationDelay: '0.7s'}}>{result.lore_summary}</p>
                        <div style={{ marginTop: '2.5rem', display: 'flex', gap: '1rem', justifyContent: 'center', animationDelay: '0.9s' }}>
                            <button onClick={handleReset} className="btn" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', color: 'var(--color-text-primary)'}}>Try Again</button>
                            <Link to={`/realm/${result.id}`} className="btn" style={{ background: 'var(--realm-accent-color)', color: 'var(--color-surface)'}}>
                                Enter {result.name}
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TransitChamber;