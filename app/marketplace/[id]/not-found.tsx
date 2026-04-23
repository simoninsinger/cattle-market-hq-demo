import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-28 text-center">
      <div className="label !justify-center">Not found</div>
      <h1 className="text-[48px] font-extrabold tracking-tightest mt-2">
        That <span className="text-lime">sire</span> isn't listed.
      </h1>
      <p className="text-[14px] text-muted mt-4 max-w-[480px] mx-auto">The offering may have closed, been pulled by the breeder, or never existed. Try the full marketplace.</p>
      <Link href="/marketplace" className="btn btn-primary mt-8">Browse the marketplace</Link>
    </div>
  );
}
