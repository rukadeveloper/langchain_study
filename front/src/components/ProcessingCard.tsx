'use client';

import React, { useEffect, useState } from 'react';

interface ProcessingCardProps {
    status: 'idle' | 'running' | 'completed';
    progress: number[];
    elapsedTime?: number;
}

export default function ProcessingCard({ status, progress, elapsedTime = 0 }: ProcessingCardProps) {
    const [displayTime, setDisplayTime] = useState<number>(0);

    useEffect(() => {
        if (status === 'running') {
            const interval = setInterval(() => {
                setDisplayTime(prev => prev + 50);
            }, 50);
            return () => clearInterval(interval);
        } else {
            setDisplayTime(0);
        }
    }, [status]);

    const formatTime = (ms: number) => {
        return `${ms}ms`;
    };

    return (
        <div className="processing-card bg-[#1a1f2e] rounded-[12px] p-[20px] border border-[#2d3748]">
            {/* Header */}
            <div className="flex items-center justify-between mb-[20px]">
                <div className="flex items-center gap-[8px]">
                    <code className="text-[12px] text-[#4ade80] font-mono">chain.batch(inputs)</code>
                </div>
                <span className="text-[12px] text-[#10b981]">
                    {status === 'idle' ? '완료' : '진행중'}
                </span>
            </div>

            {/* Processing Lanes */}
            <div className="space-y-[16px]">
                {progress.map((prog, idx) => (
                    <div key={idx} className="lane">
                        <div className="flex items-center gap-[12px] mb-[8px]">
                            <span className="text-[12px] text-[#8493a8] font-mono">lane {idx}</span>
                            <span className={`text-[11px] px-[8px] py-[2px] rounded-[4px] ${prog === 100 ? 'bg-[#10b981] text-white' : 'bg-[#2d3748] text-[#a0aec0]'
                                }`}>
                                {prog === 100 ? '완료' : '진행중'}
                            </span>
                            <span className="text-[11px] text-[#a0aec0] ml-auto">{prog}%</span>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full bg-[#2d3748] rounded-full h-[6px] overflow-hidden">
                            <div
                                className="bg-gradient-to-r from-[#10b981] to-[#34d399] h-full rounded-full transition-all duration-300"
                                style={{ width: `${prog}%` }}
                            />
                        </div>
                    </div>
                ))}
            </div>

            {/* Time Display */}
            {status === 'running' && (
                <div className="mt-[20px] pt-[16px] border-t border-[#2d3748] text-right">
                    <span className="text-[12px] text-[#a0aec0]">경과시간: </span>
                    <span className="text-[14px] font-mono text-[#4ade80]">{formatTime(displayTime)}</span>
                </div>
            )}
        </div>
    );
}
