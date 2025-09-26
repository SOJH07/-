import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { WORLDS, DILEMMAS } from '../constants';
import { determineAlignment } from '../services/geminiService';
import type { World } from '../types';
import Spinner from './Spinner';

type Stage = 'dilemma' | 'action' | 'analyzing' | 'result';

const SigilChargingExercise: React.FC<{
    count: number;
    onComplete: () => void;
    prompt: string;
}> = ({ count, onComplete, prompt }) => {
    const [breaths, setBreaths] = useState(0);
    const [isBreathing, setIsBreathing] = useState(false);

    const handleMouseDown = () => setIsBreathing(true);
    const handleMouseUp = () => {
        setIsBreathing(false);
        const newBreaths = breaths + 1;
        setBreaths(newBreaths);
        if (newBreaths >= count) {
            setTimeout(onComplete, 1200); // Add a delay for the final animation
        }
    };

    return (
        <div className="action-container sigil-charging-container">
            <h2 className="action-title" lang="ar">تثبيت الفتح</h2>
            <p className="action-prompt">{prompt}</p>

            <div 
                className={`sigil-ui ${isBreathing ? 'breathing' : ''} breath-${breaths}`}
                onMouseDown={handleMouseDown}
                onMouseUp={handleMouseUp}
                onTouchStart={handleMouseDown}
                onTouchEnd={handleMouseUp}
                role="button"
                tabIndex={0}
                aria-label="تمرين شحن الختم. اضغط مع الاستمرار للتركيز، ثم حرر لإطلاق الطاقة."
            >
                <svg className="sigil-svg" viewBox="0 0 200 200">
                    <defs>
                        <filter id="sigil-glow" x="-50%" y="-50%" width="200%" height="200%">
                            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                            <feMerge>
                                <feMergeNode in="coloredBlur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                    </defs>
                    <g className="sigil-paths">
                        {/* Breath 1: The Core */}
                        <path className="sigil-path path-1" d="M100 70 A 30 30 0 1 1 100 130 A 30 30 0 1 1 100 70" />
                        {/* Breath 2: The Spears */}
                        <path className="sigil-path path-2" d="M 100,70 L 100,20 M 100,130 L 100,180 M 70,100 L 20,100 M 130,100 L 180,100" />
                        {/* Breath 3: The Embrace */}
                        <path className="sigil-path path-3" d="M 50,50 A 70.7 70.7 0 0 1 150,50 M 50,150 A 70.7 70.7 0 0 0 150,150" />
                    </g>
                </svg>
                <div className="sigil-focus-point">
                    <span className="sigil-instruction">{breaths >= count ? 'اكتمل' : (isBreathing ? 'أطلق' : 'ركز')}</span>
                </div>
            </div>

            <div className="particle-container">
                {[...Array(20)].map((_, i) => <div className="particle" key={i} style={{'--i': i} as React.CSSProperties} />)}
            </div>
            
            <style>{`
                .action-container { animation: fadeInRise 0.8s ease-out; text-align: center; }
                .action-title { font-family: var(--font-arabic); font-size: 2rem; color: var(--color-text-primary); }
                .action-prompt { color: var(--color-text-secondary); margin-top: 0.5rem; margin-bottom: 2rem; max-width: 40ch; margin-left: auto; margin-right: auto; font-family: var(--font-arabic); }
                
                .sigil-ui {
                    position: relative;
                    width: 300px;
                    height: 300px;
                    margin: 0 auto;
                    cursor: pointer;
                    user-select: none;
                }

                .sigil-svg { width: 100%; height: 100%; overflow: visible; }
                .sigil-path {
                    fill: none;
                    stroke: var(--color-border);
                    stroke-width: 2;
                    stroke-linecap: round;
                    stroke-dasharray: 1000;
                    stroke-dashoffset: 1000;
                }

                .sigil-ui.breath-1 .path-1,
                .sigil-ui.breath-2 .path-1,
                .sigil-ui.breath-3 .path-1 {
                    stroke-dashoffset: 0;
                    transition: stroke-dashoffset 1s ease-out, stroke 0.5s ease;
                    stroke: var(--color-text-secondary);
                }
                .sigil-ui.breath-2 .path-2,
                .sigil-ui.breath-3 .path-2 {
                    stroke-dashoffset: 0;
                    transition: stroke-dashoffset 1s ease-out, stroke 0.5s ease;
                    stroke: var(--color-text-secondary);
                }
                .sigil-ui.breath-3 .path-3 {
                    stroke-dashoffset: 0;
                    transition: stroke-dashoffset 1s ease-out, stroke 0.5s ease;
                    stroke: var(--color-text-secondary);
                }

                .sigil-ui.breathing .sigil-path {
                    stroke: var(--color-accent-glow);
                    filter: url(#sigil-glow);
                }

                .sigil-ui.breath-3 {
                    animation: final-pulse 1.2s ease-in-out 0.5s forwards;
                }
                @keyframes final-pulse {
                    0% { transform: scale(1); opacity: 1; }
                    50% { transform: scale(1.1); }
                    100% { transform: scale(1); opacity: 0; }
                }

                .sigil-focus-point {
                    position: absolute;
                    top: 50%; left: 50%;
                    transform: translate(-50%, -50%);
                    width: 80px; height: 80px;
                    border-radius: 50%;
                    background: var(--color-surface);
                    border: 2px solid var(--color-border);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
                }
                .sigil-ui:hover .sigil-focus-point {
                    transform: translate(-50%, -50%) scale(1.1);
                    border-color: var(--color-accent);
                }
                .sigil-ui.breathing .sigil-focus-point {
                    transform: translate(-50%, -50%) scale(0.9);
                    border-color: var(--color-accent-glow);
                    box-shadow: 0 0 20px color-mix(in srgb, var(--color-accent) 20%, transparent);
                }
                .sigil-instruction {
                    font-family: var(--font-mono);
                    font-weight: 600;
                    color: var(--color-text-primary);
                }
                 .sigil-instruction[lang="ar"] {
                    font-family: var(--font-arabic);
                 }

                .particle-container {
                    position: absolute;
                    inset: 0;
                    overflow: hidden;
                    pointer-events: none;
                    z-index: -1;
                }
                .particle {
                    position: absolute;
                    width: 3px; height: 3px;
                    background: var(--color-accent);
                    border-radius: 50%;
                    opacity: 0;
                    top: 50%;
                    left: 50%;
                }
                .sigil-ui.breathing .particle {
                    animation: particle-flow 3s ease-out forwards;
                    animation-delay: calc(var(--i) * 0.05s);
                }

                @keyframes particle-flow {
                    0% {
                        transform: rotate(calc(var(--i) * 18deg)) translateX(0px) scale(0.5);
                        opacity: 0.8;
                    }
                    100% {
                        transform: rotate(calc(var(--i) * 18deg)) translateX(300px) scale(0);
                        opacity: 0;
                    }
                }
            `}</style>
        </div>
    );
};


