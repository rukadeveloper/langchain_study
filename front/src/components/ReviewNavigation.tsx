"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

export default function ReviewNavigation({ href, icon, label }: { href: string, icon: React.ReactNode, label: string }) {
    const nvg = usePathname()

    return (
        <Link href={href} className={`flex items-center w-full px-[10px] py-[10px] gap-[16px] ${nvg === href ? "bg-[#ebe9fc] rounded-[10px] text-[#4f46e5] font-[700]" : ""}`}>
            {icon}
            <span className="text-[14px] font-[400]">{label}</span>
        </Link>
    )
}