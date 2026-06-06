export default function StatusCard({ label, value, color }: { label: string, value: string[], color: string[] }) {
    return (
        <div className="card box-border w-[150px] p-[20px] bg-white rounded-[18px] inline-block">
            <span className="text-[12px] text-[#8493a8]">{label}</span>
            <div className="value">
                {value.map((v: string, i: number) => <span key={i} className={`text-[17px] font-[800]`} style={{ color: color[i] }}>{v}</span>)}
            </div>
        </div>
    )
}