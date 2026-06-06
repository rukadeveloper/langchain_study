'use client';

import React from 'react';
import ResultCard from './ResultCard';
import StepHeader from './StepHeader';

export interface NewsResult {
    id: string;
    category: string;
    title: string;
    keywords: string[];
    elapsedTime: number;
}

interface ResultsSectionProps {
    results: NewsResult[];
    isLoading?: boolean;
}

export default function ResultsSection({ results, isLoading = false }: ResultsSectionProps) {
    return (
        <div id="step_3" className="w-1/3 flex flex-col">
            <StepHeader
                stepNumber={3}
                title="결과"
                statusText={`${results.length}건`}
            />

            <div className="step_3_main flex flex-col gap-[0]">
                {isLoading ? (
                    <div className="flex justify-center items-center py-[40px]">
                        <div className="animate-spin rounded-full h-[32px] w-[32px] border-b-2 border-[#2a6fdb]"></div>
                    </div>
                ) : results.length === 0 ? (
                    <div className="flex justify-center items-center py-[40px] text-[#8493a8]">
                        <span className="text-[14px]">결과가 없습니다</span>
                    </div>
                ) : (
                    results.map((result) => (
                        <ResultCard
                            key={result.id}
                            category={result.category}
                            title={result.title}
                            keywords={result.keywords}
                            elapsedTime={result.elapsedTime}
                            isChecked={true}
                        />
                    ))
                )}
            </div>
        </div>
    );
}
