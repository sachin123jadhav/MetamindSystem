"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import type { Reply } from "@/lib/ask-demo";
import { mainMenu, shortcuts, type Option } from "@/lib/ask-menu";
import { Icon } from "./ui";

type Message = { id: number; from: "you"; text: string } | { id: number; from: "demo"; reply: Reply };

const welcome: Reply = {
  text: "Hello! Choose a topic, or type your own question.",
  options: mainMenu,
};
const failed: Reply = { text: "Something went wrong while looking that up. Please try again." };
const first: Message[] = [{ id: 0, from: "demo", reply: welcome }];

const linkStyle = "inline-flex min-h-9 items-center rounded-full border border-brand/25 bg-white px-3.5 py-1.5 text-[13px] leading-[1.3] font-semibold text-brand transition-colors hover:bg-pill focus-visible:outline-brand!";
const roundButton = "flex size-10 cursor-pointer items-center justify-center rounded-full text-white transition-colors hover:bg-white/15";

/**
 * The Figma "Ask AI (fixed)" control as a demo: a working chat window with prepared answers from the site's own text
 * (src/lib/ask-demo.ts). No AI is connected, nothing typed leaves the browser, and the window says so.
 */
export function AskAiLauncher() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(first);
  const [draft, setDraft] = useState("");
  const [waiting, setWaiting] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const topic = useRef<string | undefined>(undefined);
  const nextId = useRef(1);
  /** Raised on restart, so an answer still on its way is dropped. */
  const round = useRef(0);
  /** Set when a button was pressed with the keyboard: focus moves on to the answer once it is shown. */
  const toReply = useRef(false);

  useEffect(() => {
    if (!open) return;
    // On phones, focusing the field would open the keyboard over the welcome text.
    (window.matchMedia("(min-width: 640px)").matches ? input.current : panel.current)?.focus({ preventScroll: true });
  }, [open]);

  // Bring the newest question to the top, so a long answer is read from its start. Scrolls the log only, never the page.
  useEffect(() => {
    const el = log.current;
    if (!el) return;
    const asked = [...el.querySelectorAll<HTMLElement>("[data-you]")].at(-1);
    el.scrollTop = asked ? asked.offsetTop - 16 : 0;
    if (waiting || !toReply.current) return;
    toReply.current = false;
    if (document.activeElement === el) [...el.querySelectorAll<HTMLElement>("[data-reply]")].at(-1)?.focus({ preventScroll: true });
  }, [open, messages, waiting]);

  const close = () => {
    setOpen(false);
    // The button is rendered again only after this update.
    requestAnimationFrame(() => launcher.current?.focus({ preventScroll: true }));
  };

  /** `title`: set when a button was pressed, to show that answer rather than match the words. */
  const send = async (question: string, title?: string) => {
    const text = question.trim();
    if (!text || waiting) return;
    const current = round.current;
    setMessages((m) => [...m, { id: nextId.current++, from: "you", text }]);
    setWaiting(true);
    const pause = new Promise((done) => setTimeout(done, 500));
    const reply = await import("@/lib/ask-demo").then(({ ask, open }) => (title ? open(title) : ask(text, topic.current))).catch(() => failed);
    await pause;
    if (current !== round.current) return;
    topic.current = reply.topic ?? topic.current;
    setMessages((m) => [...m, { id: nextId.current++, from: "demo", reply }]);
    setWaiting(false);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!draft.trim() || waiting) return;
    setDraft("");
    void send(draft);
  };
  /**
   * With a mouse, focus goes to the field, ready for typing (not on phones: the keyboard would open). With the keyboard it
   * goes to the new answer, so its buttons are the next Tab stop; not if the visitor has moved on meanwhile.
   */
  const pick = (e: MouseEvent, question: string, title?: string) => {
    if (waiting) return;
    const byKeyboard = e.detail === 0;
    const wait = byKeyboard ? log.current : window.matchMedia("(min-width: 640px)").matches ? input.current : panel.current;
    wait?.focus({ preventScroll: true });
    toReply.current = byKeyboard;
    void send(question, title);
  };
  const restart = () => {
    round.current++;
    topic.current = undefined;
    setMessages(first);
    setWaiting(false);
    setDraft("");
  };
  /** On phones the window covers the page, so make way for the page just opened. */
  const followed = () => {
    if (!window.matchMedia("(min-width: 640px)").matches) setOpen(false);
  };

  if (!open)
    return (
      <button
        ref={launcher}
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="fixed right-4 bottom-4 z-40 flex cursor-pointer items-center gap-2.5 rounded-[40px] border-[1.5px] border-transparent p-1.5 text-left shadow-[0_14px_36px_-4px_rgba(46,75,255,0.55)] transition-[translate] [background:linear-gradient(var(--color-ink),var(--color-ink))_padding-box,linear-gradient(90deg,var(--color-cyan),var(--color-violet))_border-box] hover:-translate-y-0.5 focus-visible:shadow-[0_0_0_4px_var(--color-navy)] motion-reduce:hover:translate-y-0 sm:py-2 sm:pr-[22px] sm:pl-2 lg:right-8 lg:bottom-5"
      >
        <Icon name="ask-ai-orb" size={56} className="rounded-full" />
        <span className="max-sm:sr-only">
          <span className="block text-[17px] leading-[normal] font-semibold text-white">Ask AI</span>
          <span className="block text-xs leading-[normal] text-white/75">Demo assistant</span>
        </span>
      </button>
    );

  const last = messages.at(-1);
  return (
    <div
      ref={panel}
      role="dialog"
      aria-label="Ask AI demo"
      tabIndex={-1}
      onKeyDown={(e) => e.key === "Escape" && close()}
      className="fixed inset-x-2 bottom-2 z-[45] flex h-[min(660px,100dvh-96px)] animate-rise flex-col overflow-hidden rounded-3xl bg-surface shadow-[0_0_0_1px_rgba(46,75,255,0.18),0_30px_80px_-12px_rgba(11,21,48,0.55)] outline-none! motion-reduce:animate-none sm:inset-x-auto sm:right-4 sm:bottom-4 sm:w-[410px] lg:right-8 lg:bottom-5"
    >
      <div className="flex items-center gap-3 bg-navy bg-[radial-gradient(70%_140%_at_100%_0%,rgba(124,92,255,0.5),transparent),radial-gradient(60%_140%_at_0%_100%,rgba(46,75,255,0.5),transparent)] py-3 pr-2.5 pl-4 text-white">
        <Icon name="ask-ai-orb" size={42} className="rounded-full" />
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 text-[17px] leading-[1.3] font-semibold">
            Ask AI <span className="rounded-full bg-white/20 px-2 py-0.5 text-[11px] leading-[1.4] font-bold">DEMO</span>
          </p>
          <p className="text-xs leading-[1.4] text-on-dark-soft">Metamind Systems assistant</p>
        </div>
        <button type="button" onClick={restart} aria-label="Start again" title="Start again" className={roundButton}>
          <svg aria-hidden width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 4v6h6M4.6 15a8 8 0 1 0 .9-7.6L4 10" />
          </svg>
        </button>
        <button type="button" onClick={close} aria-label="Close chat" title="Close chat" className={roundButton}>
          <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>

      {/* tabIndex: the conversation can be scrolled with the keyboard. */}
      <div ref={log} role="log" aria-label="Conversation" tabIndex={0} className="relative flex-1 overflow-y-auto overscroll-contain px-4 py-4 focus-visible:-outline-offset-2 focus-visible:outline-brand!">
        {messages.map((m) =>
          m.from === "you" ? (
            <p key={m.id} data-you className="bg-brand mb-3 ml-auto w-fit max-w-[85%] rounded-[18px_18px_4px_18px] px-4 py-2.5 text-[15px] leading-[1.5] font-medium break-words text-white">
              <span className="sr-only">You: </span>
              {m.text}
            </p>
          ) : (
            <div key={m.id} data-reply tabIndex={-1} className="mb-4 rounded-2xl focus-visible:outline-brand!">
              <div className="max-w-[92%] rounded-[18px_18px_18px_4px] border border-line bg-white px-4 py-3 text-[15px] leading-[1.55] text-ink">
                <span className="sr-only">Demo assistant: </span>
                {m.reply.title && (
                  <p className="mb-1 font-semibold">
                    {m.reply.topic === "hrms" && !m.reply.title.startsWith("WorkFusion") && <span className="text-brand">WorkFusion HRMS: </span>}
                    {m.reply.title}
                  </p>
                )}
                <p>{m.reply.text}</p>
                {m.reply.points && (
                  <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-4 marker:text-brand">
                    {m.reply.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
              </div>
              {m.reply.options && <Options name={m.reply.title ?? "Topics"} list={m.reply.options} busy={waiting} pick={pick} />}
              {m.reply.links && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {m.reply.links.map((l) =>
                    l.href.startsWith("/") ? (
                      <Link key={l.href} href={l.href} onClick={followed} className={linkStyle}>
                        {l.label}
                      </Link>
                    ) : (
                      <a key={l.href} href={l.href} className={linkStyle}>
                        {l.label}
                      </a>
                    ),
                  )}
                </div>
              )}
              {m === last && m.reply.next && (
                <div role="group" aria-label="Suggested questions" className="mt-3 flex flex-wrap gap-2">
                  {m.reply.next.map((q) => (
                    <button key={q} type="button" onClick={(e) => pick(e, q)} className="min-h-9 cursor-pointer rounded-full bg-pill px-3.5 py-1.5 text-left text-[13px] leading-[1.3] font-medium text-ink transition-colors hover:bg-line focus-visible:outline-brand!">
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ),
        )}
        {waiting && (
          <p className="flex w-fit gap-1.5 rounded-[18px_18px_18px_4px] border border-line bg-white px-4 py-4">
            <span className="sr-only">Finding an answer</span>
            {[0, 150, 300].map((d) => (
              <span key={d} aria-hidden className="size-2 animate-bounce rounded-full bg-brand motion-reduce:animate-none" style={{ animationDelay: `${d}ms` }} />
            ))}
          </p>
        )}
      </div>

      <form onSubmit={submit} className="border-t border-line bg-white px-3 pt-3 pb-2.5">
        {/* Not on the welcome, which already lists every topic. */}
        {messages.length > 1 && (
          <div role="group" aria-label="Topics" className="mb-2.5 flex justify-between gap-1 overflow-x-auto [scrollbar-width:none]">
            {shortcuts.map((o) => (
              <button key={o.label} type="button" aria-disabled={waiting} onClick={(e) => pick(e, o.label, o.open)} className="min-h-8 shrink-0 cursor-pointer rounded-full bg-pill px-1.5 text-xs focus-visible:-outline-offset-2 aria-disabled:cursor-default aria-disabled:opacity-60 leading-[1.3] font-semibold text-brand sm:px-2.5 transition-colors hover:bg-line focus-visible:outline-brand!">
                {o.label}
              </button>
            ))}
          </div>
        )}
        <div className="flex items-center gap-2">
          <label htmlFor="ask-ai-question" className="sr-only">
            Your question
          </label>
          <input
            ref={input}
            id="ask-ai-question"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            maxLength={300}
            autoComplete="off"
            enterKeyHint="send"
            placeholder="Type your question"
            className="h-12 min-w-0 flex-1 rounded-full border border-subtle bg-white px-4 text-base text-ink placeholder:text-subtle focus-visible:outline-brand!"
          />
          <button type="submit" aria-label="Send" title="Send" className="bg-brand-gradient flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full text-white focus-visible:outline-brand!">
            <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
        <p className="mt-2 text-center text-xs leading-[1.4] text-muted">Demo: prepared answers from this website. No AI is connected.</p>
      </form>
    </div>
  );
}

/** Topic buttons: two columns, or one when a button holds a whole question or description. They stay usable further up the conversation. */
function Options({ name, list, busy, pick }: { name: string; list: readonly Option[]; busy: boolean; pick: (e: MouseEvent, label: string, title: string) => void }) {
  const wide = list.length === 1 || list.some((o) => o.label.length > 50 || o.label.endsWith("?") || (o.note?.length ?? 0) > 40);
  return (
    <div role="group" aria-label={`Choose: ${name}`} className={`mt-2 grid gap-2 ${wide ? "grid-cols-1" : "grid-cols-2"}`}>
      {list.map((o) => (
        <button
          key={o.label}
          type="button"
          aria-disabled={busy}
          onClick={(e) => pick(e, o.label, o.open)}
          className="flex min-h-11 aria-disabled:cursor-default aria-disabled:opacity-60 cursor-pointer items-center justify-between gap-2 rounded-2xl border border-line bg-white px-3 py-2 text-left transition-colors hover:border-brand/40 hover:bg-pill focus-visible:outline-brand!"
        >
          <span className="min-w-0">
            <span className="block text-sm leading-[1.3] font-semibold break-words text-ink">{o.label}</span>
            {o.note && <span className="mt-0.5 block text-xs leading-[1.35] text-muted">{o.note}</span>}
          </span>
          <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-brand">
            <path d="m9 6 6 6-6 6" />
          </svg>
        </button>
      ))}
    </div>
  );
}
