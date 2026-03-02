import { ImBin } from "react-icons/im";

export default function KeywordSection() {
  return (
    <section className="bg-white py-32 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-28 items-center">
        
        {/* LEFT SIDE */}
        <div className="rounded-[44px] p-16 bg-linear-to-br from-[#efe7e4] via-[#f3dede] to-[#e4e1f3]">
          
          {/* Inner Card */}
          <div className="rounded-[36px] border-[3px] border-[#f2a7ae] 
                        bg-linear-to-r from-[#FFFFFF] to-[#FEA7A7] 
                        p-12 shadow-[0_25px_50px_rgba(0,0,0,0.15)]">
            
            {/* Top Section */}
            <div className="flex items-center gap-4">
              <div>
                <h3 className="flex items-center gap-2 text-4xl font-bold text-[#1f2937]">
                  <ImBin className="text-[32px] text-[#F65263]" />
                  $72,000
                </h3>
                <p className="text-sm font-bold tracking-[0.2em] text-[#707889] mt-3 mx-11">
                  WASTED PER YEAR
                </p>
              </div>
            </div>

            {/* Stat Rows */}
            <div className="mt-10 space-y-6">
              
              <div className="bg-white/90 backdrop-blur rounded-2xl px-6 py-5 flex justify-between items-center shadow-md">
                <span className="text-[#5E6678] font-medium">
                  Monthly Ad Spend
                </span>
                <span className="font-bold text-lg text-[#1A243D]">
                  $20,000/mo
                </span>
              </div>

              <div className="bg-white/90 backdrop-blur rounded-2xl px-6 py-5 flex justify-between items-center shadow-md">
                <span className="text-[#303A51] font-semibold">
                  Zero-case Keywords (30%)
                </span>
                <span className="font-bold text-lg text-[#9C0B1A]">
                  $6,000/mo
                </span>
              </div>

            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div>
          <h2 className="text-4xl font-bold leading-tight">
            <span className="text-[#1a1a1a]">
              A Single Keyword Can Quietly
            </span>
            <br />
            <span className="text-[#8987B2]">
              Cost Six Figures Per Year
            </span>
          </h2>

          <p className="mt-8 text-lg text-[#2f3e63] leading-relaxed">
            Most firms evaluate performance based on leads, clicks, or cost per
            lead. The real risk hides one step later – at the signed-case level.
          </p>

          <p className="mt-6 text-lg text-[#2f3e63] leading-relaxed">
            A firm spending $20,000 per month on Google Ads with just 30% of
            spend going to keywords that never generate signed cases is exposed
            to $72,000 per year in wasted budget. Without revenue attribution,
            this loss is invisible.
          </p>

          <p className="mt-10 text-xl font-semibold text-[#1A243D] leading-relaxed">
            Lenz shows you exactly which keywords sign cases and which ones just
            burn budget — so you can cut the $72,000 mistake before it repeats.
          </p>
        </div>

      </div>
    </section>
  );
}