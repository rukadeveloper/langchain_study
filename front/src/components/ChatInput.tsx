'use client';

interface ChatInputProps {
  onSendMessage?: () => Promise<void>;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  placeholder?: string;
  value: string;
}

export default function ChatInput({
  onSendMessage,
  onChange,
  placeholder = '메시지 입력...',
  value
}: ChatInputProps) {

  return (
    <div className="border-t border-gray-200 bg-white px-3 py-3 flex gap-2">
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="flex-1 px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#c98a52] focus:ring-1 focus:ring-[#c98a52]"
      />
      <button
        onClick={onSendMessage!}
        disabled={!value.trim()}
        className="px-3 py-2 bg-[#c98a52] text-white text-xs font-semibold rounded-lg hover:bg-[#b8774a] disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
      >
        전송
      </button>
    </div>
  );
}
