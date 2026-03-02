export default function FeatureItem({ text }) {
  return (
    <li className="flex items-start gap-2 text-sm text-slate-700">
      <span className="text-green-500 mt-1">✔</span>
      <span>{text}</span>
    </li>
  );
}