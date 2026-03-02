import { IoEllipse } from "react-icons/io5";

export default function HeroSection() {
  return (
    <section className="text-center py-24 px-6 bg-[liner-to-b from-slate-50 to-slate-100]">
      <div className="max-w-7xl mx-auto bg-[#F7F9FB] rounded-[40px] px-16 py-20">
      <h1 className="text-5xl md:text-6xl font-bold leading-tight max-w-4xl mx-auto">
        Pricing Built Around Revenue Clarity -{" "}
        <span className="text-[#8987B2]">Not Lead Volume</span>
      </h1>

      <p className="mt-6 text-lg text-[#3B4872] max-w-2xl mx-auto">
        Lenz is the system of record for marketing-attributed cases and revenue.
        Built for law firms that want budget confidence, not guesswork.
      </p>

        <div className="mt-12 flex justify-center">
          <div
            className="flex items-center gap-2 p-2 rounded-full
            bg-white
            shadow-[inset_0_2px_8px_rgba(0,0,0,0.08)]
            border border-white/40"
          >
            <button
              className="px-8 py-2.5 rounded-full
              bg-linear-to-b from-[#727272] to-[#282828]
              text-white text-sm font-medium
              shadow-md"
            >
              Monthly
            </button>

            <button
              className="px-6 py-2.5 rounded-full
              text-sm font-medium text-[#68685B]
              flex items-center gap-2"
            >
              Yearly
              <span
                className="flex items-center gap-1 text-xs px-3 py-1 rounded-full
                bg-[#E6FCA5] text-[#1A243D] font-semibold"
              >
                <IoEllipse className="text-[8px] text-[#88B602]" />
                Save 10%
              </span>
            </button>
      </div>
      </div>
      </div>
    </section>
  );
}