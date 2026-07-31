import { getEditionDateLine } from "@/lib/dates";

export default function HarborLine() {
  const dateLine = getEditionDateLine();

  return (
    <div className="bg-deep-water text-salt">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 font-mono text-[11px] sm:text-xs">
        <div className="flex items-center gap-2">
          <span className="text-brick" aria-hidden="true">
            &#9632;
          </span>
          <span>PROVIDENCE, RHODE ISLAND</span>
          <span className="hidden sm:inline text-sea-glass">/</span>
          <span className="hidden sm:inline">{dateLine}</span>
          <span className="hidden sm:inline text-sea-glass">/</span>
          <span className="hidden sm:inline">OCEAN STATE EDITION</span>
        </div>
        <div className="sm:hidden text-sea-glass">{dateLine} &middot; OCEAN STATE EDITION</div>
        <div className="text-sea-glass truncate">
          NEWPORT &bull; SOUTH COUNTY &bull; BLACKSTONE VALLEY &bull; BLOCK ISLAND
        </div>
      </div>
    </div>
  );
}
