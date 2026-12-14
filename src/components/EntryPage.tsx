import { useState } from "react";
import { entries, lorem } from "../data";
import { ArrowIcon, StarButton } from "./Icons";

export default function EntryPage({ id, fav, toggleFav, onBack }: { id: number; fav: boolean; toggleFav: () => void; onBack: () => void }) {
  const entry = entries[id];
  const [idx, setIdx] = useState(0);
  const n = entry.images.length;
  const [color, label] = entry.images[idx].split("|");

  return (
    <div className="min-h-[calc(100dvh-139px)] bg-[#ebf4dd]">
      <div className="mx-auto min-h-[calc(100dvh-139px)] max-w-[1125px] bg-white px-6 pb-16 pt-12 sm:px-[92px]">
        <div className="flex items-center justify-between">
          <button type="button" onClick={onBack} className="flex cursor-pointer items-center gap-2 rounded-lg border border-[#3b4953] px-3 py-2 leading-none text-[#3b4953]">
            <ArrowIcon dir="left" size={18} /> Back
          </button>
          <StarButton active={fav} onClick={toggleFav} />
        </div>
        <div className="mt-4 flex flex-col gap-6 md:block">
          <div className="w-full md:float-right md:ml-8 md:w-[491px]">
            <div className="flex h-[300px] items-center justify-center text-lg text-black md:h-[440px]" style={{ background: color }}>{label}</div>
            <div className="flex h-[129px] items-center justify-between bg-[#90ab8b] px-[90px] max-sm:px-8">
              <button type="button" aria-label="Previous image" onClick={() => setIdx((idx - 1 + n) % n)} className="cursor-pointer"><ArrowIcon dir="left" /></button>
              <span className="text-[42px] text-[#3b4953]">{idx + 1}</span>
              <button type="button" aria-label="Next image" onClick={() => setIdx((idx + 1) % n)} className="cursor-pointer"><ArrowIcon dir="right" /></button>
            </div>
          </div>
          <h1 className="mb-4 text-[28px] text-[#3b4953]">{entry.name} <span className="text-lg">· {entry.country}</span></h1>
          <div className="space-y-4 text-lg text-black">
            {[0, 1, 2, 3, 4].map((k) => <p key={k}>{lorem}</p>)}
          </div>
        </div>
        <section className="clear-both mt-16 grid gap-8 bg-[#ebf4dd] p-12 text-[#3b4953] md:grid-cols-2">
          <div className="flex items-center justify-between md:col-span-2 md:px-24"><h2 className="text-[42px]">Quiz</h2><span className="text-[39px]">1/1</span></div>
          <p className="text-[29px]">[Test Question] Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras vel?</p>
          <div className="flex flex-col gap-2 text-2xl text-[#1e1e1e]">
            {[1, 2, 3, 4].map((o) => (
              <label key={o} className="flex items-center gap-4"><input type="checkbox" className="size-6" />Option {o}</label>
            ))}
          </div>
          <div className="md:col-span-2 flex justify-center">
            <button type="button" className="flex items-center gap-2 rounded-lg border border-[#90ab8b] bg-[#3b4953] p-3 leading-none text-[#f5f5f5]">Submit <span>→</span></button>
          </div>
        </section>
      </div>
    </div>
  );
}
