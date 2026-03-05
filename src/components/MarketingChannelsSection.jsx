import React from 'react';

const MarketingChannelsSection = () => {
  return (
    <div className="bg-white font-sans text-slate-900">
      
      {/* SECTION 1: Case Management Integrations */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-[#020817] rounded-[2.5rem] py-16 px-8 text-center overflow-hidden relative">
          <div className="relative z-10 max-w-4xl mx-auto">
            <h3 className="text-[#CCFF00] text-lg font-bold tracking-wide mb-3">
              Integrates With Your Case
            </h3>
            <h2 className="text-white text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
              Management Software
            </h2>
            <p className="text-slate-400 text-sm md:text-base mb-12">
              Lenz integrates with most Case Management Software.
            </p>

            {/* Logo Grid */}
            <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
              <div className="bg-white rounded-xl w-36 h-16 md:w-48 md:h-24 flex items-center justify-center p-4 shadow-lg">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Clio_logo.svg/1200px-Clio_logo.svg.png" alt="Clio" className="max-h-8 md:max-h-10 grayscale hover:grayscale-0 transition-all" />
              </div>
              <div className="bg-white rounded-xl w-36 h-16 md:w-48 md:h-24 flex items-center justify-center p-4 shadow-lg">
                <img src="https://www.practicepanther.com/wp-content/uploads/2021/08/PracticePanther-Logo-Horizontal-Color.png" alt="PracticePanther" className="max-h-8 md:max-h-10 grayscale hover:grayscale-0 transition-all" />
              </div>
              <div className="bg-white rounded-xl w-36 h-16 md:w-48 md:h-24 flex items-center justify-center p-4 shadow-lg">
                <img src="https://www.mycase.com/wp-content/uploads/2021/04/mycase-logo.png" alt="MyCase" className="max-h-6 md:max-h-8 grayscale hover:grayscale-0 transition-all" />
              </div>
              <div className="bg-white rounded-xl w-full md:w-[48%] h-16 md:h-20 flex items-center justify-center gap-3 p-4 shadow-lg">
                 <span className="text-xl">⚙️</span>
                 <span className="text-slate-800 font-bold text-sm">Other Legal CRMs</span>
              </div>
              <div className="bg-white rounded-xl w-full md:w-[48%] h-16 md:h-20 flex items-center justify-center gap-3 p-4 shadow-lg">
                 <span className="text-xl">🔗</span>
                 <span className="text-slate-800 font-bold text-sm">Custom Workflows via Webhooks</span>
              </div>
            </div>

            <p className="text-slate-300 font-bold text-lg mt-12 px-4">
              Signed cases and revenue sync directly into Lenz's attribution layer.
              <span className="block text-slate-500 font-medium text-sm mt-2">You don't change your workflow. You gain visibility into it.</span>
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: Why Lenz Is Different (Comparison) */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-black text-center mb-16 tracking-tight">Why Lenz Is Different</h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Competitor Card */}
          <div className="relative border border-slate-100 rounded-[2.5rem] p-10 bg-white shadow-sm overflow-hidden">
             <div className="absolute -top-10 -right-10 w-48 h-48 bg-red-100/30 rounded-full blur-3xl" />
             <span className="text-[10px] font-black tracking-[0.2em] text-slate-400 uppercase">Not just another...</span>
             <ul className="mt-10 space-y-6">
                {["A call recording tool", "A lead counter", "A vanity dashboard", "A spreadsheet workaround", "A marketing agency"].map((item, i) => (
                  <li key={i} className="flex items-center gap-4">
                    <div className="w-6 h-6 rounded-full bg-red-50 flex items-center justify-center text-red-400 text-xs font-bold">✕</div>
                    <span className="text-slate-500 font-medium">{item}</span>
                  </li>
                ))}
             </ul>
          </div>

          {/* Lenz Success Card */}
          <div className="relative border-2 border-blue-50 rounded-[2.5rem] p-10 bg-[#F1F6FF] shadow-xl overflow-hidden">
             <div className="absolute -top-10 -right-10 w-48 h-48 bg-blue-300/20 rounded-full blur-3xl" />
             <h4 className="text-2xl font-black tracking-tighter">LENZ</h4>
             <ul className="mt-10 space-y-6">
                {[
                  "Lenz is the revenue layer law firm marketing has been missing.",
                  "Lenz connects marketing investment to actual business outcomes.",
                  "Lenz isn't a one-time audit.",
                  "Lenz is ongoing clarity."
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="mt-1 w-6 h-6 rounded-full bg-[#0066FF] flex items-center justify-center text-white text-[10px] flex-shrink-0">✓</div>
                    <span className="text-slate-800 font-bold leading-tight">{item}</span>
                  </li>
                ))}
             </ul>
             <button className="w-full mt-12 bg-[#0066FF] text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors">
               Start 14-day free trial <span className="text-xl">›</span>
             </button>
          </div>
        </div>
      </section>

      {/* SECTION 3: Built For Firms (Value Prop & Funnel) */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#1a1a1a] leading-tight mb-4">
            Built For Firms That Care <br />
            About <span className="text-[#8B8EAF]">Signed Cases</span>
          </h2>
          <p className="font-bold text-slate-900 mb-8">Lenz is Designed For:</p>
          <ul className="space-y-6">
            {[
              { text: "Law firms spending $5K-$100K+ per month on marketing", icon: "https://img.icons8.com/ios-glyphs/30/0066FF/filled-circle.png" },
              { text: "Firms reallocating serious budget", icon: "https://img.icons8.com/ios-glyphs/30/0066FF/money-bag.png" },
              { text: "Agencies who need proof of ROI", icon: "https://img.icons8.com/ios-glyphs/30/0066FF/combo-chart.png" },
              { text: "Managing partners who want financial clarity", icon: "https://img.icons8.com/ios-glyphs/30/0066FF/checked-user-male.png" }
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <img src={item.icon} className="w-4 h-4" alt="icon" />
                </div>
                <span className="text-slate-700 font-semibold">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Funnel Illustration Placeholder */}
        <div className="bg-gradient-to-br from-[#F8F9FC] to-[#F1F4FF] rounded-[2.5rem] p-12 relative overflow-hidden flex justify-center border border-slate-100 shadow-sm">
           {/* Replace this div with your actual Funnel Image Asset */}
           <div className="relative z-10 w-full max-w-xs flex flex-col items-center">
              <div className="w-full h-64 bg-white/50 backdrop-blur-sm rounded-3xl flex flex-col items-center justify-center border-2 border-white">
                 <div className="w-16 h-16 bg-red-500 rounded-full mb-4 shadow-lg flex items-center justify-center text-white font-bold">B</div>
                 <div className="w-48 h-12 bg-[#22C55E] rounded-full shadow-lg flex items-center justify-center gap-2 text-white font-bold">
                    <img src="https://img.icons8.com/ios-filled/50/ffffff/briefcase.png" className="w-5 h-5" alt="" />
                    Signed Cases
                 </div>
              </div>
           </div>
           {/* Background Dots Pattern */}
           <div className="absolute inset-0 opacity-[0.03] grid grid-cols-6 gap-4 p-8 pointer-events-none">
              {[...Array(24)].map((_, i) => <div key={i} className="w-10 h-10 rounded-full bg-slate-900" />)}
           </div>
        </div>
      </section>

      {/* Footer Banner */}
      <div className="max-w-6xl mx-auto mb-20 relative overflow-hidden rounded-[2rem] bg-[#F8F9FC] py-10 px-8 text-center border border-slate-50">
        <p className="relative z-10 text-[#64748B] font-bold text-xl md:text-2xl leading-relaxed">
          If you care about signed cases and revenue — <br />
          not just leads - Lenz is built for you.
        </p>
      </div>

    </div>
  );
};

export default MarketingChannelsSection;