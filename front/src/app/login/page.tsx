'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MdMailOutline } from 'react-icons/md';
import { IoLockClosedOutline } from 'react-icons/io5';
import { useAuth } from '@/hooks/useAuth';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { signIn, isLoading } = useAuth();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        try {
            await signIn(email, password);
        } catch (err: any) {
            setError(err.message || '로그인에 실패했습니다. 이메일과 비밀번호를 확인해주세요.');
        }
    };

    return (
        <div className="min-h-screen bg-white flex">
            {/* Left Section */}
            <div className="hidden lg:flex w-1/2 flex-col justify-between p-[60px] text-gray-800">
                <Link href="/login" className="flex items-center gap-[12px]">
                    <div className="w-[50px] h-[50px] bg-[#5b4fa9] rounded-[12px] text-white font-[800] flex justify-center items-center text-[24px]">
                        O
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[20px] font-[800]">OBJET</span>
                        <span className="text-[12px] text-gray-600">리뷰 인텔리전스</span>
                    </div>
                </Link>

                <div>
                    <h1 className="text-[40px] font-[800] leading-[1.3] mb-[16px]">
                        고객의 목소리를<br />
                        하나의 대시보드에서.
                    </h1>
                    <p className="text-[14px] text-gray-600 leading-[1.6]">
                        패션·뷰티 리뷰를 자동으로 토픽·감정 분석해<br />
                        CS·VOC 대응 우선순위를 알려드립니다.
                    </p>
                </div>

                <div className="flex gap-[40px]">
                    <div>
                        <span className="text-[28px] font-[800] text-gray-900">8,421</span>
                        <span className="block text-[12px] text-gray-600 mt-[4px]">주간 분석 리뷰</span>
                    </div>
                    <div>
                        <span className="text-[28px] font-[800] text-gray-900">10</span>
                        <span className="block text-[12px] text-gray-600 mt-[4px]">자동 추출 토픽</span>
                    </div>
                    <div>
                        <span className="text-[28px] font-[800] text-gray-900">92%</span>
                        <span className="block text-[12px] text-gray-600 mt-[4px]">CS 응답률</span>
                    </div>
                </div>
            </div>

            {/* Right Section - Login Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-[20px]">
                <div className="w-full max-w-[400px]">
                    <h2 className="text-[28px] font-[800] mb-[8px] text-gray-900">다시 오신 것을 환영합니다</h2>
                    <p className="text-[14px] text-gray-600 mb-[40px]">
                        계정에 로그인한 대시보드를 확인하세요.
                    </p>

                    <form onSubmit={handleLogin} className="space-y-[20px]">
                        {/* Error Message */}
                        {error && (
                            <div className="p-[12px] bg-red-50 border border-red-200 rounded-[8px]">
                                <p className="text-[13px] text-red-700">{error}</p>
                            </div>
                        )}

                        {/* Email Input */}
                        <div>
                            <label className="block text-[13px] font-[600] text-gray-900 mb-[8px]">
                                이메일
                            </label>
                            <div className="relative">
                                <MdMailOutline className="absolute left-[12px] top-[50%] transform -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="example@email.com"
                                    className="w-full pl-[40px] pr-[16px] py-[12px] border border-gray-200 rounded-[8px] text-[14px] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#5b4fa9] focus:border-transparent"
                                    required
                                />
                            </div>
                        </div>

                        {/* Password Input */}
                        <div>
                            <label className="block text-[13px] font-[600] text-gray-900 mb-[8px]">
                                비밀번호
                            </label>
                            <div className="relative">
                                <IoLockClosedOutline className="absolute left-[12px] top-[50%] transform -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="비밀번호 입력"
                                    className="w-full pl-[40px] pr-[16px] py-[12px] border border-gray-200 rounded-[8px] text-[14px] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#5b4fa9] focus:border-transparent"
                                    required
                                />
                            </div>
                        </div>

                        {/* Remember Me & Forgot Password */}
                        <div className="flex items-center justify-between">
                            <label className="flex items-center gap-[8px] cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                    className="w-[18px] h-[18px] rounded border-2 border-gray-300 text-[#5b4fa9] cursor-pointer accent-[#5b4fa9]"
                                />
                                <span className="text-[13px] text-gray-700">로그인 상태 유지</span>
                            </label>
                            <Link href="/forgot-password" className="text-[13px] text-[#5b4fa9] font-[600] hover:underline">
                                비밀번호 찾기
                            </Link>
                        </div>

                        {/* Login Button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="cursor-pointer w-full py-[12px] bg-[#5b4fa9] text-white font-[700] rounded-[8px] hover:bg-[#4a3d8a] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? '로그인 중...' : '로그인'}
                        </button>
                    </form>

                </div>
            </div>
        </div>
    );
}
