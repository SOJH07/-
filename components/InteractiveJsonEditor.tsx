import React, { useState, useEffect, useRef } from 'react';

const syntaxHighlightJson = (jsonString: string) => {
    if (!jsonString) return '';
    jsonString = jsonString.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return jsonString.replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g, (match) => {
        let cls = 'token-number';
        if (/^"/.test(match)) {
            cls = /:$/.test(match) ? 'token-key' : 'token-string';
        } else if (/true|false/.test(match)) {
            cls = 'token-boolean';
        } else if (/null/.test(match)) {
            cls = 'token-null';
        }
        return `<span class="${cls}">${match}</span>`;
    });
};

interface InteractiveJsonEditorProps {
    jsonString: string;
    onJsonChange: (newJsonString: string) => void;
}

const InteractiveJsonEditor: React.FC<InteractiveJsonEditorProps> = ({ jsonString, onJsonChange }) => {
    const [code, setCode] = useState(jsonString);
    const [validation, setValidation] = useState<{ status: 'valid' | 'invalid'; message: string | null }>({ status: 'valid', message: null });
    const editorRef = useRef<HTMLTextAreaElement>(null);
    const highlightRef = useRef<HTMLDivElement>(null);
    const lineNumbersRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setCode(jsonString);
    }, [jsonString]);

    useEffect(() => {
        try {
            JSON.parse(code);
            setValidation({ status: 'valid', message: 'JSON is valid' });
        } catch (e) {
            if (e instanceof Error) {
                setValidation({ status: 'invalid', message: e.message });
            } else {
                setValidation({ status: 'invalid', message: 'Unknown validation error' });
            }
        }
    }, [code]);

    const handleCodeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const newCode = e.target.value;
        setCode(newCode);
        onJsonChange(newCode);
    };

    const handleScroll = () => {
        if (highlightRef.current && editorRef.current && lineNumbersRef.current) {
            highlightRef.current.scrollTop = editorRef.current.scrollTop;
            highlightRef.current.scrollLeft = editorRef.current.scrollLeft;
            lineNumbersRef.current.scrollTop = editorRef.current.scrollTop;
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Tab') {
            e.preventDefault();
            const start = e.currentTarget.selectionStart;
            const end = e.currentTarget.selectionEnd;
            const newCode = code.substring(0, start) + '  ' + code.substring(end);
            
            // This is a controlled component, so we must update parent state
            onJsonChange(newCode);
            // And then update local state
            setCode(newCode);

            // Move cursor after the inserted tab
            setTimeout(() => {
                if(editorRef.current) {
                    editorRef.current.selectionStart = editorRef.current.selectionEnd = start + 2;
                }
            }, 0);
        }
    };

    const lineCount = code.split('\n').length;

    return (
        <>
            <div className="json-editor-wrapper">
                <div className="json-editor-container">
                    <div ref={lineNumbersRef} className="line-numbers" aria-hidden="true">
                        {Array.from({ length: lineCount }, (_, i) => (
                            <span key={i}>{i + 1}</span>
                        ))}
                    </div>
                    <div className="editor-main">
                        <textarea
                            ref={editorRef}
                            value={code}
                            onChange={handleCodeChange}
                            onScroll={handleScroll}
                            onKeyDown={handleKeyDown}
                            className="json-editor-textarea"
                            spellCheck="false"
                            autoCapitalize="off"
                            autoComplete="off"
                            autoCorrect="off"
                            aria-label="JSON prompt editor"
                            aria-invalid={validation.status === 'invalid'}
                            aria-describedby="json-validation-status"
                        />
                        <div ref={highlightRef} className="json-editor-highlight" aria-hidden="true">
                            <code dangerouslySetInnerHTML={{ __html: syntaxHighlightJson(code) + '\n' }} />
                        </div>
                    </div>
                </div>
                <div id="json-validation-status" className={`validation-status status-${validation.status}`}>
                    <span className="status-icon">
                        {validation.status === 'valid' ? '✓' : '✗'}
                    </span>
                    <span className="status-message">{validation.message}</span>
                </div>
            </div>
            <style>{`
                .json-editor-wrapper {
                    display: flex;
                    flex-direction: column;
                    height: 100%;
                    min-height: 400px;
                    background: var(--color-surface);
                    border: 1px solid var(--color-border);
                    border-radius: 6px;
                    overflow: hidden;
                }
                .json-editor-container {
                    position: relative;
                    flex-grow: 1;
                    display: flex;
                    font-family: var(--font-mono);
                    font-size: 0.9rem;
                    line-height: 1.6;
                    overflow: hidden;
                }
                .line-numbers {
                    padding: 1rem 0.75rem;
                    background-color: var(--color-bg);
                    color: var(--color-text-secondary);
                    text-align: right;
                    user-select: none;
                    border-right: 1px solid var(--color-border);
                    overflow: hidden;
                }
                .line-numbers span {
                    display: block;
                }
                .editor-main {
                    position: relative;
                    flex-grow: 1;
                    height: 100%;
                }
                .json-editor-textarea,
                .json-editor-highlight {
                    margin: 0;
                    padding: 1rem;
                    border: 0;
                    width: 100%;
                    height: 100%;
                    box-sizing: border-box;
                    white-space: pre;
                    overflow-wrap: normal;
                    overflow: auto;
                    font: inherit;
                    line-height: inherit;
                    tab-size: 2;
                    -moz-tab-size: 2;
                }
                .json-editor-textarea {
                    position: absolute;
                    top: 0;
                    left: 0;
                    z-index: 1;
                    background: transparent;
                    color: transparent;
                    caret-color: var(--color-text-primary);
                    resize: none;
                }
                .json-editor-highlight {
                    position: relative;
                    pointer-events: none;
                    flex-grow: 1;
                    overflow: hidden;
                }
                /* Syntax Highlighting Tokens */
                .token-key { color: #005cc5; }
                body.dark-theme .token-key { color: #79b8ff; }
                .token-string { color: #22863a; }
                body.dark-theme .token-string { color: #a5d6ff; }
                .token-number { color: #d73a49; }
                body.dark-theme .token-number { color: #ffab70; }
                .token-boolean { color: #5622a5; font-weight: 600; }
                body.dark-theme .token-boolean { color: #c9a5ff; }
                .token-null { color: #d73a49; font-weight: 600; }
                body.dark-theme .token-null { color: #ff7b72; }
                /* Validation Status Bar */
                .validation-status {
                    padding: 0.5rem 1rem;
                    border-top: 1px solid var(--color-border);
                    font-size: 0.8rem;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    transition: background-color 0.3s ease, color 0.3s ease;
                    flex-shrink: 0;
                }
                .status-valid {
                    background-color: color-mix(in srgb, #22863a 10%, transparent);
                    color: #22863a;
                }
                body.dark-theme .status-valid {
                    background-color: color-mix(in srgb, #39d353 15%, transparent);
                    color: #58a6ff;
                }
                .status-invalid {
                    background-color: color-mix(in srgb, var(--color-destructive) 10%, transparent);
                    color: var(--color-destructive);
                }
                .status-icon { font-weight: bold; }
                .status-message {
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }
            `}</style>
        </>
    );
};

export default InteractiveJsonEditor;
