import {
  ArrowUpRight,
  Braces,
  Globe2,
  LockKeyhole,
  MapPin,
  Music2,
  ScanLine,
  ShieldCheck,
} from "lucide-react";

export function ProjectVisual({ kind }: { kind: "linklens" | "personal" }) {
  if (kind === "linklens") {
    return (
      <div
        aria-hidden="true"
        className="project-art relative flex h-[224px] items-center justify-center overflow-hidden border-b bg-[#eef2f9] px-8 sm:h-[258px]"
      >
        <div className="dot-grid absolute inset-0 opacity-40" />
        <div className="relative w-full max-w-[360px] rotate-[-3deg] rounded-xl border border-white bg-white/90 p-5 shadow-[0_12px_40px_-20px_#5d729b] transition-transform duration-300 group-hover:rotate-0">
          <div className="mb-6 flex items-center gap-2 text-[13px] font-semibold text-[#293866]">
            <span className="flex size-7 items-center justify-center rounded-lg bg-[#e9edff]">
              <ScanLine className="size-4 text-primary" />
            </span>
            LinkLens
            <span className="ml-auto flex gap-1">
              <i className="size-1.5 rounded-full bg-[#d8ddea]" />
              <i className="size-1.5 rounded-full bg-[#d8ddea]" />
              <i className="size-1.5 rounded-full bg-[#d8ddea]" />
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-lg border bg-[#f9faff] px-3 py-3 font-mono text-[11px] sm:text-xs">
            <LockKeyhole className="size-3 shrink-0 text-[#8c96ae]" />
            <span>
              <span className="text-[#5265a5]">https://</span>
              <span className="font-semibold text-[#283b75]">example.com</span>
              <span className="text-[#63708a]">/hello</span>
            </span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center font-mono text-[9px] uppercase tracking-wider text-[#63708a]">
            <span className="border-t border-[#b8c5ee] pt-2">Protocol</span>
            <span className="border-t border-[#7c94e1] pt-2">Domain</span>
            <span className="border-t border-[#c4cddd] pt-2">Path</span>
          </div>
          <div className="mt-5 flex items-center gap-2 text-[10px] text-[#67738c]">
            <ShieldCheck className="size-3.5 text-primary" />
            Understand a link before you click.
          </div>
        </div>
        <span className="absolute bottom-4 left-5 font-mono text-[9px] uppercase tracking-[.15em] text-[#65728e]">
          01 / Link analysis
        </span>
      </div>
    );
  }
  return (
    <div
      aria-hidden="true"
      className="project-art relative flex h-[224px] items-center justify-center overflow-hidden border-b bg-[#edece7] px-8 sm:h-[258px]"
    >
      <div className="absolute -right-10 -top-20 size-72 rounded-full border border-[#dcded4]" />
      <div className="absolute -right-2 -top-12 size-56 rounded-full border border-[#dcded4]" />
      <div className="relative w-full max-w-[360px] rotate-[3deg] overflow-hidden rounded-xl border border-white/90 bg-[#fbfaf7] shadow-[0_12px_40px_-20px_#697463] transition-transform duration-300 group-hover:rotate-0">
        <div className="flex items-center justify-between border-b border-[#e7e7df] px-4 py-3">
          <span className="text-[11px] font-semibold tracking-tight">
            dann.my<span className="text-[#809378]"> ↗</span>
          </span>
          <div className="flex gap-2">
            <span className="h-1 w-6 rounded bg-[#dadfd5]" />
            <span className="h-1 w-4 rounded bg-[#dadfd5]" />
          </div>
        </div>
        <div className="grid grid-cols-[1fr_90px] gap-4 p-5">
          <div>
            <p className="font-mono text-[9px] text-[#626b5c]">
              A SPACE FOR THE THINGS I LIKE.
            </p>
            <p className="mt-3 text-[25px] font-medium leading-none tracking-[-.06em]">
              Hello, I’m Dan<span className="text-[#718d65]">.</span>
            </p>
            <div className="mt-4 flex gap-1.5">
              <span className="flex size-6 items-center justify-center rounded-md bg-[#e9ede4]">
                <Braces className="size-3 text-[#71816b]" />
              </span>
              <span className="flex size-6 items-center justify-center rounded-md bg-[#e9ede4]">
                <Music2 className="size-3 text-[#71816b]" />
              </span>
              <span className="flex size-6 items-center justify-center rounded-md bg-[#e9ede4]">
                <Globe2 className="size-3 text-[#71816b]" />
              </span>
            </div>
          </div>
          <div className="relative flex items-center justify-center overflow-hidden rounded-lg bg-[#e9ede4]">
            <Globe2
              strokeWidth={0.7}
              className="size-24 shrink-0 text-[#acbca2]"
            />
            <MapPin className="absolute size-5 text-[#647e57]" />
          </div>
        </div>
      </div>
      <span className="absolute bottom-4 left-5 font-mono text-[9px] uppercase tracking-[.15em] text-[#5c6554]">
        02 / My corner of the internet
      </span>
    </div>
  );
}

export function SecurityVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex aspect-square w-full max-w-[320px] items-center justify-center"
    >
      <div className="absolute size-[94%] rounded-full border border-[#dce1ee]" />
      <div className="absolute size-[69%] rounded-full border border-dashed border-[#cad3ea]" />
      <div className="absolute size-[43%] rounded-full border border-[#dce1ee]" />
      <svg
        viewBox="0 0 320 320"
        className="absolute inset-0 size-full fill-none stroke-[#c9d2e9]"
        strokeWidth="1"
      >
        <path d="M65 72 160 160 266 88M160 160 81 257M160 160 281 227" />
      </svg>
      <div className="relative flex size-[90px] rotate-[-7deg] items-center justify-center rounded-[24px] border border-white bg-white shadow-[0_12px_40px_-15px_#8f9dcb]">
        <ShieldCheck
          strokeWidth={1.2}
          className="size-11 rotate-[7deg] text-primary"
        />
      </div>
      <div className="absolute left-[13%] top-[16%] flex size-12 items-center justify-center rounded-xl border border-white bg-[#f9faff] shadow-sm">
        <Braces strokeWidth={1.5} className="size-5 text-[#5d6c9a]" />
      </div>
      <div className="absolute right-[9%] top-[22%] flex size-10 items-center justify-center rounded-xl border border-white bg-white shadow-sm">
        <LockKeyhole strokeWidth={1.5} className="size-4 text-[#5d6c9a]" />
      </div>
      <div className="absolute bottom-[11%] left-[19%] flex size-10 items-center justify-center rounded-xl border border-white bg-white shadow-sm">
        <Globe2 strokeWidth={1.5} className="size-4 text-[#5d6c9a]" />
      </div>
      <span className="absolute bottom-[24%] right-[8%] size-2 rounded-full bg-primary shadow-[0_0_0_5px_#e0e7ff]" />
      <span className="absolute left-[4%] top-[48%] size-1.5 rounded-full bg-[#adbde7]" />
      <ArrowUpRight className="absolute right-[22%] top-[6%] size-3 text-[#a1afce]" />
    </div>
  );
}
