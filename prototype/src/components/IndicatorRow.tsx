import type { SignalStatus } from '../types/market';
import SignalDot from './SignalDot';

interface IndicatorRowProps {
  icon: string;
  label: string;
  status: SignalStatus;
  detail?: string;
}

export default function IndicatorRow({ icon, label, status, detail }: IndicatorRowProps) {
  return (
    <div className="flex items-center justify-between py-1">
      <div className="flex items-center gap-2">
        <span className="text-sm">{icon}</span>
        <span className="text-xs" style={{ color: '#A0A0A0' }}>{label}</span>
        {detail && (
          <span className="text-xs" style={{ color: '#707070' }}>{detail}</span>
        )}
      </div>
      <SignalDot status={status} size="sm" />
    </div>
  );
}
