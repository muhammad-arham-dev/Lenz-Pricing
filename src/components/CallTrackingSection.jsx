import CallTrackingBgImage from "../assets/CallTrackingBgImage.png";
import CallTrackingImage from "../assets/CallTrackingImage.png";

const trackingFeatures = [
  { id: 1, text: "Dynamic number pools by channel and campaign", icon: "https://img.icons8.com/?size=24&id=114828&format=png" },
  { id: 2, text: "Keyword, ad, and page-level attribution", icon: "https://img.icons8.com/?size=50&id=8322&format=png" },
  { id: 3, text: "Device and geographic source tracking", icon: "https://img.icons8.com/?size=48&id=tcaKcC4pgUCl&format=png" },
  { id: 4, text: "Call routing and recording", icon: "https://img.icons8.com/?size=80&id=O5FMpcmsyHsg&format=png" },
  { id: 5, text: "Transcription and intake capture", icon: "https://img.icons8.com/?size=80&id=112370&format=png" },
  { id: 6, text: "Direct linkage to signed cases", icon: "https://img.icons8.com/?size=80&id=jzjRzGDqewiB&format=png" },
];

export default function CallTrackingSection() {
  return (
    <section className="bg-white py-16 md:py-28 px-6 font-sans">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        {/* Mobile Heading (Hidden on Desktop) */}
        <div className="lg:hidden">
          <h2 className="text-[32px] font-bold text-[#171717] leading-[1.2] tracking-tight">
            Native Call Tracking Built For <br />
            Revenue, <span className="text-[#8987B2]">Not Just Recordings</span>
          </h2>
          <p className="mt-6 text-[#3B4872] text-lg font-normal">
            Most call tracking platforms stop at call volume.
          </p>
        </div>

        {/* Image Container (Shows 2nd on mobile, 1st on desktop) */}
        <div className="relative order-2 lg:order-1 flex justify-center">
          <div className="relative w-full max-w-150 aspect-square flex items-end justify-end rounded-4xl overflow-hidden group">
            <img
              src={CallTrackingBgImage}
              alt="Background Frame"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute w-[90%] h-full rounded-tl-2xl overflow-hidden shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] border-t border-l border-white/40 translate-y-6">
              <img
                src={CallTrackingImage}
                alt="Lenz Dashboard"
                className="w-full h-full object-cover object-top-left"
              />
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-linear-to-t from-[#E0E9FD] via-transparent to-transparent pointer-events-none" />
          </div>
        </div>

        {/* Feature List + Desktop Heading */}
        <div className="order-3 lg:order-2">
          {/* Desktop Heading (Hidden on Mobile) */}
          <div className="hidden lg:block">
            <h2 className="md:text-[44px] lg:font-semibold text-[#171717] leading-[1.2] tracking-tight">
              Native Call Tracking Built For <br />
              Revenue, <span className="text-[#8987B2]">Not Just Recordings</span>
            </h2>
            <p className="mt-6 text-[#3B4872] text-lg font-normal">
              Most call tracking platforms stop at call volume.
            </p>
          </div>

          <div className="mt-9">
            <h4 className="font-bold text-[#171717] text-xl mb-7">
              Lenz Tracks:
            </h4>
            <ul className="space-y-7">
              {trackingFeatures.map((feature) => (
                <li key={feature.id} className="flex items-center gap-5">
                  <div className="shrink-0 w-9 h-9 rounded-full bg-linear-to-br from-[#4678FB] to-[#2453D0] flex items-center justify-center shadow-lg shadow-[0_4px_20px_rgba(37, 84, 205, 0.33)]">
                    <img
                      src={feature.icon}
                      alt=""
                      className="w-5 h-5 brightness-0 invert"
                    />
                  </div>
                  <span className="text-[#1A243D] font-semibold text-[18px]">
                    {feature.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Banner Section */}
      <div className="max-w-7xl mx-auto relative overflow-hidden rounded-xl bg-linear-to-r from-[#FFFFFF] to-[#E2DBFF] py-12 px-6 mt-20">
        <p className="relative z-10 bg-[linear-gradient(180deg,#1A243D_0%,#C0C0C0_100%)] bg-clip-text text-transparent text-center font-semibold text-[20px] md:text-xl">
          Every inbound call is captured and tied to its marketing source -
          <br className="hidden md:block mt-2" />
          and the revenue that follows.
        </p>
      </div>
    </section>
  );
}