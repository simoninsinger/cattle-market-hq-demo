import { ReactNode } from "react";

type Props = {
  label: string;
  title: ReactNode;
  desc?: ReactNode;
  right?: ReactNode;
};

export default function SectionHead({ label, title, desc, right }: Props) {
  return (
    <div className="flex items-end justify-between gap-6 mb-8">
      <div>
        <div className="label">{label}</div>
        <h2 className="h-display text-balance">{title}</h2>
        {desc ? <p className="desc mt-3">{desc}</p> : null}
      </div>
      {right ? <div className="hidden md:block">{right}</div> : null}
    </div>
  );
}
