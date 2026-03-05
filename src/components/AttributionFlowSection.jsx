const flowData = [
  { id: 1, title: "Google Ads • SEO • LSA • AI/GPT" },
  { id: 2, title: "Call • Chat • Form" },
  { id: 3, title: "Intake & Case Review" },
  { id: 4, title: "Signed Case" },
  { id: 5, title: "Revenue Attribution" },
];

const AttributionFlowSection = () => {
  return (
    <section className="bg-white py-16 px-4 font-sans text-center">
      {/* Header Section */}
      <div className="max-w-4xl mx-auto mb-12">
        <h2 className="text-3xl md:text-5xl font-semibold text-slate-900 leading-tight">
          From Marketing Click To Signed
        </h2>
        <div className="flex items-center justify-center gap-3 mt-2 text-3xl md:text-5xl font-semibold">
          <span className="text-slate-900">Case</span>
          <div className="bg-linear-to-br from-[#0CD074] to-[#92EDC2] p-2 rounded-xl shadow-[0_0_20px_rgba(34,197,94,0.4)]">
            <img 
              src="https://img.icons8.com/ios-filled/50/ffffff/briefcase.png" 
              alt="Case Icon" 
              className="w-8 h-8 md:w-10 md:h-10"
            />
          </div>
          <span className="text-[#8987B2]">In One System.</span>
        </div>
        <p className="mt-6 text-[#303A51] text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          Marketing spend shouldn't live in one tool, intake in another, and revenue in a spreadsheet. 
          Lenz connects the full journey.
        </p>
      </div>

      {/* Process Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 max-w-6xl mx-auto mb-16">
        {flowData.map((item) => (
          <div 
            key={item.id} 
            className="bg-[#F7F9FB] border border-slate-50 rounded-3xl p-6 flex flex-col items-start text-left min-h-40 transition-transform hover:scale-[1.02]"
          >
            {/* The Badge Component */}
            <div className="relative flex items-center justify-center w-13 h-13 mb-6 rounded-full bg-linear-to-br from-[#1957FA] to-[#2453D0] shadow-md">
              <div className="flex items-center justify-center w-[75%] h-[75%] rounded-full bg-[linear-gradient(180deg,#6EA8FF_0%,#3C73E6_100%)] 
border-2 border-white/70">
                <span className="text-white text-2xl font-bold">{item.id}</span>
              </div>
              <div className="absolute inset-0 rounded-full bg-linear-to-tr from-transparent to-white/20 pointer-events-none"></div>
            </div>
            
            <h3 className="text-[#171717] font-semibold text-lg leading-snug pr-4">
              {item.title}
            </h3>
          </div>
        ))}
      </div>

      {/* Footer Banner */}
      <div className="max-w-6xl mx-auto relative overflow-hidden rounded-xl bg-[#F7F9FB] py-12 px-6">
        
        <p className="relative z-10 bg-[linear-gradient(180deg,#1A243D_0%,#C0C0C0_100%)] bg-clip-text text-transparent font-semibold text-lg md:text-xl">
          Every step tracked. Every outcome measurable.
        </p>
      </div>
    </section>
  );
};

export default AttributionFlowSection;