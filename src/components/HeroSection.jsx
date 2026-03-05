 import dashboardImg from "../assets/dashboard.png";
import { TbApps } from "react-icons/tb";
import { IoMdTrendingUp } from "react-icons/io";
import { PiPresentationChartLight } from "react-icons/pi";
import { RiArchiveStackLine } from "react-icons/ri";
import { IoChatbubbleOutline } from "react-icons/io5";

export default function HeroSection() {
  return (
    <section className="bg-[#FFFFFF] px-4 sm:px-6 pt-6 pb-24">
      {/* Rounded Main Container */}
      <div className="max-w-350 mx-auto bg-linear-to-b from-[#eef1f9] to-[#f8f9fc] rounded-[28px] px-6 sm:px-12 pt-8 pb-20 relative overflow-hidden">
        
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(circle_at_1px_1px,#000_1px,transparent_0)] bg-size-[40px_40px]"></div>

        {/* HERO CONTENT */}
        <div className="text-center mt-16 relative z-10">
          <h2 className="text-[36px] sm:text-[48px] md:text-[64px] font-bold leading-[1.1] tracking-tight text-[#171717] max-w-5xl mx-auto">
            The Revenue Attribution Platform
            <br />
            Built For Law Firms
          </h2>

          <p className="mt-6 text-[#3B4872] text-lg max-w-3xl mx-auto leading-relaxed">
            Native call tracking, Lead Concierge chat & forms, and revenue attribution —
          </p>
            <p className="mt-1 text-[#3B4872] text-lg max-w-3xl mx-auto leading-relaxed">
            built into one unified platform. Lenz connects every inbound lead to its marketing
          </p>
            <p className="mt-1 text-[#3B4872] text-lg max-w-3xl mx-auto leading-relaxed">
            source and eventual case outcome, so you can measure true cost per case and
          </p>
            <p className="mt-1 text-[#3B4872] text-lg max-w-3xl mx-auto leading-relaxed">
            revenue with confidence.
          </p>

          {/* CTA */}
          <div className="mt-10">
            <button className="inline-flex items-center gap-3 bg-black text-white px-8 py-4 rounded-full text-base font-medium shadow-xl hover:opacity-90 transition border-2">
              Start 14-day free trial
            </button>
          </div>
        </div>

        {/* TOP NAV PILLS */}
        <div className="mt-14 flex justify-center relative z-10">
          <div className="bg-white rounded-full px-6 py-2 flex items-center gap-7 text-sm">
            <span className="flex items-center gap-1 bg-blue-600 text-white px-4 py-1.5 rounded-full">
              <TbApps /> Home
            </span>
            <span className="flex items-center gap-1 text-gray-600"><IoMdTrendingUp /> Activity</span>
            <span className="flex items-center gap-1 text-gray-600"><PiPresentationChartLight /> Acquisition</span>
            <span className="flex items-center gap-1 text-gray-600"><RiArchiveStackLine /> CRM</span>
            <span className="flex items-center gap-1 text-gray-600"><IoChatbubbleOutline /> Chat</span>
          </div>
        </div>

        {/* DASHBOARD IMAGE */}
        <div className="mt-12 relative z-10 flex justify-center">
          <div className="relative w-full max-w-6xl">
            
            {/* Blue Glow Border Effect */}
            <div className="absolute -inset-2 bg-linear-to-r from-blue-400 to-blue-600 rounded-[28px] blur-xl opacity-30"></div>

            <img
              src={dashboardImg}
              alt="Dashboard Preview"
              className="relative rounded-[28px] shadow-2xl w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}