export const TheThreshold: React.FC = () => {
    const [stage, setStage] = useState<Stage>('dilemma');
    const [responseText, setResponseText] = useState('');
    const [result, setResult] = useState<World | null>(null);
    const [error, setError] = useState<string | null>(null);
    
    const dilemma = useMemo(() => DILEMMAS[Math.floor(Math.random() * DILEMMAS.length)], []);

    const handleResponseSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!responseText.trim()) {
            setError('مطلوب إجابة لتحديد الانتماء.');
            return;
        }
        setError(null);
        setStage('action');
    };

    const handleActionComplete = async () => {
        setStage('analyzing');
        try {
            const { worldId } = await determineAlignment(responseText, dilemma.dilemma);
            const foundWorld = WORLDS.find(w => w.id === worldId);
            if (foundWorld) {
                setResult(foundWorld);
                document.documentElement.style.setProperty('--realm-accent-color', foundWorld.palette[2]);
                setStage('result');
            } else {
                throw new Error('Alignment resulted in an unknown realm.');
            }
        } catch (e) {
            setError(e instanceof Error ? e.message : 'An unknown error occurred during alignment.');
            setStage('dilemma'); // Reset to dilemma stage on error
        }
    };

    const handleReset = () => {
        // This function will now reload the component to get a new dilemma
        window.location.reload();
    }

    const renderStage = () => {
        switch(stage) {
            case 'dilemma':
                return (
                    <>
                        <h1 className="transit-title" lang="ar">العتبة</h1>
                        <p className="transit-subtitle" lang="ar">مطلوب إجابة. يجب اتخاذ إجراء. عندها فقط يُمنح العبور.</p>

                        <div className="dilemma-box">
                            <p className="dilemma-question" lang="ar">"{dilemma.dilemma}"</p>
                        </div>

                        <form className="response-form" onSubmit={handleResponseSubmit}>
                            <textarea
                                className="response-textarea"
                                value={responseText}
                                onChange={(e) => setResponseText(e.target.value)}
                                placeholder="اشرح اختيارك..."
                                aria-label="إجابتك على المعضلة"
                                dir="rtl"
                            />
                            {error && <p style={{ color: 'var(--color-destructive)', marginTop: '0.5rem' }}>{error}</p>}
                            <button type="submit" className="btn submit-alignment-btn" disabled={!responseText.trim()}>
                                <span lang="ar">قدم الإجابة</span>
                            </button>
                        </form>
                    </>
                );
            case 'action':
                return <SigilChargingExercise count={dilemma.action.count} onComplete={handleActionComplete} prompt={dilemma.action.prompt} />;
            case 'analyzing':
                return <Spinner />;
            case 'result':
                if (!result) return null;
                return (
                    <div className="transit-result-display">
                        <div className="transit-result-sigil" style={{ animationDelay: '0.2s' }} dangerouslySetInnerHTML={{ __html: result.icon_svg }} />
                        <p className="transit-result-text" style={{ animationDelay: '0.4s' }} lang="ar">رنينك يتوافق مع...</p>
                        <h2 className="transit-result-realm" style={{ animationDelay: '0.5s' }}>{result.name}</h2>
                        <p className="transit-subtitle" style={{marginTop: '1rem', maxWidth: '500px', margin: '1rem auto', animationDelay: '0.7s'}}>{result.lore_summary}</p>
                        <div style={{ marginTop: '2.5rem', display: 'flex', gap: '1rem', justifyContent: 'center', animation: 'result-reveal 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards', animationDelay: '0.9s', opacity: 0 }}>
                            <button onClick={handleReset} className="btn" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', color: 'var(--color-text-primary)'}}><span lang="ar">واجه معضلة جديدة</span></button>
                            <Link to={`/realm/${result.id}`} className="btn" style={{ background: 'var(--realm-accent-color)', color: 'var(--color-surface)'}}>
                                Enter {result.name}
                            </Link>
                        </div>
                    </div>
                );
        }
    };
    return (
        <div className="transit-chamber">
            <div className="transit-content">
                {renderStage()}
            </div>
            <style>{`
                /* Keyframes */
                @keyframes fadeInRise { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
                @keyframes result-reveal { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

                /* Main container */
                .transit-chamber {
                    width: 100%;
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 2rem;
                    background-color: var(--color-bg-light);
                    animation: fadeIn 1s ease-out;
                }
                .transit-content {
                    width: 100%;
                    max-width: 700px;
                    animation: fadeInRise 0.8s ease-out;
                }
                
                /* Dilemma Stage */
                .transit-title {
                    text-align: center;
                    font-family: var(--font-display);
                    font-size: 3.5rem;
                    color: var(--color-text-primary);
                }
                .transit-title[lang="ar"] { font-family: var(--font-arabic); }
                .transit-subtitle {
                    text-align: center;
                    color: var(--color-text-secondary);
                    font-size: 1.1rem;
                    margin-top: 0.5rem;
                }
                .transit-subtitle[lang="ar"] { font-family: var(--font-arabic); }
                .dilemma-box {
                    margin: 2.5rem 0;
                    padding: 2rem;
                    background-color: var(--color-surface);
                    border: 1px solid var(--color-border);
                    border-radius: 8px;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.05);
                }
                .dilemma-question {
                    font-family: var(--font-arabic);
                    font-size: 1.25rem;
                    line-height: 1.8;
                    color: var(--color-text-primary);
                    text-align: center;
                }
                .response-form {
                    display: flex;
                    flex-direction: column;
                }
                .response-textarea {
                    width: 100%;
                    min-height: 120px;
                    padding: 1rem;
                    font-family: var(--font-arabic);
                    font-size: 1.1rem;
                    line-height: 1.7;
                    color: var(--color-text-primary);
                    background-color: var(--color-surface);
                    border: 1px solid var(--color-border);
                    border-radius: 8px;
                    resize: vertical;
                    margin-bottom: 1rem;
                }
                .response-textarea:focus {
                    outline: none;
                    border-color: var(--color-accent);
                    box-shadow: 0 0 10px color-mix(in srgb, var(--color-accent) 20%, transparent);
                }
                .submit-alignment-btn {
                    font-family: var(--font-arabic);
                    font-size: 1.1rem;
                }
                
                /* Result Stage */
                .transit-result-display {
                    text-align: center;
                    animation: result-reveal 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
                }
                .transit-result-display > * {
                    animation: result-reveal 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
                    opacity: 0;
                }
                .transit-result-sigil {
                    width: 100px;
                    height: 100px;
                    margin: 0 auto 1.5rem;
                    color: var(--realm-accent-color);
                }
                .transit-result-text {
                    font-family: var(--font-arabic);
                    color: var(--color-text-secondary);
                    font-size: 1.1rem;
                }
                .transit-result-realm {
                    font-family: var(--font-display);
                    font-size: 4rem;
                    color: var(--realm-accent-color);
                    margin-top: 0.5rem;
                }
            `}</style>
        </div>
    );
};
