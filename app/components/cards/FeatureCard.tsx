interface FeatureCardProps {
  icon: string;
  title: string;
  subtitle: string;
}

export default function FeatureCard({
  icon,
  title,
  subtitle,
}: FeatureCardProps) {
  return (
    <div className="flex items-center gap-4 bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
      <div className="text-primary flex items-center justify-center rounded-lg bg-primary/10 size-10">
        <span className="material-symbols-outlined">{icon}</span>
      </div>
      <div className="flex-1">
        <p className="text-[#0c1d14] text-base font-semibold">{title}</p>
        <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
      </div>
      <span className="material-symbols-outlined text-gray-300">
        chevron_right
      </span>
    </div>
  );
}
