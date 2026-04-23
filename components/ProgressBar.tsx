type Props = {
  value: number;
  showPercent?: boolean;
  height?: number;
  label?: string;
  right?: string;
};

export default function ProgressBar({ value, showPercent = false, height = 8, label, right }: Props) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div>
      {(label || right) ? (
        <div className="flex justify-between text-[11px] text-muted font-mono mb-2">
          <span>{label}</span>
          <span className="text-text">{right}</span>
        </div>
      ) : null}
      <div className="bar-track" style={{ height }}>
        <div className="bar-fill" style={{ width: `${pct}%` }} />
      </div>
      {showPercent ? (
        <div className="text-[11px] text-muted font-mono mt-2">{pct.toFixed(1)}% funded</div>
      ) : null}
    </div>
  );
}
