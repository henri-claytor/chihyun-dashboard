import type { SignalStatus } from '../types/market';
import SignalDot from './SignalDot';

interface KpiCardProps {
  icon: string;
  title: string;
  value: string;
  subValue?: string;
  badge?: string;   // optional badge text (e.g. "第28分位")
  status: SignalStatus;
  description: string;
  className?: string;
}

export default function KpiCard({
  icon,
  title,
  value,
  subValue,
  badge,
  status,
  description,
  className = '',
}: KpiCardProps) {
  return (
    <div
      className={`rounded-2xl p-4 flex flex-col gap-2 ${className}`}
      style={{ backgroundColor: '#202020' }}
    >
      {/* Header row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl">{icon}</span>
          <span className="text-sm font-medium" style={{ color: '#A0A0A0' }}>{title}</span>
        </div>
        <SignalDot status={status} size="md" />
      </div>

      {/* Value */}
      <div className="flex flex-col gap-0.5">
        <span className="text-lg font-bold text-white leading-tight">{value}</span>
        {subValue && (
          <span className="text-sm" style={{ color: '#A0A0A0' }}>{subValue}</span>
        )}
        {badge && (
          <span
            className="text-xs px-2 py-0.5 rounded-full w-fit mt-0.5"
            style={{ backgroundColor: '#2a2a2a', color: '#A0A0A0' }}
          >
            {badge}
          </span>
        )}
      </div>

      {/* Description */}
      <p className="text-xs leading-relaxed mt-auto" style={{ color: '#707070' }}>
        {description}
      </p>
    </div>
  );
}
