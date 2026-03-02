import ReplaceCard from "../components/ReplaceCard";

export default function ReplaceSection() {
  return (
    <section className="py-28 px-6 bg-white">
      <div className="max-w-6xl mx-auto text-center">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
          What Firms Replace When They
          <br />
          Switch To Lenz
        </h2>

        {/* Subtitle */}
        <p className="mt-6 text-[#3B4872] max-w-3xl mx-auto">
          Most firms don't add Lenz on top of their stack. They replace tools
          that only solve part 
        </p >
        <p className="mt-1 text-[#3B4872] max-w-3xl mx-auto">
          of the problem. Most firms drop 2–4 tools
          (and their subscriptions) when switching.
          </p>

        {/* Cards */}
        <div className="mt-16 grid md:grid-cols-2 gap-12">
          <ReplaceCard
            variant="before"
            title="Disconnected Tools"
            subtitle="Conflicting Data + No Real ROI"
            items={[
              "Call Tracking",
              "Chat Software",
              "CRM Spreadsheets",
              "ROI Reports",
              "Agency Reports",
            ]}
          />

          <ReplaceCard
            variant="after"
            title="LENZ"
            subtitle="One Source Of Truth For Attribution, Intake, Tracking & Revenue"
            items={[
              "Attribution + Intake",
              "Native Call Tracking",
              "Unified CRM",
              "Revenue Reporting",
              "Channel Integrations",
            ]}
          />
        </div>

      </div>
    </section>
  );
}