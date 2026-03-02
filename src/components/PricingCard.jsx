import { FaCheckCircle } from "react-icons/fa";

export default function PricingCard({
  title,
  subtitle,
  price,
  tagline,
  questions,
  questionsLabel,
  included,
  upgradeCta,
  cancellable,
  highlighted = false,
}) {
  return (
    <div
      className={`relative rounded-3xl p-8 flex flex-col ${
        highlighted
          ? "bg-linear-to-tr from-[#F4F7FF] to-[#6891FB] border border-blue-300 shadow-2xl shadow-blue-300/40 rounded-3xl p-8 backdrop-blur-sm"
          : "bg-[#F4F7FF] border border-white"
      }`}
    >
      {highlighted && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#DDE7FF] text-black text-xs font-semibold px-4 py-1 rounded-full shadow border border-gray-200 whitespace-nowrap">
          Most popular
        </div>
      )}

      {/* Header */}
      <h3 className="text-2xl font-bold text-[#000000]">{title}</h3>
      <p className="text-[#65758B] text-sm mt-1">{subtitle}</p>

      {/* Price */}
      <div className="mt-4 flex items-end gap-1">
        <span className="text-4xl font-bold text-[#000000]">${price}</span>
        <span className="text-[#707889] font-semibold text-2xl mb-1">/month</span>
      </div>
      <p className="text-xs text-[#65758B] mt-1">{tagline}</p>

      {/* Divider */}
      <hr className="my-6 border-gray-200" />

      {/* Questions */}
      <div className="mt-3">
        <p className="text-sm font-bold text-[#0F1729] tracking-wide mb-3">
          {questionsLabel}
        </p>
        <ul className="space-y-2">
          {questions.map((q, i) => (
            <li key={i} className="flex items-start gap-2 text-sm font-semibold text-[#1A243D]">
              <span className="mt-0.5 text-base leading-none">{q.icon}</span>
              <span>{q.text}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Divider */}
      <hr className="my-6 border-gray-200" />

      {/* What's included */}
      <div>
        <p className="text-sm font-semibold text-[#0F1729] tracking-wide mb-3">
          What's included:
        </p>
        <ul className="space-y-2">
          {included.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-[#1A243D]">
              <span className="text-blue-500 mt-0.5"><FaCheckCircle className="text-[#1A243D]" /></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Upgrade CTA (Starter only) */}
      {upgradeCta && (
        <div className="mt-2 bg-[#DDE7FF] border border-blue-100 rounded-2xl p-4 text-sm font-semibold text-[#343C47]">
          {upgradeCta}
        </div>
      )}

      {/* Divider */}
      <hr className="my-6 border-gray-200" />

      {/* What you can cancel */}
      {cancellable && cancellable.length > 0 && (
        <div className="mt-6">
          <p className="text-sm font-semibold text-[#0F1729] tracking-wide mb-3">
            What you can cancel:
          </p>
          <ul className="space-y-2">
            {cancellable.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-[#1A243D]">
                <span className="text-gray-400 mt-0.5"><FaCheckCircle className="text-[#1A243D]" /></span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* CTA Button */}
      <button
        className={`mt-8 w-full py-3 rounded-2xl font-semibold text-sm transition ${
          highlighted
            ? "bg-blue-600 text-white hover:bg-blue-700"
            : "bg-[#04001B] text-white hover:bg-gray-800"
        }`}
      >
        Start 14-day free trial →
      </button>
    </div>
  );
}
