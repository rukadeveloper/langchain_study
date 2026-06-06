interface ChatHeaderProps {
  name: string;
  status?: 'online' | 'offline';
  subtitle?: string;
}

export default function ChatHeader({ name, status = 'online', subtitle }: ChatHeaderProps) {
  return (
    <div className="flex gap-2.5 px-4 py-3 border-b border-gray-200">
      <div className="w-10 h-10 rounded-full bg-[#c98a52] text-white flex justify-center items-center font-bold text-sm flex-shrink-0">
        {name.charAt(0)}
      </div>
      <div className="flex flex-col justify-between flex-1">
        <span className="text-sm font-bold text-gray-900">{name}</span>
        <div className="text-xs text-gray-600 flex items-center gap-1.5">
          <span className="flex items-center gap-1.5">
            <span className="block w-1.5 h-1.5 rounded-full bg-[#8ab33a]"></span>
            {status === 'online' ? '온라인' : '오프라인'}
          </span>
          {subtitle && <span>{subtitle}</span>}
        </div>
      </div>
    </div>
  );
}
