import Link from "next/link";

export default function Header() {
    return (
        <div id="header" className="pt-[30px] flex justify-between items-center">
            <Link href="/" className="flex items-center gap-[10px]">
                <div id="profile" className="w-[40px] h-[40px] rounded-full bg-[#c98a52] text-white flex justify-center items-center">
                    정
                </div>
                <span className="font-[600]">오늘 뭐먹지</span>
            </Link>
            <button className="text-[14px] text-[#7a5634] bg-transparent border border-[#7a5634] py-[10px] px-[16px] rounded-[26px] cursor-pointer hover:bg-white transition-all duration-500">
                비주얼 방향 보기
            </button>
        </div>
    )
}