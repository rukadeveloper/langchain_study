import ReviewHeader from "@/components/ReviewHeader";

export default function ReviewsParserLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="layout flex">
            <ReviewHeader />
            {children}
        </div>
    )
}