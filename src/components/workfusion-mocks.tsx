import type { ReactNode } from "react";

/** Drawings of WorkFusion screens with sample content, after the ones in the product guide. Decorative: the text beside each says the same. */

const frame = "rounded-3xl border border-line bg-white text-ink shadow-[0_24px_60px_-24px_rgba(11,21,48,0.5)]";
const label = "text-[13px] leading-[normal] text-muted";

function Sample({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <figure>
      <div aria-hidden>{children}</div>
      <figcaption className={`mt-3 text-[13px] leading-[1.5] ${dark ? "text-on-dark" : "text-muted"}`}>Drawing with sample content.</figcaption>
    </figure>
  );
}

function Ring({ size = 52 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 52 52" fill="none" strokeWidth="6" className="shrink-0 -rotate-90">
      <circle cx="26" cy="26" r="21" className="stroke-pill" />
      <circle cx="26" cy="26" r="21" pathLength="100" strokeDasharray="67 100" strokeLinecap="round" className="stroke-brand" />
    </svg>
  );
}

export function HomeMock() {
  return (
    <Sample dark>
      <div className={`${frame} p-4 sm:p-5`}>
        <p className="font-heading text-base font-bold">
          WorkFusion <span className="ml-1 font-sans text-[13px] font-medium text-muted">Home</span>
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="flex items-center gap-3 rounded-2xl border border-line p-3 max-sm:flex-col max-sm:items-start">
            <Ring />
            <div>
              <p className="font-heading text-lg font-bold">5h 40m</p>
              <p className={label}>worked today</p>
            </div>
          </div>
          <div className="flex flex-col justify-center rounded-2xl border border-line p-3">
            <p className="font-heading text-lg font-bold">14 days</p>
            <p className={label}>leave left</p>
            <p className="mt-1 text-[13px] font-semibold text-brand">CL 6 · SL 5 · PL 3</p>
          </div>
          <div className="col-span-2 rounded-2xl border border-line p-3">
            <p className={label}>Hours, last 7 days</p>
            <div className="mt-3 flex h-20 items-end gap-2">
              {[72, 82, 4, 4, 88, 80, 62].map((h, i) => (
                <span key={i} className={`flex-1 rounded-t-md ${h < 10 ? "bg-line" : "bg-[linear-gradient(180deg,var(--color-violet),var(--color-brand))]"}`} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Sample>
  );
}

function Switch({ name, on }: { name: string; on: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-line px-3.5 py-3 text-sm font-medium">
      {name}
      <span className={`flex h-[22px] w-10 shrink-0 items-center rounded-full p-[3px] ${on ? "justify-end bg-brand" : "bg-faint"}`}>
        <span className="size-4 rounded-full bg-white" />
      </span>
    </div>
  );
}

export function AccessMock() {
  return (
    <Sample>
      <div className={`${frame} p-5 sm:p-7`}>
        <p className="font-heading text-lg font-bold">Attendance</p>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          <Switch name="Attendance" on />
          <Switch name="Location" on />
          <Switch name="Location restriction" on />
          <Switch name="Face detection" on />
        </div>
        <p className="mt-5 font-heading text-lg font-bold">User access</p>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          <Switch name="Website access" on />
          <Switch name="App access" on={false} />
        </div>
        <div className="mt-5 flex flex-wrap gap-2 text-[13px] font-semibold text-brand">
          {["Shift: General 9:30 to 6:30", "Weekly off: Sat, Sun", "Leave approver: Team lead"].map((t) => (
            <span key={t} className="rounded-full bg-pill px-3 py-1.5">
              {t}
            </span>
          ))}
        </div>
      </div>
    </Sample>
  );
}

export function TimeMock() {
  return (
    <Sample>
      <div className={`${frame} p-5 sm:p-7`}>
        <p className="text-[13px] font-semibold text-brand">Quick entry</p>
        <p className="mt-2 rounded-xl border-2 border-brand px-4 py-3 text-[15px] font-medium">2h on WF-212 yesterday 3pm billable</p>
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          {[
            ["Task", "WF-212"],
            ["Day", "Yesterday"],
            ["Time", "3:00 to 5:00 PM"],
            ["Billing", "Billable"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl bg-surface px-4 py-3">
              <p className={label}>{k}</p>
              <p className="mt-1 text-[15px] font-semibold">{v}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2 text-[13px] font-semibold">
          {["15m", "30m", "1h", "2h", "4h", "8h"].map((t) => (
            <span key={t} className={`rounded-full border px-3 py-1.5 ${t === "2h" ? "border-brand bg-brand text-white" : "border-line"}`}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </Sample>
  );
}

export function PhoneMock() {
  return (
    <Sample>
      <div className="relative isolate flex justify-center overflow-hidden rounded-[28px] bg-navy px-6 pt-10">
        <span className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_20%_100%,rgba(46,75,255,0.55),transparent),radial-gradient(50%_60%_at_90%_10%,rgba(124,92,255,0.45),transparent)]" />
        <div className="w-full max-w-[270px] rounded-t-[36px] border-x-[7px] border-t-[7px] border-ink bg-surface p-4 pb-8 text-ink shadow-[0_0_0_1px_rgba(255,255,255,0.25)]">
          <p className="font-heading text-base font-bold">WorkFusion</p>
          <div className="mt-3 flex items-center gap-3 rounded-2xl bg-white p-3.5">
            <Ring size={44} />
            <div>
              <p className="text-[15px] font-bold">Checked in</p>
              <p className={label}>9:32 · Head office</p>
            </div>
          </div>
          <p className="bg-brand-gradient mt-2.5 rounded-xl py-3 text-center text-sm font-semibold text-white">Check out</p>
          {[
            ["Leave approved", "Fri 19 Dec · Casual leave"],
            ["New announcement", "Office closed on 25 Dec"],
          ].map(([t, b]) => (
            <div key={t} className="mt-2.5 rounded-2xl bg-white p-3.5">
              <p className="text-sm font-bold">{t}</p>
              <p className={`mt-1 ${label}`}>{b}</p>
            </div>
          ))}
        </div>
      </div>
    </Sample>
  );
}
