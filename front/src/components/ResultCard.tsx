'use client';

import React from 'react';
import { BsCheckCircleFill } from 'react-icons/bs';

interface ResultCardProps {
    category?: string;
    title: string;
    keywords: string[];
    elapsedTime?: number;
    isChecked?: boolean;
}

export default function ResultCard({
    category = '테크',
    title,
    keywords = [],
    elapsedTime = 0,
    isChecked = true
}: ResultCardProps) {
    return (
        <div className="result-card bg-white rounded-[10px] p-[16px] border border-[#e8ecf1] box-border mb-[12px] relative hover:shadow-sm transition-shadow">
            {/* Header with category and checkmark */}
            <div className="flex justify-between items-start mb-[8px]">
                <span className="text-[11px] font-[600] text-[#7a8a9a] uppercase tracking-wide">{category}</span>
                {isChecked && <BsCheckCircleFill className="text-[#1f8a5d] text-[16px] mt-[2px]" />}
            </div>

            {/* Title */}
            <h3 className="text-[14px] font-[700] text-[#1a1f2e] mb-[12px] leading-[1.4]">
                {title}
            </h3>

            {/* Keywords/Tags Section */}
            <div className="mb-[8px]">
                <div className="flex items-center gap-[6px] mb-[8px]">
                    <svg className="w-[14px] h-[14px] text-[#2a6fdb]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3 6a3 3 0 013-3h10a1 1 0 0 1 1 1v1.05a2.5 2.5 0 0 1 0 4.9V14a1 1 0 0 1-1 1H6a3 3 0 0 1-3-3V6zm14-1v1.05a2.5 2.5 0 0 1 0 4.9V6h-2z" clipRule="evenodd" />
                    </svg>
                    <span className="text-[11px] text-[#2a6fdb] font-[600]">핵심 키워드</span>
                </div>
                <div className="flex flex-wrap gap-[6px]">
                    {keywords.slice(0, 5).map((keyword, idx) => (
                        <span
                            key={idx}
                            className="text-[11px] bg-[#eff3fa] text-[#2a6fdb] px-[10px] py-[4px] rounded-[14px] font-[500]"
                        >
                            #{keyword}
                        </span>
                    ))}
                </div>
            </div>

            {/* Metadata footer */}
            <div className="text-[10px] text-[#a8b2bf] pt-[8px] border-t border-[#f0f2f7]">
                <span>{elapsedTime}ms ・ 키워드 {keywords.length}개</span>
            </div>
        </div>
    );
}
