"use client";

import { useEffect, useMemo, useState } from "react";
import type { Offering } from "@/data/offerings";
import { fmtMoney, fmtNum } from "@/lib/format";
import { projectedYieldOnCost } from "@/lib/calc";

type Props = {
  o: Offering;
  open: boolean;
  onClose: () => void;
};

type Step = "amount" | "confirm" | "success";

export default function InvestModal({ o, open, onClose }: Props) {
  const [step, setStep] = useState<Step>("amount");
  const [amount, setAmount] = useState<number>(o.minInvestment * 3);

  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => setStep("amount"), 200);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    if (open) window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [open, onClose]);

  const shares = Math.floor(amount / o.sharePrice);
  const finalAmount = shares * o.sharePrice;
  const projectedAnnual = shares * o.projectedDistribution;
  const yoc = projectedYieldOnCost(o);

  const presets = [o.minInvestment, o.minInvestment * 3, o.minInvestment * 10, o.minInvestment * 25];

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center p-4 animate-riseIn">
      <div className="absolute inset-0 bg-[rgba(0,0,0,0.75)] backdrop-blur-sm" onClick={onClose} />
      <div className="relative card w-full max-w-[520px] overflow-hidden">
        <div className="px-6 py-5 border-b border-white/[0.05] flex items-center justify-between">
          <div>
            <div className="label !mb-1">
              {step === "amount" ? "Invest" : step === "confirm" ? "Confirm & sign" : "Subscription complete"}
            </div>
            <div className="text-[14px] font-semibold">{o.sireName}</div>
          </div>
          <button onClick={onClose} className="w-8 h-8 grid place-items-center rounded-md hover:bg-white/5 text-muted text-xl leading-none">×</button>
        </div>

        {step === "amount" ? (
          <div className="p-6 space-y-5">
            <div>
              <label className="text-[11px] uppercase tracking-wider text-muted font-mono">Investment amount</label>
              <div className="mt-2 flex items-center gap-3 bg-white/[0.03] border border-white/[0.08] rounded-lg px-4 py-3">
                <span className="text-text/60 font-mono">$</span>
                <input
                  type="number"
                  value={amount}
                  onChange={e => setAmount(Math.max(0, Number(e.target.value) || 0))}
                  className="flex-1 bg-transparent outline-none text-[22px] num font-bold text-text"
                  min={o.minInvestment}
                  step={o.sharePrice}
                />
              </div>
              <div className="flex gap-2 mt-3 flex-wrap">
                {presets.map(p => (
                  <button key={p} onClick={() => setAmount(p)} className="chip hover:border-lime/40 transition-colors">
                    {fmtMoney(p, { compact: p >= 10_000 })}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 hairline pt-5">
              <Stat label="Shares" value={fmtNum(shares)} />
              <Stat label="Cost" value={fmtMoney(finalAmount)} />
              <Stat label="Est. annual dist." value={fmtMoney(projectedAnnual)} accent />
            </div>

            <div className="text-[12px] text-muted leading-relaxed hairline pt-5">
              By investing you agree to a <span className="text-text">{o.lockupMonths}-month lockup</span> from funding close. Distributions are paid quarterly. Projected annual yield on cost is <span className="text-lime">{yoc.toFixed(1)}%</span>.
            </div>

            <button
              onClick={() => setStep("confirm")}
              disabled={shares < 1}
              className="btn btn-primary w-full !py-3.5 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {shares < 1 ? `Minimum ${fmtMoney(o.minInvestment)}` : `Review ${fmtNum(shares)} shares · ${fmtMoney(finalAmount)}`}
            </button>
          </div>
        ) : step === "confirm" ? (
          <div className="p-6 space-y-5">
            <div className="card-soft p-4">
              <div className="flex justify-between text-[12px] font-mono py-1">
                <span className="text-muted">Offering</span>
                <span className="text-text">{o.sireName}</span>
              </div>
              <div className="flex justify-between text-[12px] font-mono py-1">
                <span className="text-muted">Shares</span>
                <span className="text-text">{fmtNum(shares)} @ {fmtMoney(o.sharePrice)}</span>
              </div>
              <div className="flex justify-between text-[12px] font-mono py-1">
                <span className="text-muted">Settlement</span>
                <span className="text-text">ACH pull · 2 business days</span>
              </div>
              <div className="flex justify-between text-[12px] font-mono py-1">
                <span className="text-muted">Custody</span>
                <span className="text-text">North Capital escrow</span>
              </div>
              <div className="hairline mt-2 pt-2 flex justify-between text-[14px] font-mono">
                <span className="text-text font-semibold">Total debit</span>
                <span className="text-lime font-semibold num">{fmtMoney(finalAmount)}</span>
              </div>
            </div>

            <div className="text-[11px] text-mute2 leading-relaxed">
              I have read the Form C filing, the risk factors, and the subscription agreement. I acknowledge that this is a Regulation Crowdfunding offering, that I may lose my entire investment, and that the lockup period is {o.lockupMonths} months.
            </div>

            <div className="flex gap-3">
              <button onClick={() => setStep("amount")} className="btn btn-ghost flex-1">Back</button>
              <button onClick={() => setStep("success")} className="btn btn-primary flex-1">Sign & submit</button>
            </div>
          </div>
        ) : (
          <div className="p-8 text-center">
            <div className="mx-auto w-14 h-14 rounded-full bg-lime/15 grid place-items-center mb-5">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M5 12l5 5L20 7" stroke="#abff02" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <h3 className="text-[20px] font-bold">You're in.</h3>
            <p className="text-[13px] text-muted mt-2 max-w-[360px] mx-auto leading-relaxed">
              Subscription for {fmtNum(shares)} shares of {o.sireName} submitted. We'll email confirmation once funds settle. First distribution: Q3 2026.
            </p>
            <button onClick={onClose} className="btn btn-primary mt-6">Back to offering</button>
            <div className="hairline mt-6 pt-4 text-[11px] text-mute2 font-mono">
              Demo transaction · No funds moved
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value, accent = false }: { label: string; value: string; accent?: boolean }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider text-muted font-mono">{label}</div>
      <div className={`num text-[15px] font-semibold mt-1 ${accent ? "text-lime" : "text-text"}`}>{value}</div>
    </div>
  );
}
