"use client";

import React, { useState } from "react";
import Link from "next/link";
import { IoMdHome } from "react-icons/io";
import { MdBarChart, MdOutlineSettingsEthernet } from "react-icons/md";
import { IoBookmark, IoAlarmSharp, IoSettingsSharp } from "react-icons/io5";
import { GoChevronUp, GoChevronDown } from "react-icons/go";
import { FaUserCircle } from "react-icons/fa";
import { BsFillAlarmFill } from "react-icons/bs";
import { MdLogout } from "react-icons/md";
import ReviewNavigation from "./ReviewNavigation";
import { useOutsideClick } from "@/hooks/useOutsideClick";
import { useAuth } from "@/hooks/useAuth";


interface Navigation {
    href: string;
    icon: React.ReactNode;
    label: string;
}

export default function ReviewHeader() {
    const [isLogoutSelectorOpen, setIsLogoutSelectorOpen] = useState<boolean>(false);
    const menuRef = useOutsideClick(() => setIsLogoutSelectorOpen(false));
    const { user, isLoading, signOut } = useAuth();

    const navigation: Navigation[] = [
        {
            href: "/reviews_parser",
            icon: <IoMdHome size={22} />,
            label: "대시보드"
        },
        {
            href: "/reviews_parser/chart_analysis",
            icon: <MdBarChart size={22} />,
            label: "추이 분석"
        },
        {
            href: "/reviews_parser/topic_keywords",
            icon: <IoBookmark size={22} />,
            label: "토픽 & 키워드"
        },
        {
            href: "/reviews_parser/reviews",
            icon: <MdOutlineSettingsEthernet size={22} />,
            label: "리뷰 관리"
        },
        {
            href: "/reviews_parser/voc_alarm",
            icon: <IoAlarmSharp size={22} />,
            label: "VOC 알림"
        }
    ]

    return (
        <header id="reviewHeader" className="hidden md:flex fixed left-0 top-0 w-[250px] h-screen bg-white border-r border-gray-100 py-[20px] box-border flex-col z-50">
            <Link href="/reviews_parser" className="flex items-center gap-[16px] mb-[30px] px-[20px]">
                <div id="reviewLogoProfile" className="w-[40px] h-[40px] bg-[#4f46e5] rounded-[10px] text-white font-[800] flex justify-center items-center">O</div>
                <div id="reviewLogoInfo" className="flex flex-col justify-center">
                    <span className="text-[16px] font-[800]">Object</span>
                    <span className="text-[12px] opacity-55">리뷰 인텔리전스</span>
                </div>
            </Link>
            <nav className="px-[20px]">
                {
                    navigation.map((nav: Navigation) => (<ReviewNavigation href={nav.href} icon={nav.icon} label={nav.label} key={nav.href} />))
                }
            </nav>
            <div ref={menuRef} id="headFooter" className=" h-[200px] absolute w-[90%] left-0 right-0 mx-auto bottom-0 border-t border-gray-200 py-[30px] box-border">
                <button id="setting" className="flex items-center gap-[16px] px-[10px]">
                    <IoSettingsSharp />
                    <span className="text-[14px]">설정</span>
                </button>
                <button id="manager" className="w-full relative mt-[20px] flex items-center gap-[8px] cursor-pointer px-[10px] box-border py-[10px] hover:bg-[#f8fafc] hover:rounded-[10px]" onClick={() => setIsLogoutSelectorOpen(true)}>
                    <div id="managerProfile" className="w-[40px] h-[40px] rounded-[10px] bg-[#f5f7fa] border border-gray-200 flex justify-center items-center text-[14px] font-[600]">CS</div>
                    <div id="managerInfo" className="flex flex-col justify-center">
                        <span className="text-[12px] text-left text-[#abaeb4]">{user?.email}</span>
                        <span className="text-[12px] text-left text-[#abaeb4]">Customer Service</span>
                    </div>
                    {isLogoutSelectorOpen ? <GoChevronUp size={16} className="absolute right-[10px]" /> : <GoChevronDown size={16} className="absolute right-[10px]" />}
                </button>
                {isLogoutSelectorOpen && (
                    <div id="logoutMenu" className="p-[10px] box-border absolute w-[calc(100%-20px)] bg-white shadow-lg bottom-[135px] rounded-[10px] border border-gray-200">
                        <div className="flex items-center gap-[12px] px-[12px] py-[10px] hover:bg-[#f8fafc] rounded-[6px] cursor-pointer">
                            <FaUserCircle size={18} className="text-[#64748b]" />
                            <span className="text-[14px] text-[#334155]">프로필 설정</span>
                        </div>
                        <div className="flex items-center gap-[12px] px-[12px] py-[10px] hover:bg-[#f8fafc] rounded-[6px] cursor-pointer">
                            <BsFillAlarmFill size={16} className="text-[#64748b]" />
                            <span className="text-[14px] text-[#334155]">알림 설정</span>
                        </div>
                        <button
                            onClick={() => signOut()}
                            className="w-full flex items-center gap-[12px] px-[12px] py-[10px] hover:bg-[#f8fafc] rounded-[6px] cursor-pointer border-t border-gray-100 mt-[8px] pt-[10px] bg-transparent border-none"
                        >
                            <MdLogout size={18} className="text-[#ef4444]" />
                            <span className="text-[14px] text-[#ef4444] font-[600]">로그아웃</span>
                        </button>
                    </div>
                )
                }
            </div>
        </header>
    )
}