import React, { useState } from 'react';
import { cn } from '@gati/utils';
import { Copy, Check } from 'lucide-react';

export interface CodeBlockProps {
  code: string;
  language?: string;
  showLineNumbers?: boolean;
  className?: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  language = 'bash',
  showLineNumbers = false,
  className,
}) => {
  const [copied, setCopied] = useState(false);
  
  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  const lines = code.split('\n');
  
  return (
    <div className={cn('relative group', className)}>
      <div className="absolute top-12 right-12 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={handleCopy}
          className="p-8 bg-neutral-900 text-white rounded-md hover:bg-neutral-800 transition-colors"
          title="Copy code"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
        </button>
      </div>
      <pre className="bg-neutral-900 text-neutral-50 p-16 rounded-card overflow-x-auto">
        <code className={`language-${language} text-caption`}>
          {showLineNumbers ? (
            <table className="w-full">
              <tbody>
                {lines.map((line, i) => (
                  <tr key={i}>
                    <td className="pr-16 text-neutral-600 select-none text-right" style={{ width: '1%' }}>
                      {i + 1}
                    </td>
                    <td>{line}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            code
          )}
        </code>
      </pre>
    </div>
  );
};
