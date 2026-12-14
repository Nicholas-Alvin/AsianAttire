import { useState } from "react";
import { entries } from "../data";
import { StarButton } from "./Icons";

const occasions = ["Wedding", "Festival", "Daily"];
const countries = ["Bangladesh","Bhutan","Brunei","Cambodia","China","India","Indonesia","Kazakhstan","Kyrgyzstan","Laos","Lebanon","Malaysia","Maldives","Mongolia","Myanmar","Nepal","Pakistan","Philippines","Singapore","S Korea","Sri Lanka","Taiwan","Tajikistan","Thailand","Timor Leste","Uzbekistan","Vietnam"];

function Check({ label }: { label: string }) {
  return (
    <label className="flex items-center gap-3 text-base text-[#1e1e1e]">
      <input type="checkbox" className="size-4 rounded border-[#757575]" />
      {label}
    </label>
  );
}

export default function MainPage({ favs, toggleFav, onOpen }: { favs: Set<number>; toggleFav: (id: number) => void; onOpen: (id: number) => void }) {
  const [tab, setTab] = useState<"browse" | "favs">("browse");
  const [collapsed, setCollapsed] = useState(false);
  const shown = tab === "browse" ? entries : entries.filter((e) => favs.has(e.id));

  return (
    <div className="flex min-h-[calc(100dvh-139px)]"> 
      {!collapsed && (
        <aside className="sticky top-0 max-h-dvh w-[269px] shrink-0 self-start overflow-y-auto bg-[#d9d9d9] p-[17px] pb-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-[192px] items-center justify-between rounded-[28px] bg-[#ebf4dd] pl-5 pr-2">
              <input placeholder="Search" className="w-full bg-transparent text-[#49454f] outline-none placeholder:text-[#49454f]" />
              <img src="/assets/search.svg" alt="" className="size-6" />
            </div>
            <button type="button" aria-label="Collapse sidebar" onClick={() => setCollapsed(true)} className="cursor-pointer">◀</button>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-4 gap-y-[13px]">
            {occasions.map((o) => <Check key={o} label={o} />)}
          </div>
          <div className="mt-12 grid grid-cols-2 gap-x-3 gap-y-4">
            {countries.map((c) => <Check key={c} label={c} />)}
          </div>
        </aside>
      )}
      <main className="flex-1 p-8"> 
        {collapsed && (
          <button type="button" onClick={() => setCollapsed(false)} className="mb-4 cursor-pointer text-sm underline">Show filters</button>
        )}
        <div className="flex gap-4"> 
          <button type="button" onClick={() => setTab("browse")} className={`rounded-lg border p-3 leading-none ${tab === "browse" ? "border-[#2c2c2c] bg-[#3b4953] text-[#f5f5f5]" : "border-[#b3b3b3] bg-[#d9d9d9] text-[#b3b3b3]"}`}>Browse</button>
          <button type="button" onClick={() => setTab("favs")} className={`rounded-lg border p-3 leading-none ${tab === "favs" ? "border-[#2c2c2c] bg-[#3b4953] text-[#f5f5f5]" : "border-[#b3b3b3] bg-[#d9d9d9] text-[#b3b3b3]"}`}>Favourites</button>
        </div>
        {shown.length === 0 && <p className="mt-10 text-[#3b4953]">No favourites yet. Press the star on an entry to add one.</p>}
        <div className="mt-8 grid max-w-[1065px] grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-x-8 gap-y-[39px]">
          {shown.map((e) => (
            <div key={e.id} role="button" tabIndex={0} onClick={() => onOpen(e.id)} onKeyDown={(k) => k.key === "Enter" && onOpen(e.id)} className="flex aspect-[333/224] cursor-pointer flex-col overflow-hidden rounded-lg bg-[#ebf4dd]">
              <div className="flex flex-1 items-center justify-center bg-[#d9d9d9] text-xs text-black">PlaceHolder Image</div>
              <div className="flex items-center justify-between px-[11px] py-2 text-[#3b4953]">
                <div>
                  <p className="text-lg leading-tight">{e.name}</p>
                  <p className="text-sm">{e.country}</p>
                </div>
                <StarButton active={favs.has(e.id)} onClick={(ev) => { ev.stopPropagation(); toggleFav(e.id); }} />
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
