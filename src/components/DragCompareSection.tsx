import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { COMPARISON_PAIRS } from '../data/products';

export function DragCompareSection() {
  const [activePairIdx, setActivePairIdx] = useState(0);
  const [splitPercent, setSplitPercent] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const pair = COMPARISON_PAIRS[activePairIdx];

  const updateFromClientX = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(12, Math.min(88, raw));
    setSplitPercent(clamped);
  };

  return (
    <section id="compare" className="brand-container py-16 md:py-20">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-9">
        <div>
          <p className="text-[12px] font-semibold text-[#457A16] mb-1.5">
            Side-by-Side Material Analysis
          </p>
          <h2 className="font-display text-[30px] md:text-[40px] font-bold tracking-[-0.025em] leading-[1.15] text-[#0B2A54]">
            Compare <span className="text-[#13417C]">clinical barriers</span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {COMPARISON_PAIRS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActivePairIdx(idx);
                setSplitPercent(50);
              }}
              className={`min-h-[38px] px-4 rounded-lg border text-[12px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activePairIdx === idx
                  ? 'border-[#13417C] bg-[#13417C] text-white'
                  : 'border-[#D8E3EE] bg-[#F6F9FC] text-[#354E6E] hover:border-[#13417C] hover:text-[#13417C]'
              }`}
            >
              {item.tabLabel}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Draggable Split Stage */}
        <div className="lg:col-span-7 flex flex-col">
          <div
            ref={containerRef}
            onPointerDown={(e) => {
              draggingRef.current = true;
              (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
              updateFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (!draggingRef.current) return;
              updateFromClientX(e.clientX);
            }}
            onPointerUp={() => {
              draggingRef.current = false;
            }}
            onPointerCancel={() => {
              draggingRef.current = false;
            }}
            className="relative w-full aspect-[4/3] lg:h-full lg:min-h-[440px] rounded-xl overflow-hidden border border-[#D8E3EE] bg-[#EDF3F8] select-none touch-none cursor-ew-resize"
          >
            <img
              src={pair.imageRight}
              alt={pair.right.name}
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              referrerPolicy="no-referrer"
            />

            <div
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
            >
              <img
                src={pair.imageLeft}
                alt={pair.left.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div
              className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B2A54]/92 to-transparent pointer-events-none"
              aria-hidden="true"
            />

            <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between pointer-events-none text-white">
              <div className="max-w-[44%]">
                <span className="text-[10.5px] font-bold text-[#A4DB5D] block">
                  Option A
                </span>
                <span className="font-display text-[15px] font-bold">
                  {pair.left.name}
                </span>
              </div>
              <div className="max-w-[44%] text-right">
                <span className="text-[10.5px] font-bold text-[#D7E6F5] block">
                  Option B
                </span>
                <span className="font-display text-[15px] font-bold">
                  {pair.right.name}
                </span>
              </div>
            </div>

            <div
              className="absolute inset-y-0 w-[2px] bg-white pointer-events-none"
              style={{ left: `${splitPercent}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#13417C] border-2 border-[#74B42F] flex items-center justify-center text-white shadow-lg">
                <MoveHorizontal className="w-4 h-4" strokeWidth={2} />
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between gap-4">
            <span className="text-[12px] text-[#536882]">
              Drag handle or slide to inspect barrier texture and finish
            </span>
            <input
              type="range"
              min={12}
              max={88}
              value={Math.round(splitPercent)}
              onChange={(e) => setSplitPercent(Number(e.target.value))}
              aria-label="Adjust comparison split"
              className="w-36 accent-[#13417C]"
            />
          </div>
        </div>

        {/* Right Side-by-Side Spec Cards */}
        <div className="lg:col-span-5 grid grid-cols-1 gap-4">
          {[
            { label: 'Option A', data: pair.left },
            { label: 'Option B', data: pair.right },
          ].map(({ label, data }) => (
            <div
              key={label}
              className="p-6 bg-[#F6F9FC] border border-[#D8E3EE] rounded-xl flex flex-col justify-between gap-4"
            >
              <div className="flex items-baseline justify-between gap-3 pb-3 border-b border-[#D8E3EE]">
                <div>
                  <span className="text-[11px] font-semibold text-[#457A16]">
                    {label} · {data.subtitle}
                  </span>
                  <h3 className="font-display text-[18px] font-bold text-[#0B2A54] mt-0.5">
                    {data.name}
                  </h3>
                </div>
                <span className="text-[14.5px] font-bold text-[#13417C] tabular-nums shrink-0">
                  {data.price}
                </span>
              </div>

              <p className="text-[13px] leading-[1.6] text-[#4B607A]">{data.bestFor}</p>

              <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
                {data.metrics.map((m) => (
                  <div key={m.label} className="border-t border-[#D8E3EE] pt-2">
                    <dt className="text-[10.5px] font-semibold text-[#536882]">
                      {m.label}
                    </dt>
                    <dd className="text-[12.5px] font-semibold text-[#0B2A54] mt-0.5">
                      {m.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
