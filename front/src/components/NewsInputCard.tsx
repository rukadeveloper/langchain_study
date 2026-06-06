'use client';

import React from 'react';

interface NewsInputCardProps {
    index: number;
    value: string;
    onChange: (value: string) => void;
    onComplete?: () => void;
}

export default function NewsInputCard({ index, value, onChange, onComplete }: NewsInputCardProps) {
    return (
        <div className="w-full p-[14px] bg-white border border-[#e6ebf3] rounded-[16px] last:mb-[30px]">
            <div className="text-[12px] py-[6px] px-[10px] bg-[#eaf1fc] text-[#1b4f9e] inline-block rounded-[6px] font-mono">
                news[{index}]
            </div>
            <textarea
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={`뉴스 기사 #${index + 1}의 본문을 입력하세요.`}
                className="w-full box-border p-[10px] resize-none mt-[10px] outline-none text-[14px] h-[100px] pb-[16px] border-b border-dashed border-[#e6ebf3] text-gray-800 focus:border-[#2a6fdb] transition-colors"
            />
            <button 
                onClick={onComplete}
                className="text-[12px] text-[#8493a8] font-[300] hover:text-[#2a6fdb] transition-colors mt-[5px]"
            >
                완료
            </button>
        </div>
    );
}
