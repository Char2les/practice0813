"use client";

import { useMemo, useState } from "react";

const historySeed = [42, 7, 99];

export default function HomePage() {
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);
  const [result, setResult] = useState<number | null>(null);
  const [history] = useState(historySeed);
  const [firing, setFiring] = useState(false);

  const range = useMemo(() => Math.max(max - min + 1, 1), [max, min]);

  const fire = () => {
    const next = Math.floor(Math.random() * range) + min;
    setResult(next);
    setFiring(true);
    window.setTimeout(() => setFiring(false), 420);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#131313] text-[#e5e2e1]">
      <div className="mx-auto flex min-h-screen w-full max-w-[780px] flex-col">
        <header className="relative flex items-center justify-between px-5 pt-4">
          <div className="absolute right-5 top-4 rounded-full border border-[#fcbc0c]/35 bg-[#1c1b1b]/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[#fcbc0c] shadow-[0_4px_0_0_#0e0e0e]">
            PREVIEW VERSION
          </div>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full text-[#ffb59d] transition-transform active:translate-y-0.5"
            aria-label="launch"
          >
            <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 0" }}>
              rocket_launch
            </span>
          </button>
          <h1 className="flex flex-col items-center justify-center font-['Plus_Jakarta_Sans',sans-serif] text-[clamp(2.4rem,7.2vw,4.3rem)] font-extrabold uppercase tracking-[-0.06em] leading-[0.82] text-[#ffb59d] text-center">
            <span>Cannon</span>
            <span>Blast</span>
          </h1>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full text-[#e1bfb5] transition-transform active:translate-y-0.5"
            aria-label="settings"
          >
            <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 0" }}>
              settings
            </span>
          </button>
        </header>

        <main className="relative flex flex-1 flex-col px-5 pb-0">
          <section className="relative flex flex-1 items-start justify-center pt-16">
            <div className="pointer-events-none absolute left-1/2 top-12 flex -translate-x-1/2 flex-col items-center opacity-100">
              <div
                className={[
                  "flex h-28 w-28 items-center justify-center rounded-full border-4 border-[#fcbc0c] bg-[#353535] shadow-[0_8px_0_0_#00000066]",
                  firing ? "scale-105" : ""
                ].join(" ")}
              >
                <div className="font-['Plus_Jakarta_Sans',sans-serif] text-[clamp(2.4rem,7vw,5rem)] font-extrabold leading-none text-[#fcbc0c]">
                  {result ?? 85}
                </div>
              </div>
              <div className="mt-4 font-['Be_Vietnam_Pro',sans-serif] text-[14px] font-bold uppercase tracking-[0.24em] text-[#ff6b35]">
                BOOM!
              </div>
            </div>

            <div className="relative mt-24 flex w-full max-w-[320px] flex-col items-center">
              <div
                className={[
                  "relative h-[170px] w-full",
                  firing ? "scale-[1.01]" : ""
                ].join(" ")}
              >
                <div className="absolute left-1/2 top-0 h-[110px] w-[54px] -translate-x-1/2 rotate-[15deg] origin-bottom rounded-t-[28px] border-2 border-[#393939] bg-[#353535] shadow-[0_4px_0_0_#0e0e0e]">
                  <div className="absolute -top-2 left-1/2 h-[20px] w-[46px] -translate-x-1/2 rounded-full bg-[#0e0e0e]" />
                  <div className="absolute top-[28px] h-2 w-full bg-[#ffb59d]/20" />
                  <div className="absolute top-[58px] h-2 w-full bg-[#ffb59d]/20" />
                </div>
                <div className="absolute bottom-0 left-1/2 flex h-[48px] w-[96px] -translate-x-1/2 items-center justify-center rounded-t-[16px] border-t-2 border-[#393939] bg-[#20201f] shadow-[0_6px_0_0_#000000]">
                  <div className="h-[24px] w-[24px] rounded-full bg-[#ffdea1] shadow-[inset_0_-2px_0_0_#c49100]" />
                </div>
              </div>

              <div className="mt-7 flex w-full items-center gap-3 rounded-[12px] border border-[#353535] bg-[#1c1b1b] p-3 shadow-[0_4px_0_0_#0e0e0e]">
                <RangeControl label="MIN" value={min} onDecrease={() => setMin((v) => Math.max(0, v - 1))} onIncrease={() => setMin((v) => v + 1)} />
                <div className="h-12 w-px bg-[#353535]" />
                <RangeControl label="MAX" value={max} onDecrease={() => setMax((v) => Math.max(min, v - 1))} onIncrease={() => setMax((v) => v + 1)} />
              </div>
            </div>
          </section>

          <section className="fixed bottom-0 left-0 right-0 z-40 px-5 pb-6 pt-12">
            <div className="mx-auto flex w-full max-w-[780px] flex-col items-center">
              <button
                type="button"
                onClick={fire}
                className="mb-7 flex h-32 w-32 items-center justify-center rounded-full border-4 border-[#ff8c61] bg-[#ff6b35] text-[#5f1900] shadow-[0_8px_0_0_#832600] transition-all duration-100 active:translate-y-2 active:shadow-[0_0_0_0_#832600]"
              >
                <span className="font-['Plus_Jakarta_Sans',sans-serif] text-[1.75rem] font-extrabold tracking-[0.12em]">
                  FIRE
                </span>
              </button>

              <div className="hide-scrollbar flex w-full max-w-md items-center gap-3 overflow-x-auto px-4 pb-4">
                {history.map((item, index) => (
                  <div
                    key={`${item}-${index}`}
                    className={[
                      "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-[#353535] bg-[#2a2a2a]",
                      index === 0 ? "opacity-50" : index === 1 ? "opacity-60" : "opacity-80"
                    ].join(" ")}
                  >
                    <span className="font-['Be_Vietnam_Pro',sans-serif] text-[14px] font-bold text-[#fcbc0c]">
                      {item}
                    </span>
                  </div>
                ))}
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-dashed border-[#353535] opacity-30" />
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-dashed border-[#353535] opacity-30" />
              </div>
            </div>
          </section>

          <p className="fixed bottom-3 left-1/2 z-40 -translate-x-1/2 rounded-full border border-[#353535] bg-[#131313]/92 px-3 py-1 text-[10px] font-medium tracking-[0.18em] text-[#a98a80] shadow-[0_4px_0_0_#000000]">
            This version is deployed from feature/preview-practice.
          </p>
        </main>
      </div>
    </main>
  );
}

function RangeControl({
  label,
  value,
  onDecrease,
  onIncrease
}: {
  label: string;
  value: number;
  onDecrease: () => void;
  onIncrease: () => void;
}) {
  return (
    <div className="flex w-full flex-col items-center">
      <span className="mb-1 font-['Be_Vietnam_Pro',sans-serif] text-[14px] font-bold uppercase tracking-[0.05em] text-[#a98a80]">
        {label}
      </span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onDecrease}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#353535] text-[#ffb59d] transition-colors hover:bg-[#393939]"
          aria-label={`${label} decrease`}
        >
          <span className="material-symbols-outlined text-[16px]">remove</span>
        </button>
        <span className="w-12 text-center font-['Plus_Jakarta_Sans',sans-serif] text-[24px] font-bold leading-8 text-[#e5e2e1]">
          {value}
        </span>
        <button
          type="button"
          onClick={onIncrease}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#353535] text-[#ffb59d] transition-colors hover:bg-[#393939]"
          aria-label={`${label} increase`}
        >
          <span className="material-symbols-outlined text-[16px]">add</span>
        </button>
      </div>
    </div>
  );
}
