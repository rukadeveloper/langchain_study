export default function MyChatBox({ value }: { value: string }) {
    return (
        <div className="my__chat__box self-end w-[200px] p-[12px] box-border text-[12px] text-white rounded-[5px_10px_10px_5px] bg-[#c98a52] shadow-sm">
            {value}
        </div>
    )
}