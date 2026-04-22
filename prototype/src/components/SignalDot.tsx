import type { SignalStatus } from '../types/market';

interface SignalDotProps {
  status: SignalStatus;
  size?: 'sm' | 'md' | 'lg';
}

const COLOR_MAP: Record<SignalStatus, string> = {
  green:  '#22c55e', // green-500
  yellow: '#eab308', // yellow-500
  red:    '#ef4444', // red-500
};

const SIZE_MAP = {
  sm: 8,
  md: 10,
  lg: 12,
};

export default function SignalDot({ status, size = 'md' }: SignalDotProps) {
  const px = SIZE_MAP[size];
  return (
    <span
      style={{
        display: 'inline-block',
        width: px,
        height: px,
        borderRadius: '50%',
        backgroundColor: COLOR_MAP[status],
        flexShrink: 0,
        boxShadow: `0 0 6px ${COLOR_MAP[status]}88`,
      }}
      aria-label={status}
    />
  );
}
