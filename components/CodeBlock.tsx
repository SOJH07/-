import React from 'react';

interface CodeBlockProps {
  code: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ code }) => {
  const syntaxHighlight = (jsonString: string) => {
    jsonString = jsonString.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return jsonString.replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g, (match) => {
      let cls = 'token-number'; // number
      if (/^"/.test(match)) {
        if (/:$/.test(match)) {
          cls = 'token-key'; // key
        } else {
          cls = 'token-string'; // string
        }
      } else if (/true|false/.test(match)) {
        cls = 'token-boolean'; // boolean
      } else if (/null/.test(match)) {
        cls = 'token-null'; // null
      }
      return `<span class="${cls}">${match}</span>`;
    });
  };

  return (
    <>
      <pre className="code-block">
        <code
          dangerouslySetInnerHTML={{ __html: syntaxHighlight(code) }}
        />
      </pre>
      <style>{`
        .code-block {
          background: var(--color-surface);
          padding: 1rem;
          border-radius: 6px;
          border: 1px solid var(--color-border);
          overflow-x: auto;
          font-family: var(--font-mono);
          font-size: 0.875rem;
          line-height: 1.6;
          height: 100%;
        }
        .token-key { color: #005cc5; } /* Dark Blue */
        .token-string { color: #22863a; } /* Dark Green */
        .token-number { color: #d73a49; } /* Dark Red/Orange */
        .token-boolean { color: #5622a5; } /* Dark Purple */
        .token-null { color: #d73a49; } /* Dark Red */
      `}</style>
    </>
  );
};

export default CodeBlock;