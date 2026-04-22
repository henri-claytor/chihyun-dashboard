import type { SignalStatus } from '../types/market';

interface CompositeSignalCardProps {
  signal: SignalStatus;
  greenCount: number;
  total: number;
}

const SIGNAL_CONFIG: Record<SignalStatus, { emoji: string; label: string; color: string; bg: string }> = {
  green:  { emoji: '🟢', label: '多頭',  color: '#22c55e', bg: '#0d2e1a' },
  yellow: { emoji: '🟡', label: '觀望',  color: '#eab308', bg: '#2e2a0a' },
  red:    { emoji: '🔴', label: '空頭',  color: '#ef4444', bg: '#2e0d0d' },
};

export default function CompositeSignalCard({ signal, greenCount, total }: CompositeSignalCardProps) {
  const cfg = SIGNAL_CONFIG[signal];

  return (
    <div
      className="rounded-2xl p-5 flex flex-col items-center gap-2"
      style={{ backgroundColor: cfg.bg, border: `1px solid ${cfg.color}33` }}
    >
      <span className="text-5xl">{cfg.emoji}</span>
      <span className="text-2xl font-bold" style={{ color: cfg.color }}>
        {cfg.label}
      </span>
      <span className="text-sm" style={{ color: '#A0A0A0' }}>
        {greenCount}/{total} 指標看多
      </span>
    </div>
  );
}
