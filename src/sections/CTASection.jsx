export default function CTASection() {
  return (
    <section className="px-6 pb-24">
      <div
        className="max-w-6xl mx-auto rounded-3xl p-16 text-center text-white shadow-2xl"
        style={{
          background: "linear-gradient(to right, #071F5F, #4678FB)",
        }}
      >
        <h2 className="text-4xl font-semibold leading-tight">
          See Where Your Signed Cases
          <br />
          Actually Come From
        </h2>

        <p className="mt-5 text-white/80 text-lg">
          Start tracking real revenue, not just clicks
        </p>

        <button className="mt-10 bg-white text-[#294EB2] px-10 py-4 rounded-full font-semibold shadow-lg hover:bg-gray-100 transition">
          Start 14-day free trial 
          
        </button>

        <p className="mt-4 text-sm text-white/60">
          Cancel anytime during trial 
        </p>
      </div>
    </section>
  );
}