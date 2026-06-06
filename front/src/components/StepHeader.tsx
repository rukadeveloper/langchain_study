'use client';

import React from 'react';

interface StepHeaderProps {
    stepNumber: number | string;
    title: string;
    statusText?: string;
}

export default function StepHeader({ stepNumber, title, statusText }: StepHeaderProps) {
    return (
        <div className="step_title flex items-center gap-[10px] mb-[40px]">
            <span className="block w-[20px] h-[20px] box-border bg-black rounded-[3px] text-white flex justify-center items-center text-[12px] pt-[1px] font-bold">
                {stepNumber}
            </span>
            <span className="text-[14px] font-[800] text-gray-900">{title}</span>
            {statusText && (
                <div className="output text-[#8493a8] bg-[#fafbfd] border border-[#e6ebf3] text-[12px] px-[14px] py-[4px] rounded-[4px]">
                    {statusText}
                </div>
            )}
        </div>
    );
}
