'use client';

import { useState, useEffect } from 'react';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { useAuth } from '@/hooks/useAuth';
import { useReviews } from '@/hooks/useReviews';
import { ReviewList } from '@/components/ReviewList';
import { seedReviews } from '@/lib/supabase/seed-reviews';
import apiClient from '@/lib/apiClient';

export default function ReviewsParserPage() {
    const { user } = useAuth();
    const { fetchReviews, reviews } = useReviews();
    const [isSeeding, setIsSeeding] = useState(false);
    const [seedMessage, setSeedMessage] = useState<string | null>(null);

    const handleSeedReviews = async () => {
        setIsSeeding(true);
        setSeedMessage(null);
        try {
            await seedReviews();
            setSeedMessage('✅ 테스트 리뷰 데이터 8개가 추가되었습니다!');
            await fetchReviews();
        } catch (error: any) {
            setSeedMessage(`❌ 오류: ${error.message}`);
        } finally {
            setIsSeeding(false);
        }
    };

    useEffect(() => {
        const fetchReviewsAnalysis = async () => {
            if (reviews.length === 0) return;
            const payload = {
                reviews: reviews.map(review => ({
                    product_name: review.product_name,
                    title: review.title,
                    content: review.content,
                    rating: review.rating,
                    source: review.source
                }))
            };
            const response = await apiClient("POST", "product_review_analysis", payload)
            console.log(response);
        }
        fetchReviewsAnalysis();
    }, [reviews])

    return (
        <ProtectedRoute>
            <main className="flex-1 min-h-screen bg-[#f8fafc] p-[16px] md:p-[20px] ml-0 md:ml-[250px] transition-all duration-300">
                <div className="max-w-[1200px] mx-auto">
                    {/* Header */}
                    <div className="mb-[24px] md:mb-[40px]">
                        <h1 className="text-[24px] md:text-[32px] font-[800] text-gray-900 mb-[4px] md:mb-[8px] break-words">
                            리뷰 분석
                        </h1>
                        <p className="text-[13px] md:text-[16px] text-gray-600 break-words">
                            {user?.email} - 등록된 리뷰를 확인하고 관리하세요
                        </p>
                    </div>

                    {/* Seed Button */}
                    <div className="mb-[16px] md:mb-[20px]">
                        <button
                            onClick={handleSeedReviews}
                            disabled={isSeeding}
                            className="w-full md:w-auto px-[16px] py-[10px] bg-[#5b4fa9] text-white rounded-[8px] font-[600] hover:bg-[#4a3d8a] transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-[14px] md:text-[16px]"
                        >
                            {isSeeding ? '데이터 추가 중...' : '테스트 리뷰 추가'}
                        </button>
                    </div>

                    {/* Seed Message */}
                    {seedMessage && (
                        <div className={`mb-[16px] md:mb-[20px] p-[12px] md:p-[16px] rounded-[8px] text-[13px] md:text-[14px] ${seedMessage.startsWith('✅')
                            ? 'bg-green-50 border border-green-200'
                            : 'bg-red-50 border border-red-200'
                            }`}>
                            <p className={`${seedMessage.startsWith('✅')
                                ? 'text-green-700'
                                : 'text-red-700'
                                }`}>
                                {seedMessage}
                            </p>
                        </div>
                    )}

                    {/* Reviews Section */}
                    <div className="bg-white rounded-[8px] md:rounded-[12px] p-[16px] md:p-[24px] border border-gray-200">
                        <h2 className="text-[18px] md:text-[20px] font-[700] text-gray-900 mb-[16px] md:mb-[20px]">
                            리뷰 목록
                        </h2>
                        <ReviewList />
                    </div>
                </div>
            </main>
        </ProtectedRoute>
    )
}