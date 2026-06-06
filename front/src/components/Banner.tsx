"use client";

import { useRouter } from "next/navigation";
import Frame from "./Frame";
import MyChatBox from "./MyChatBox";
import OppositeChatBox from "./OppositeChatBox";
import { IoMdArrowForward } from "react-icons/io";

export default function Banner() {
    const router = useRouter();

    return (
        <div id="banner" className="pt-[60px] flex flex-row-reverse items-center justify-between">
            <Frame showInput={false}>
                <div className="mockup__ex self-start w-full">
                    <div className="chat__body pt-[26px] flex flex-col gap-[20px]">
                        <OppositeChatBox value={"안녕~ 어서 와요^^ 오늘은 뭐가 드시고 싶어요? 냉장고에 뭐가 있는지 말해줄래요?"} />
                        <MyChatBox value={"계란이랑 대파 식은 밥 있어요"} />
                        <OppositeChatBox value={"오~ 그럼 딱이네요. 후딱 되는 계란파볶음밥 어때요? 3분이면 돼요!"} />
                    </div>
                </div>
            </Frame>
            <div id="bannerText">
                <div id="botInfo" className="w-[185px] py-[12px] rounded-[26px] bg-[#fbf6ec] text-[14px] text-[#7a5634] flex justify-center items-center gap-[10px] before:content-[''] before:block before:w-[8px] before:h-[8px] before:rounded-full before:bg-[#8ab33a]">
                    다정한 동네 셰프 챗봇
                </div>
                <div id="botText">
                    <p className="text-[48px] mt-[16px] mb-[22px] font-[800] leading-[1.3]">
                        냉장고 사정 다 아는 <br />
                        <span className="text-[#b0703c]">정이 이모</span>가 <br />
                        오늘 메뉴 정해줄게요
                    </p>
                    <p className="text-[18px] text-[#7a5634] mb-[22px]">
                        요리가 처음이라도 괜찮아요. 가진 재료만 말하면 <br />
                        실패 없는 레시피를, 옆집 이모처럼 다정하게 알려드려요.
                    </p>
                    <button className="flex justify-center gap-[10px] items-center bg-[#c98a52] rounded-[26px] text-white px-[20px] cursor-pointer py-[16px]" onClick={() => router.push('/foods')}>
                        <span>이모랑 요리 시작하기</span>
                        <IoMdArrowForward />
                    </button>
                </div>
            </div>
        </div>
    )
}