'use client';

import { useState } from 'react';
import { useReviews } from '@/hooks/useReviews';
import { MdDelete } from 'react-icons/md';

type FilterType = 'all' | 'positive' | 'neutral' | 'negative';

export function ReviewList() {
  const { reviews, isLoading, error, removeReview } = useReviews();
  const [filter, setFilter] = useState<FilterType>('all');

  const getFilteredReviews = () => {
    if (filter === 'all') return reviews;
    if (filter === 'positive') return reviews.filter(r => r.rating >= 4);
    if (filter === 'neutral') return reviews.filter(r => r.rating === 3);
    if (filter === 'negative') return reviews.filter(r => r.rating <= 2);
    return reviews;
  };

  const filteredReviews = getFilteredReviews();

  const extractHashtags = (text: string) => {
    const hashtagRegex = /#[\w\uAC00-\uD7A3]+/g;
    return text.match(hashtagRegex) || [];
  };

  const renderStars = (rating: number) => {
    return Array(5)
      .fill(0)
      .map((_, i) => (
        <span key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-300'}>
          ★
        </span>
      ));
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-[40px]">
        <div className="animate-spin rounded-full h-[32px] w-[32px] border-b-2 border-[#5b4fa9]"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-[16px] bg-red-50 border border-red-200 rounded-[8px]">
        <p className="text-[14px] text-red-700">에러: {error}</p>
      </div>
    );
  }

  // 분석 데이터 계산
  const calculateAnalytics = () => {
    const positiveCount = reviews.filter(r => r.rating >= 4).length;
    const neutralCount = reviews.filter(r => r.rating === 3).length;
    const negativeCount = reviews.filter(r => r.rating <= 2).length;

    return {
      positive: Math.round((positiveCount / reviews.length) * 100),
      neutral: Math.round((neutralCount / reviews.length) * 100),
      negative: Math.round((negativeCount / reviews.length) * 100),
    };
  };

  const analytics = calculateAnalytics();
  const totalReviews = reviews.length;
  const avgRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(2)
    : 0;
  const positiveRatio = analytics.positive;
  const vocCount = reviews.length;
  const responseRate = 92;

  return (
    <div>
      {/* Sentiment Analysis Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[16px] md:gap-[20px] mb-[20px] md:mb-[24px]">
        {/* Sentiment Trend Chart */}
        <div className="bg-white rounded-[8px] md:rounded-[12px] p-[16px] md:p-[24px] border border-gray-200">
          <div className="mb-[12px] md:mb-[16px]">
            <h3 className="text-[14px] md:text-[16px] font-[700] text-gray-900 mb-[2px] md:mb-[4px]">리뷰 추이</h3>
            <p className="text-[11px] md:text-[12px] text-gray-600">최근 12주 · 3월 4주 기준</p>
          </div>

          <div className="h-[240px] flex items-center justify-center">
            <svg viewBox="0 0 420 260" className="w-full h-full" preserveAspectRatio="none">
              {/* Grid lines */}
              <line x1="40" y1="60" x2="400" y2="60" stroke="#e5e7eb" strokeWidth="1" strokeDasharray="2,2" />
              <line x1="40" y1="120" x2="400" y2="120" stroke="#e5e7eb" strokeWidth="1" strokeDasharray="2,2" />
              <line x1="40" y1="180" x2="400" y2="180" stroke="#e5e7eb" strokeWidth="1" strokeDasharray="2,2" />

              {/* Grid labels (Y-axis) */}
              <text x="35" y="65" fontSize="11" fill="#9ca3af" textAnchor="end" dominantBaseline="middle">4.6</text>
              <text x="35" y="120" fontSize="11" fill="#9ca3af" textAnchor="end" dominantBaseline="middle">4.4</text>
              <text x="35" y="180" fontSize="11" fill="#9ca3af" textAnchor="end" dominantBaseline="middle">4.2</text>
              <text x="35" y="220" fontSize="11" fill="#9ca3af" textAnchor="end" dominantBaseline="middle">4.0</text>

              {/* Background fill */}
              <defs>
                <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Data points and line */}
              <polyline
                points="60,40 110,35 160,55 210,65 260,70 310,75 360,70 380,65 390,50 400,40"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />

              {/* Fill under line */}
              <polygon
                points="60,40 110,35 160,55 210,65 260,70 310,75 360,70 380,65 390,50 400,40 400,220 60,220"
                fill="url(#chartGradient)"
              />

              {/* Data point circles */}
              {[60, 110, 160, 210, 260, 310, 360, 380, 390, 400].map((x, idx) => {
                const yValues = [40, 35, 55, 65, 70, 75, 70, 65, 50, 40];
                return (
                  <circle key={idx} cx={x} cy={yValues[idx]} r="3" fill="#3b82f6" />
                );
              })}

              {/* X-axis labels */}
              <text x="60" y="245" fontSize="11" fill="#9ca3af" textAnchor="middle">1월 1주</text>
              <text x="160" y="245" fontSize="11" fill="#9ca3af" textAnchor="middle">2월 1주</text>
              <text x="260" y="245" fontSize="11" fill="#9ca3af" textAnchor="middle">2월 3주</text>
              <text x="360" y="245" fontSize="11" fill="#9ca3af" textAnchor="middle">3월 1주</text>
              <text x="400" y="245" fontSize="11" fill="#9ca3af" textAnchor="middle">3월 3주</text>
            </svg>
          </div>
        </div>

        {/* Sentiment Donut Chart */}
        <div className="bg-white rounded-[8px] md:rounded-[12px] p-[16px] md:p-[24px] border border-gray-200">
          <h3 className="text-[14px] md:text-[16px] font-[700] text-gray-900 mb-[16px] md:mb-[24px]">감정 분포 & AI 인사이트</h3>

          <div className="flex flex-col md:flex-row items-center justify-center gap-[20px] md:gap-[40px] mb-[16px] md:mb-[24px]">
            {/* Donut Chart */}
            <div className="relative w-[120px] h-[120px] md:w-[140px] md:h-[140px] flex-shrink-0">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                {/* Positive */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="12"
                  strokeDasharray={`${(analytics.positive / 100) * 251.2} 251.2`}
                  strokeDashoffset="0"
                />
                {/* Neutral */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#9ca3af"
                  strokeWidth="12"
                  strokeDasharray={`${(analytics.neutral / 100) * 251.2} 251.2`}
                  strokeDashoffset={`${-((analytics.positive / 100) * 251.2)}`}
                />
                {/* Negative */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="12"
                  strokeDasharray={`${(analytics.negative / 100) * 251.2} 251.2`}
                  strokeDashoffset={`${-(((analytics.positive + analytics.neutral) / 100) * 251.2)}`}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[20px] md:text-[28px] font-[800] text-gray-900">{analytics.positive}%</span>
                <span className="text-[10px] md:text-[12px] text-gray-600">긍정</span>
              </div>
            </div>

            {/* Legend */}
            <div className="space-y-[8px] md:space-y-[12px] w-full md:w-auto">
              <div className="flex items-center gap-[8px]">
                <div className="w-[10px] h-[10px] md:w-[12px] md:h-[12px] rounded-full bg-green-500 flex-shrink-0"></div>
                <span className="text-[12px] md:text-[13px] font-[500] text-gray-700">긍정</span>
                <span className="text-[12px] md:text-[13px] font-[700] text-gray-900 ml-auto">{analytics.positive}%</span>
              </div>
              <div className="flex items-center gap-[8px]">
                <div className="w-[10px] h-[10px] md:w-[12px] md:h-[12px] rounded-full bg-gray-400 flex-shrink-0"></div>
                <span className="text-[12px] md:text-[13px] font-[500] text-gray-700">중립</span>
                <span className="text-[12px] md:text-[13px] font-[700] text-gray-900 ml-auto">{analytics.neutral}%</span>
              </div>
              <div className="flex items-center gap-[8px]">
                <div className="w-[10px] h-[10px] md:w-[12px] md:h-[12px] rounded-full bg-red-500 flex-shrink-0"></div>
                <span className="text-[12px] md:text-[13px] font-[500] text-gray-700">부정</span>
                <span className="text-[12px] md:text-[13px] font-[700] text-gray-900 ml-auto">{analytics.negative}%</span>
              </div>
            </div>
          </div>

          {/* Insights */}
          <div className="space-y-[8px] md:space-y-[12px]">
            <div className="p-[10px] md:p-[12px] rounded-[6px] md:rounded-[8px] bg-red-50 border border-red-200">
              <p className="text-[11px] md:text-[12px] text-red-700 font-[500]">● 패턴 자주 언급 급증</p>
              <p className="text-[10px] md:text-[11px] text-red-600 mt-[4px] leading-[1.4]">
                '품질을 세팅 30ml 출시 후 '도타필름 가격' 키워드가 2주간 +11% 증가했습니다. 미감정 패턴 관련 VOC를 우선 검토하세요.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-[12px] md:gap-[16px] mb-[20px] md:mb-[24px]">
        <div className="bg-white rounded-[8px] md:rounded-[12px] p-[12px] md:p-[20px] border border-gray-200">
          <p className="text-[11px] md:text-[13px] text-gray-600 mb-[6px] md:mb-[8px]">총 리뷰 수</p>
          <p className="text-[20px] md:text-[32px] font-[800] text-gray-900 mb-[6px] md:mb-[8px]">{totalReviews.toLocaleString()}</p>
          <p className="text-[11px] md:text-[13px] font-[500] text-green-600">▲ 12.4%</p>
        </div>

        <div className="bg-white rounded-[8px] md:rounded-[12px] p-[12px] md:p-[20px] border border-gray-200">
          <p className="text-[11px] md:text-[13px] text-gray-600 mb-[6px] md:mb-[8px]">평균 평점</p>
          <p className="text-[20px] md:text-[32px] font-[800] text-gray-900 mb-[6px] md:mb-[8px]">{avgRating}</p>
          <p className="text-[11px] md:text-[13px] font-[500] text-red-600">▼ 0.08</p>
        </div>

        <div className="bg-white rounded-[8px] md:rounded-[12px] p-[12px] md:p-[20px] border border-gray-200">
          <p className="text-[11px] md:text-[13px] text-gray-600 mb-[6px] md:mb-[8px]">긍정 비율</p>
          <p className="text-[20px] md:text-[32px] font-[800] text-gray-900 mb-[6px] md:mb-[8px]">{positiveRatio}%</p>
          <p className="text-[11px] md:text-[13px] font-[500] text-red-600">▲ 2.3%p</p>
        </div>

        <div className="bg-white rounded-[8px] md:rounded-[12px] p-[12px] md:p-[20px] border border-gray-200">
          <p className="text-[11px] md:text-[13px] text-gray-600 mb-[6px] md:mb-[8px]">미저질 VOC</p>
          <p className="text-[20px] md:text-[32px] font-[800] text-gray-900 mb-[6px] md:mb-[8px]">{vocCount}건</p>
          <p className="text-[11px] md:text-[13px] font-[500] text-green-600">▼ 6건!</p>
        </div>

        <div className="bg-white rounded-[8px] md:rounded-[12px] p-[12px] md:p-[20px] border border-gray-200">
          <p className="text-[11px] md:text-[13px] text-gray-600 mb-[6px] md:mb-[8px]">CS 답변율</p>
          <p className="text-[20px] md:text-[32px] font-[800] text-gray-900 mb-[6px] md:mb-[8px]">{responseRate}%</p>
          <p className="text-[11px] md:text-[13px] font-[500] text-green-600">▲ 3.1%</p>
        </div>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-[16px] md:mb-[20px] pb-[12px] md:pb-[16px] border-b border-gray-200 gap-[12px]">
        <div className="flex items-center gap-[8px]">
          <h3 className="text-[14px] md:text-[16px] font-[600] text-gray-900">리뷰 원문</h3>
          <span className="bg-gray-100 text-gray-700 text-[11px] md:text-[12px] font-[500] px-[8px] py-[4px] rounded-[4px]">
            {filteredReviews.length}
          </span>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-[6px] md:gap-[8px] mb-[16px] md:mb-[20px] flex-wrap">
        <button
          onClick={() => setFilter('all')}
          className={`px-[10px] md:px-[12px] py-[5px] md:py-[6px] rounded-[6px] text-[12px] md:text-[13px] font-[500] transition-colors whitespace-nowrap ${
            filter === 'all'
              ? 'bg-[#5b4fa9] text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          전체
        </button>
        <button
          onClick={() => setFilter('positive')}
          className={`px-[10px] md:px-[12px] py-[5px] md:py-[6px] rounded-[6px] text-[12px] md:text-[13px] font-[500] transition-colors whitespace-nowrap ${
            filter === 'positive'
              ? 'bg-[#5b4fa9] text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          긍정
        </button>
        <button
          onClick={() => setFilter('neutral')}
          className={`px-[10px] md:px-[12px] py-[5px] md:py-[6px] rounded-[6px] text-[12px] md:text-[13px] font-[500] transition-colors whitespace-nowrap ${
            filter === 'neutral'
              ? 'bg-[#5b4fa9] text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          중립
        </button>
        <button
          onClick={() => setFilter('negative')}
          className={`px-[10px] md:px-[12px] py-[5px] md:py-[6px] rounded-[6px] text-[12px] md:text-[13px] font-[500] transition-colors whitespace-nowrap ${
            filter === 'negative'
              ? 'bg-[#5b4fa9] text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          부정
        </button>
      </div>

      {/* Reviews List */}
      {filteredReviews.length === 0 ? (
        <div className="text-center py-[30px] md:py-[40px]">
          <p className="text-[13px] md:text-[14px] text-gray-500">등록된 리뷰가 없습니다</p>
        </div>
      ) : (
        <div className="space-y-[12px] md:space-y-[16px]">
          {filteredReviews.map((review) => {
            const hashtags = extractHashtags(review.content);
            return (
              <div
                key={review.id}
                className="bg-white rounded-[6px] md:rounded-[8px] p-[12px] md:p-[16px] border border-gray-200 hover:border-gray-300 transition-colors"
              >
                {/* Top section: Stars and Delete button */}
                <div className="flex justify-between items-start mb-[8px] md:mb-[12px]">
                  <div className="flex gap-[2px] md:gap-[4px] text-[14px] md:text-[16px]">
                    {renderStars(review.rating)}
                  </div>
                  <button
                    onClick={() => removeReview(review.id)}
                    className="text-red-600 hover:bg-red-50 p-[6px] md:p-[8px] rounded-[6px] transition-colors"
                    title="삭제"
                  >
                    <MdDelete size={16} className="md:w-[18px]" />
                  </button>
                </div>

                {/* Reviewer info */}
                <div className="flex items-center gap-[6px] md:gap-[8px] mb-[8px] md:mb-[12px] text-[11px] md:text-[12px]">
                  <span className="font-[600] text-gray-800">
                    {review.user_id.substring(0, 8)}
                  </span>
                  <span className="text-gray-500">
                    {new Date(review.created_at).toLocaleDateString('ko-KR')}
                  </span>
                </div>

                {/* Review title */}
                <h4 className="text-[13px] md:text-[14px] font-[600] text-gray-900 mb-[6px] md:mb-[8px] break-words">
                  {review.title}
                </h4>

                {/* Review content */}
                <p className="text-[12px] md:text-[13px] text-gray-700 mb-[8px] md:mb-[12px] leading-[1.5] break-words">
                  {review.content}
                </p>

                {/* Hashtags */}
                {hashtags.length > 0 && (
                  <div className="flex flex-wrap gap-[4px] md:gap-[6px] mb-[8px] md:mb-[12px]">
                    {hashtags.slice(0, 5).map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] md:text-[12px] text-gray-600 bg-gray-50 px-[6px] md:px-[8px] py-[2px] md:py-[4px] rounded-[3px] md:rounded-[4px] whitespace-nowrap"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Footer: Source and Helpful votes */}
                <div className="flex flex-wrap justify-between items-center gap-[8px] pt-[8px] md:pt-[12px] border-t border-gray-100">
                  <div className="flex gap-[4px] md:gap-[6px] flex-wrap">
                    <span className="text-[10px] md:text-[11px] bg-blue-50 text-blue-700 px-[4px] md:px-[6px] py-[2px] md:py-[3px] rounded-[2px] md:rounded-[3px] font-[500] whitespace-nowrap">
                      {review.source}
                    </span>
                    <span className="text-[10px] md:text-[11px] bg-gray-100 text-gray-700 px-[4px] md:px-[6px] py-[2px] md:py-[3px] rounded-[2px] md:rounded-[3px] font-[500] whitespace-nowrap">
                      {review.product_name}
                    </span>
                  </div>
                  <button className="text-[11px] md:text-[12px] text-gray-600 hover:text-gray-900 transition-colors whitespace-nowrap">
                    도움 0
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
