export default function WhySection() {
  return (
    <section className="px-6 py-24 bg-white">
      <div className="max-w-7xl mx-auto bg-[#F7F9FB] rounded-[40px] px-16 py-20">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          
          <div>
            <h2 className="text-5xl font-bold leading-tight text-slate-900">
              Why Lenz Isn't Priced{" "}
              <span className="text-[#8987B2]">
                Like Call Tracking Tools
              </span>
            </h2>

            <p className="mt-8 text-2xl font-semibold text-slate-800">
              Call tracking tools measure activity. Lenz measures outcomes.
            </p>

            <p className="mt-6 text-lg text-[#434C61] leading-relaxed max-w-xl">
              Revenue attribution at the signed-case level requires native call
              tracking, intake, CRM logic, locked historical data, and channel
              integrations working together as a single system of record. Firms
              that rely on marketing to grow choose Lenz because accuracy
              matters more than volume.
            </p>
          </div>

          <div className="bg-[#F65263] text-white rounded-[36px] p-8">
            <h3 className="text-3xl font-bold leading-snug">
              No Nickel-And-Diming.
              <br />
              No Games.
            </h3>

            <ul className="mt-10 space-y-6 text-lg">
              {[
                "No contracts required",
                "No per-seat pricing",
                "No retroactive data changes",
                "No paywalls around core attribution",
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-4">
                  <span className="w-7 h-7 flex items-center justify-center rounded-full bg-[#61030D] text-white text-sm font-bold">
                    ×
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}