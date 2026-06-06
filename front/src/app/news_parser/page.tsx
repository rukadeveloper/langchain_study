'use client';

import { useState } from 'react';
import StatusCard from '@/components/StatusCard';
import NewsInputCard from '@/components/NewsInputCard';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import StepHeader from '@/components/StepHeader';
import ProcessingCard from '@/components/ProcessingCard';
import ResultsSection from '@/components/ResultsSection';
import { JetBrains_Mono } from 'next/font/google';
import { IoPlaySharp } from "react-icons/io5";
import apiClient from '@/lib/apiClient';

const jetbrainsMono = JetBrains_Mono({
    subsets: ['latin'],
    display: 'swap',
});

interface Result {
    id: string;
    category: string;
    title: string;
    keywords: string[];
    elapsedTime: number;
}

export default function NewsParserPage() {
    const [newsList, setNewsList] = useState<string[]>(["", "", ""]);
    const [status, setStatus] = useState<'idle' | 'running' | 'completed'>('idle');
    const [newsResult, setNewsResult] = useState<Result[]>([]);
    const [progress, setProgress] = useState<number[]>([0, 0, 0]);
    const [elapsedTime, setElapsedTime] = useState<number>(0);

    const isDisabled = newsList.some((n) => n.trim() === '') || status === "running" || status === "completed"

    const handleParse = async () => {
        setStatus("running");
        setProgress([0, 0, 0]);
        setElapsedTime(0);

        const startTime = Date.now();

        // 시간 업데이트
        const timer = setInterval(() => {
            setElapsedTime(Date.now() - startTime);
        }, 50);

        // 진행률 시뮬레이션
        const progressInterval = setInterval(() => {
            setProgress(prev => {
                const next = prev.map(p => {
                    if (p >= 100) return 100;
                    const inc = Math.floor(Math.random() * 15) + 8;
                    return Math.min(p + inc, 100);
                });

                if (next.every(p => p >= 100)) {
                    clearInterval(progressInterval);
                    clearInterval(timer);
                    setStatus("completed");
                    setElapsedTime(Date.now() - startTime);

                    // 백엔드 요청
                    apiClient("POST", "news_parser", { "messages": newsList }).then(response => {
                        if (response && response.news_list) {
                            setNewsResult(response.news_list);
                        }
                    });

                    setTimeout(() => {
                        setStatus("idle");
                    }, 500);
                }
                return next;
            });
        }, 200);
    }



    return (
        <ProtectedRoute>
            <main className="bg-[#f3f6fb] w-full min-h-screen">
            <div id="wrap" className="max-w-[1080px] mx-auto pt-[40px] px-4 pb-[80px]">
                {/* Title & Status Area */}
                <div id="title" className="flex justify-between pb-[20px]">
                    <div id="titleLeft">
                        <h2 className="text-[22px] font-[800] pb-[16px]">뉴스 핵심 정보 추출</h2>
                        <p className="text-[#48566b] text-[14px] font-[400] pb-[30px]">
                            여러 건의 뉴스를 붙여 넣으면 한 번에 핵심 키워드를 뽑아냅니다.
                        </p>
                    </div>
                    <div id="titleRight" className="flex items-center gap-[20px]">
                        <div id="currentStatus" className={`${jetbrainsMono.className} w-[235px] py-[6px] bg-[#fff] rounded-[20px] flex items-center justify-center gap-[10px]`}>
                            <span className="w-[10px] h-[10px] flex justify-center items-center rounded-full bg-[#1f8a5d] block"></span>
                            <span className="text-[14px] text-[#2a6fdb] font-medium pr-[10px] border-r border-dashed border-[#f2f5fa] inline-block">batch()</span>
                            <span className="text-[14px] text-[#48566b] pr-[10px] border-r border-dashed border-[#f2f5fa] inline-block">병렬처리</span>
                            <span className="text-[14px] text-[#48566b]">3건 동시</span>
                        </div>
                        <button
                            className={`py-[10px] px-[16px] rounded-[8px] text-white text-[14px] flex items-center justify-center gap-[10px] transition-all duration-500 ${isDisabled
                                ? 'bg-[#cbd5e1] cursor-not-allowed'
                                : 'bg-[#2a6fdb] cursor-pointer hover:-translate-y-[5px]'
                                }`}
                            disabled={isDisabled}
                            onClick={handleParse}
                        >
                            <IoPlaySharp />
                            <span>{status === "idle" ? "일괄 추출 실행" : status === "running" ? "분석 중" : "완료"}</span>
                        </button>
                    </div>
                </div>

                {/* Dashboard Status cards */}
                <div id="status" className="flex gap-[10px] mb-[20px]">
                    <StatusCard label={"입력 건 수"} value={[newsList.length.toString(), "건"]} color={["black", "#8493a8"]} />
                    <StatusCard
                        label={"완료"}
                        value={[newsResult.length.toString(), "/", newsList.length.toString()]}
                        color={[status === 'completed' ? "#1f8a5b" : "black", "#8493a8", "#8493a8"]}
                    />
                    <StatusCard label={"처리 모드"} value={["parallel"]} color={["#2a6fdb"]} />
                    <StatusCard label={"경과"} value={[elapsedTime.toString(), "ms"]} color={["black", "#8493a8"]} />
                    <StatusCard label={"순차환산"} value={["2534", "ms"]} color={["#8493a8", "#8493a8"]} />
                </div>

                {/* Workflow steps */}
                <div id="step" className="flex gap-[20px]">
                    {/* Step 1: Input */}
                    <div id="step_1" className="w-1/3 flex flex-col pr-[20px] box-border border-r-[4px] border-dashed border-[#edf0f5]">
                        <StepHeader
                            stepNumber={1}
                            title="입력"
                            statusText={`${newsList.length}건`}
                        />

                        <div className="step_1_main flex flex-col gap-[20px]">
                            {newsList.map((news, idx) => (
                                <NewsInputCard
                                    key={idx}
                                    index={idx}
                                    value={news}
                                    onChange={(value) => { setNewsList(prev => prev.map((_, i) => i === idx ? value : _)) }}
                                    onComplete={() => { }}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Step 2: Processing (chain.batch lanes) */}
                    <div id="step_2" className="w-1/3 flex flex-col pr-[20px] box-border border-r-[4px] border-dashed border-[#edf0f5]">
                        <StepHeader
                            stepNumber={2}
                            title="처리"
                            statusText={status === 'idle' ? '대기' : status === 'running' ? '진행 중' : '완료'}
                        />

                        <div className="step_2_main">
                            <ProcessingCard
                                status={status}
                                progress={progress}
                                elapsedTime={elapsedTime}
                            />
                        </div>
                    </div>

                    {/* Step 3: Results */}
                    <ResultsSection
                        results={newsResult}
                        isLoading={status === 'running'}
                    />
                </div>
            </div>
            </main>
        </ProtectedRoute>
    );
}