import type { Offering } from "@/data/offerings";

const labelFor = (k: string) => {
  if (k === "cattleProof")     return { name: "CattleProof blockchain record",   detail: "Tokenized provenance, append-only" };
  if (k === "dnaOnFile")       return { name: "DNA on file",                     detail: "Collected + stored at GeneSeek" };
  if (k === "healthRecords")   return { name: "Health records",                  detail: "12-mo vet log, vaccinations current" };
  if (k === "parentVerified")  return { name: "Parent verified",                 detail: "Genomic parent confirmation (AAA/ASA)" };
  if (k === "insured")         return { name: "Mortality & fertility insurance", detail: "Full replacement value policy" };
  return { name: k, detail: "" };
};

export default function VerificationStack({ o }: { o: Offering }) {
  const v = o.verification;
  const items: Array<{ key: keyof typeof v; value: boolean; extra?: string }> = [
    { key: "cattleProof",    value: v.cattleProof },
    { key: "dnaOnFile",      value: v.dnaOnFile },
    { key: "parentVerified", value: v.parentVerified },
    { key: "healthRecords",  value: v.healthRecords },
    { key: "insured",        value: v.insured, extra: v.insurer },
  ];

  return (
    <div className="card">
      <div className="px-5 py-4 border-b border-white/[0.05] flex items-center justify-between">
        <div className="label !mb-0">Verification stack</div>
        <span className="chip !text-lime !border-lime/40">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" className="inline-block"><path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
          {items.filter(i => i.value).length}/{items.length} verified
        </span>
      </div>

      <ul className="divide-y divide-white/[0.05]">
        {items.map(({ key, value, extra }) => {
          const { name, detail } = labelFor(String(key));
          return (
            <li key={String(key)} className="flex items-start gap-4 px-5 py-3.5">
              <div className={`mt-0.5 w-4 h-4 rounded-full grid place-items-center shrink-0 ${value ? "bg-lime/20 text-lime" : "bg-white/5 text-mute2"}`}>
                {value ? (
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                ) : (
                  <span className="block w-1.5 h-1.5 rounded-full bg-current" />
                )}
              </div>
              <div className="flex-1">
                <div className="text-[13px] text-text font-medium">{name}</div>
                <div className="text-[11px] text-muted mt-0.5 font-mono">{detail}{extra ? ` · ${extra}` : ""}</div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="px-5 py-4 border-t border-white/[0.05] text-[11px] text-mute2 font-mono leading-relaxed">
        Appraisal · {v.appraiserName} · {v.appraiserCredential} · {v.appraisalDate}
      </div>
    </div>
  );
}
