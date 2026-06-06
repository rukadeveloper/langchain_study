import Header from "@/components/Header";
import Banner from "@/components/Banner";

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-[#f6eddf]">
      <div id="wrap" className="max-w-[1080px] mx-auto">
        <Header />
        <Banner />
      </div>
    </main>
  )
}
