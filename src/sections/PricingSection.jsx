import PricingCard from "../components/PricingCard";

const starterData = {
  title: "Starter",
  subtitle: "Revenue attribution for growing firms",
  price: "500",
  tagline:
    "Know which marketing channels produce signed cases — and which don't.",
  questionsLabel: "What Starter Answers",
  questions: [
    { icon: "🎯", text: "Is Google Ads actually producing signed cases?" },
    { icon: "💰", text: "Is SEO generating real revenue or just traffic?" },
    { icon: "⚖️", text: "How do my LSAs and Google Business Profile compare?" },
    { icon: "💲", text: "What's my true cost per signed case by channel?" },
    {
      icon: "🔍",
      text: "Which lead sources are producing signed cases — and which aren't?",
    },
  ],
  included: [
    "Single-location revenue attribution by channel (Ads, LSAs, SEO, GBP, referrals, AVOF)",
    "Native call tracking with up to 15 tracking numbers",
    "Native Intake Chat & Form tracking",
    "Google Ads visibility — see which campaigns produce signed cases",
    "Case & revenue tracking tied to signed clients",
    "Activity dashboard & full contact timeline",
    "1,000 included minutes per month",
  ],
  upgradeCta:
    "Upgrade to Growth to send revenue data back to Google Ads for smarter bidding and to support multiple locations.",
  cancellable: ["Tracking tool", "Chat widget", "Attribution spreadsheet"],
};

const growthData = {
  title: "Growth",
  subtitle: "Financial-grade attribution for serious spend",
  price: "1000",
  tagline: "Growth gives you precision in where to move dollars next.",
  questionsLabel: "What Growth Answers",
  questions: [
    { icon: "🏷️", text: "Which keywords actually generate signed cases?" },
    { icon: "📞", text: " Which ads attract qualified calls vs wasted leads?" },
    { icon: "📍", text: "Which zip codes or cities are burning budget?" },
    { icon: "⏰", text: "What times of day and devices convert best?" },
    { icon: "💵", text: "Where should dollars move within Google Ads?" },
    { icon: "📊", text: "How does performance differ across locations?" },
  ],
  included: [
    "Everything in Starter",
    "Multi-location attribution (GBP, LSA, Ads)",
    "Keyword-level Google Ads attribution",
    "Ad copy and asset performance insights",
    "Geographic and zip-code segmentation",
    "Time-of-day and device insights",
    "Network-level performance views",
    "Negative keyword opportunity insights",
    "Advanced finance exports (signed-case ledger, channel P&L)",
    "Priority support",
  ],
  cancellable: [
    "Everything in Starter",
    "Reporting spreadsheet",
    "Manual attribution process",
    "Quarterly argument about which channel performs the best",
  ],
};

export default function PricingSection() {
  return (
      <section className="py-20 px-6 bg-[#FFFFFF] min-h-screen">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 items-start">
          <PricingCard {...starterData} />
          <PricingCard {...growthData} highlighted />
        </div>

        <div
          className="mt-16 max-w-5xl h-40 mx-auto bg-[#F7F9FB] rounded-[14px] 
                flex flex-col justify-center items-center text-center px-6"
        >
          <p className="text-gray-700 font-semibold text-lg leading-snug">
            Most firms are already spending enough on marketing. The question is
          </p>
          <p className="mt-2 text-gray-700 font-semibold text-lg leading-snug">
            whether you can see what that spending actually produces.
          </p>
          <p className="text-gray-500 font-semibold text-lg mt-2">
            Starter gives you the answer. Growth gives you the playbook.
          </p>
        </div>
      </section>
  );
}
