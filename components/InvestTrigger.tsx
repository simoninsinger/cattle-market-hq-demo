"use client";

import { useState } from "react";
import type { Offering } from "@/data/offerings";
import LiquidityWidget from "./LiquidityWidget";
import InvestModal from "./InvestModal";

export default function InvestTrigger({ o }: { o: Offering }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <LiquidityWidget o={o} onInvest={() => setOpen(true)} />
      <InvestModal o={o} open={open} onClose={() => setOpen(false)} />
    </>
  );
}
