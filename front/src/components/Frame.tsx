"use client";

import React from "react";
import ChatHeader from "./ChatHeader";
import ChatInput from "./ChatInput";

interface FrameProps {
  children: React.ReactNode;
  headerName?: string;
  headerStatus?: 'online' | 'offline';
  headerSubtitle?: string;
  showHeader?: boolean;
  onSendMessage?: () => Promise<void>;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  showInput?: boolean;
  value?: string;
  isLoading?: boolean;
}

export default function Frame({
  children,
  headerName = '정이 이모',
  headerStatus = 'online',
  headerSubtitle = '오늘 뭐 해먹지?',
  showHeader = true,
  onSendMessage,
  showInput = true,
  onChange,
  value,
  isLoading
}: FrameProps) {
  if (isLoading) {
    return (
      <div id="loader" className="w-[300px] h-[600px] bg-[#fbf6ec] rounded-[30px] flex flex-col shadow-md overflow-hidden justify-center items-center">
        Loading...
      </div>
    )
  }

  return (
    <div id="frame" className="w-[300px] h-[600px] bg-[#fbf6ec] rounded-[30px] flex flex-col shadow-md overflow-hidden">
      <div id="frameCentral" className="w-[96px] h-[28px] bg-black rounded-[20px] mt-[20px] self-center"></div>
      {showHeader && (
        <ChatHeader
          name={headerName}
          status={headerStatus}
          subtitle={headerSubtitle}
        />
      )}
      <div className="flex-1 overflow-y-auto px-4 pt-4">
        {children}
      </div>
      {showInput && (
        <ChatInput onSendMessage={onSendMessage!} onChange={onChange} value={value!} />
      )}
    </div>
  )
}