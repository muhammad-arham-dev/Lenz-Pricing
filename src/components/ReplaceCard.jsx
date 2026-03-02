import { IoClose, IoCheckmark } from "react-icons/io5";

export default function ReplaceCard({
  title,
  subtitle,
  items,
  variant,
}) {
  const isAfter = variant === "after";

  return (
    <div
      className={`relative rounded-4xl p-10 text-left border
      ${
        isAfter
          ? "bg-linear-to-tr from-[#e7efff] to-[#8CABFC] border-[#7aa2ff]"
          : "bg-white border-gray-200"
      }`}
    >
      {/* Badge */}
      <div
        className={`absolute top-10 right-6 text-medium font-semibold px-4 py-1 rounded-full text-white
        ${isAfter ? "bg-green-500" : "bg-red-500"}`}
      >
        {isAfter ? "After" : "Before"}
      </div>

      {/* Title */}
      <h3 className="text-4xl font-bold text-gray-900">{title}</h3>
      <p className="mt-2 text-gray-600 font-semibold text-medium max-w-md">{subtitle}</p>

      {/* Items */}
      <ul className="mt-8 space-y-4">
        {items.map((item, index) => (
          <li
            key={index}
            className="flex items-center gap-4 bg-[#F4F7FF] rounded-xl px-5 py-4"
          >
            <span
              className={`flex items-center justify-center w-6 h-6 rounded-full text-sm
              ${
                isAfter
                  ? "bg-blue-200 text-blue-700"
                  : "bg-gray-300 text-gray-600"
              }`}
            >
              {isAfter ? <IoCheckmark /> : <IoClose />}
            </span>

            <span className="font-medium text-gray-800">
              {item}
            </span>
          </li>
        ))}
      </ul>

      {/* Bottom Tags for Before Card */}
      {!isAfter && (
        <div className="flex flex-wrap gap-3 mt-22 text-xs">
          <span className="bg-white px-4 py-2 rounded-full border border-[#CDD2DA] text-gray-600">
            Multiple subscriptions
          </span>
          <span className="bg-white px-4 py-2 rounded-full border border-[#CDD2DA]  text-gray-600">
            Conflicting data
          </span>
          <span className="bg-white px-4 py-2 rounded-full border border-[#CDD2DA] text-gray-600">
            No real ROI
          </span>
        </div>
      )}

      {/* CTA for After Card */}
      {isAfter && (
        <button className="mt-10 w-full py-4 rounded-full font-semibold text-white
          bg-linear-to-r from-blue-600 to-blue-500
          shadow-[0_12px_30px_rgba(37,99,235,0.4)]
          hover:scale-[1.02] transition">
          Start 14-day free trial →
        </button>
      )}
    </div>
  );
}