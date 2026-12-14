export default function Header({ onHome }: { onHome: () => void }) {
  return (
    <header>
      <div className="flex h-[117px] items-center justify-between bg-[#5a7863] px-6">
        <button type="button" onClick={onHome} className="flex cursor-pointer items-center gap-2 text-[#ebf4dd]">
          <img src="/assets/logo-hanger.svg" alt="" className="h-[52px]" />
          <span className="text-[61px] leading-none" style={{ fontFamily: "'Instrument Serif', serif" }}>
            Asian Attire
          </span>
        </button>
        <div className="flex items-center gap-4">
          <button type="button" className="rounded-lg border border-[#767676] bg-[#ebf4dd] p-3 leading-none text-[#1e1e1e]">
            Sign-In
          </button>
          <img src="/assets/avatar.svg" alt="" className="size-10" />
        </div>
      </div>
      <div className="h-[22px] bg-[#3b4953]" />
    </header>
  );
}
