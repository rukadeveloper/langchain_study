import ReactMarkdown from 'react-markdown';

interface ChatMessageProps {
  type: 'me' | 'ai';
  name?: string;
  avatar?: string;
  content: string | string[];
  time?: string;
}

export default function ChatMessage({ type, name, avatar, content, time }: ChatMessageProps) {
  const isArray = Array.isArray(content);

  if (type === 'ai') {
    return (
      <div className="flex gap-3 mb-4 self-start w-full">
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#c98a52] flex items-center justify-center text-white font-bold text-sm">
          {avatar || name?.charAt(0) || '정'}
        </div>
        <div className="flex-1">
          {name && <p className="text-xs font-semibold text-gray-700 mb-1">{name}</p>}
          <div className="bg-white rounded-[10px_5px_5px_10px] p-3 shadow-sm">
            {isArray ? (
              <ul className="text-xs space-y-1 text-gray-800">
                {(content as string[]).map((item, idx) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            ) : (
              <div className="text-xs text-gray-800 leading-relaxed">
                <ReactMarkdown
                  components={{
                    p: ({ node, ...props }) => <p className="mb-1 last:mb-0 leading-normal" {...props} />,
                    a: ({ node, ...props }) => <a className="text-blue-500 underline hover:text-blue-700 break-all" target="_blank" rel="noopener noreferrer" {...props} />,
                    ul: ({ node, ...props }) => <ul className="list-disc pl-4 mb-1" {...props} />,
                    ol: ({ node, ...props }) => <ol className="list-decimal pl-4 mb-1" {...props} />,
                    li: ({ node, ...props }) => <li className="mb-0.5" {...props} />,
                    strong: ({ node, ...props }) => <strong className="font-bold text-[#c98a52]" {...props} />,
                    code: ({ node, ...props }) => <code className="bg-gray-100 rounded px-1 py-0.5 font-mono text-[11px]" {...props} />,
                    pre: ({ node, ...props }) => <pre className="bg-gray-100 rounded p-2 overflow-x-auto font-mono text-[10px] my-1" {...props} />,
                  }}
                >
                  {content as string}
                </ReactMarkdown>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-3 mb-4 self-end w-full">
      <div className="flex-1 flex justify-end">
        <div className="bg-[#c98a52] text-white rounded-[5px_10px_10px_5px] p-3 shadow-sm max-w-[200px]">
          {isArray ? (
            <ul className="text-xs space-y-1">
              {(content as string[]).map((item, idx) => (
                <li key={idx}>• {item}</li>
              ))}
            </ul>
          ) : (
            <p className="text-xs leading-relaxed">{content}</p>
          )}
        </div>
      </div>
      {time && <span className="text-xs text-gray-500 self-end">{time}</span>}
    </div>
  );
}
