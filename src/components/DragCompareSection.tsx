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
    <section
      id="compare"
      className="relative bg-[#07090C] border-t border-white/[0.08]"
      style={{ paddingBlock: 'var(--hm-sec-y)' }}
    >
      <div
        className="max-w-[1680px] mx-auto"
        style={{ paddingInline: 'var(--hm-gutter)' }}
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/[0.10]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#e27b47] mb-3">
              03. Drag-to-Compare Barrier Analysis
            </p>
            <h2
              className="font-light tracking-[-0.02em] text-white leading-[1.08]"
              style={{ fontSize: 'var(--h-title)' }}
            >
              {pair.headline}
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
                className={`px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.15em] border transition-colors whitespace-nowrap shrink-0 ${
                  activePairIdx === idx
                    ? 'border-[#d2551e] bg-[#d2551e]/15 text-white'
                    : 'border-white/[0.14] text-white/60 hover:border-white/35 hover:text-white'
                }`}
              >
                {item.tabLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Split Comparison Viewport */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Draggable Image Stage */}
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
              className="relative w-full aspect-[4/3] lg:h-full lg:min-h-[460px] overflow-hidden border border-white/[0.12] bg-[#0F1114] select-none touch-none cursor-ew-resize"
            >
              {/* Right Layer (Full Base) */}
              <img
                src={pair.imageRight}
                alt={pair.right.name}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                referrerPolicy="no-referrer"
              />

              {/* Left Layer (Clipped by Drag Position) */}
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

              {/* Subtle Bottom Readability Scrim */}
              <div
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07090C]/90 to-transparent pointer-events-none"
                aria-hidden="true"
              />

              {/* Left & Right Material Captions */}
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between pointer-events-none">
                <div className="max-w-[44%]">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#e27b47] block">
                    System A
                  </span>
                  <span className="text-[13px] md:text-[14px] text-white font-medium">
                    {pair.left.name}
                  </span>
                </div>
                <div className="max-w-[44%] text-right">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60 block">
                    System B
                  </span>
                  <span className="text-[13px] md:text-[14px] text-white font-medium">
                    {pair.right.name}
                  </span>
                </div>
              </div>

              {/* Draggable Vertical Hairline & Handle */}
              <div
                className="absolute inset-y-0 w-px bg-white/80 pointer-events-none"
                style={{ left: `${splitPercent}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-[#d2551e] border border-white/40 flex items-center justify-center text-white shadow-xl">
                  <MoveHorizontal className="w-4 h-4" strokeWidth={1.8} />
                </div>
              </div>
            </div>

            {/* Keyboard Accessible Range Slider */}
            <div className="mt-3 flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                Drag divider or slide to compare surface & weave
              </span>
              <input
                type="range"
                min={12}
                max={88}
                value={Math.round(splitPercent)}
                onChange={(e) => setSplitPercent(Number(e.target.value))}
                aria-label="Adjust comparison split position"
                className="w-36 accent-[#d2551e]"
              />
            </div>
          </div>

          {/* Right Technical Ledger */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            {[
              { side: 'System A', data: pair.left, accent: true },
              { side: 'System B', data: pair.right, accent: false },
            ].map(({ side, data, accent }) => (
              <div
                key={side}
                className="p-6 bg-[#0C0F14] border border-white/[0.10] flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.08] pb-4">
                    <div>
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.18em] ${
                          accent ? 'text-[#e27b47]' : 'text-white/50'
                        }`}
                      >
                        {side} · {data.subtitle}
                      </span>
                      <h3 className="text-[18px] font-normal text-white mt-1">
                        {data.name}
                      </h3>
                    </div>
                    <span className="font-mono text-[14px] text-white tabular-nums shrink-0">
                      {data.price}
                    </span>
                  </div>

                  <p className="mt-3.5 text-[13px] leading-[1.55] text-white/65">
                    {data.bestFor}
                  </p>

                  <dl className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3.5">
                    {data.metrics.map((m) => (
                      <div key={m.label} className="border-t border-white/[0.07] pt-2.5">
                        <dt className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-white/45">
                          {m.label}
                        </dt>
                        <dd className="mt-1 text-[12.5px] text-white/90 font-normal">
                          {m.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
