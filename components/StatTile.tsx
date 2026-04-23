import { ReactNode } from "react";

type Props = {
  label: string;
  value: ReactNode;
  sub?: ReactNode;
  accent?: "lime" | "text";
  align?: "left" | "center";
  size?: "sm" | "md" | "lg";
};

export default function StatTile({ label, value, sub, accent = "lime", align = "center", size = "md" }: Props) {
  const sizeCls = size === "lg" ? "text-[36px]" : size === "sm" ? "text-[20px]" : "text-[28px] md:text-[30px]";
  const color = accent === "lime" ? "text-lime" : "text-text";
  const alignCls = align === "left" ? "text-left" : "text-center";

  return (
    <div className={`card p-6 ${alignCls}`}>
      <div className={`num font-bold ${sizeCls} ${color} leading-none`}>{value}</div>
      <div className="text-[10.5px] font-medium tracking-wider2 uppercase text-muted mt-2">{label}</div>
      {sub ? <div className="text-[12px] text-mute2 mt-1.5">{sub}</div> : null}
    </div>
  );
}
