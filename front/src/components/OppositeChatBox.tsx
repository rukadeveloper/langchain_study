import ReactMarkdown from 'react-markdown';

export default function OppositeChatBox({ value }: { value: string }) {
    return (
        <div className="opposite__chat__box self-start w-[200px] p-[12px] box-border text-[12px] rounded-[10px_5px_5px_10px] bg-[#fffdf8] shadow-sm">
            <ReactMarkdown
                components={{
                    p: ({ node, ...props }) => <p className="mb-1 last:mb-0 leading-normal text-gray-800" {...props} />,
                    a: ({ node, ...props }) => <a className="text-blue-500 underline hover:text-blue-700 break-all" target="_blank" rel="noopener noreferrer" {...props} />,
                    ul: ({ node, ...props }) => <ul className="list-disc pl-4 mb-1 text-gray-800" {...props} />,
                    ol: ({ node, ...props }) => <ol className="list-decimal pl-4 mb-1 text-gray-800" {...props} />,
                    li: ({ node, ...props }) => <li className="mb-0.5 text-gray-800" {...props} />,
                    strong: ({ node, ...props }) => <strong className="font-bold text-[#c98a52]" {...props} />,
                    code: ({ node, ...props }) => <code className="bg-gray-100 rounded px-1 py-0.5 font-mono text-[11px]" {...props} />,
                    pre: ({ node, ...props }) => <pre className="bg-gray-100 rounded p-2 overflow-x-auto font-mono text-[10px] my-1" {...props} />,
                }}
            >
                {value}
            </ReactMarkdown>
        </div>
    )
}