"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { contact, faqs, interests, nextSteps, routes } from "@/content/site";
import { contactEndpoint } from "@/lib/flags";
import { Icon, SectionChip, SplitHeading } from "./ui";

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  return (
    <ul className="flex flex-col gap-2.5">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        const btn = `${base}-q${i}`;
        const panel = `${base}-a${i}`;
        return (
          <li
            key={f.q}
            className={`group/faq rounded-[20px] border-[1.5px] transition-[border-color,box-shadow] duration-300 ${
              isOpen
                ? "border-transparent shadow-[0_18px_44px_-12px_rgba(46,75,255,0.28)] [background:linear-gradient(180deg,#ffffff,#f3f5ff)_padding-box,linear-gradient(120deg,var(--color-brand),var(--color-violet)_55%,var(--color-cyan))_border-box]"
                : "border-line bg-white hover:border-brand/35 hover:shadow-[0_12px_28px_-14px_rgba(46,75,255,0.35)]"
            }`}
          >
            <h3>
              <button
                id={btn}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panel}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full cursor-pointer items-center gap-3.5 rounded-[18px] px-4 py-3 text-left focus-visible:outline-brand! sm:gap-4 sm:px-5"
              >
                <span
                  className={`relative isolate flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-brand/8 font-display text-lg leading-none font-bold transition-colors duration-300 ${isOpen ? "text-white" : "text-brand"}`}
                >
                  <span aria-hidden className={`bg-brand-gradient absolute inset-0 -z-10 transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`} />
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={`flex-1 text-base leading-[1.4] font-semibold transition-colors duration-300 sm:text-lg ${isOpen ? "text-brand" : "text-ink group-hover/faq:text-brand"}`}>{f.q}</span>
                <span className="relative size-9 shrink-0">
                  <Icon name="faq-closed" size={36} className={`absolute inset-0 transition-[opacity,rotate] duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] ${isOpen ? "rotate-90 opacity-0" : "opacity-100"}`} />
                  <Icon name="faq-open" size={36} className={`absolute inset-0 transition-[opacity,rotate] duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] ${isOpen ? "opacity-100" : "-rotate-90 opacity-0"}`} />
                </span>
              </button>
            </h3>
            {/* Figma: Smart Animate 300 ms ease-out-cubic. visibility keeps closed answers out of the a11y tree. */}
            <div
              id={panel}
              role="region"
              aria-labelledby={btn}
              className={`grid transition-[grid-template-rows,visibility,opacity] duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] ${isOpen ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"}`}
            >
              <div className="min-h-0 overflow-hidden">
                <p className="px-4 pt-1 pb-5 font-body text-base leading-[26px] text-muted sm:pr-16 sm:pl-[76px]">{f.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

type Errors = Partial<Record<"name" | "email" | "message", string>>;
type Status = { kind: "idle" | "sending" | "sent" | "error" | "unavailable"; message?: string };

const fieldClass =
  "w-full rounded-xl border border-white/14 bg-white/6 px-4 text-sm text-white placeholder:text-on-dark-faint focus:border-cyan focus:outline-none focus-visible:outline-none aria-[invalid=true]:border-[#ff8a8a]";

/** The contact form, on the homepage and the Contact page. */
export function ContactCard({ title = "Still have questions?" }: { title?: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [interest, setInterest] = useState("");
  const id = useId();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ kind: "idle" });
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const next: Errors = {};
    if (!data.name?.trim()) next.name = "Please enter your name.";
    if (!data.email?.trim()) next.email = "Please enter your work email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) next.email = "Please enter a valid email address.";
    if (!data.message?.trim()) next.message = "Please tell us how we can help.";
    setErrors(next);
    if (Object.keys(next).length) {
      (form.querySelector(`[name="${Object.keys(next)[0]}"]`) as HTMLElement | null)?.focus();
      return;
    }
    if (!contactEndpoint) {
      setStatus({ kind: "unavailable" });
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch(contactEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus({ kind: "sent" });
    } catch {
      setStatus({ kind: "error" });
    }
  }

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${id}-${k}-err`} className="mt-1.5 text-xs text-[#ff9d9d]">
        {errors[k]}
      </p>
    ) : null;
  const described = (k: keyof Errors) => (errors[k] ? `${id}-${k}-err` : undefined);

  return (
    <div className="relative isolate overflow-hidden rounded-[28px] bg-ink p-6 sm:p-8">
      <span aria-hidden className="absolute -top-[140px] -right-[120px] -z-10 size-[300px] rounded-full bg-brand/22" />
      <span aria-hidden className="absolute -top-[60px] -right-[60px] -z-10 size-40 rounded-full bg-violet/22" />
      <h3 className="font-heading text-[22px] md:text-[30px] leading-[normal] font-bold text-white">{title}</h3>
      <p className="mt-0.5 text-sm leading-[21px] text-on-dark">Tell us about your project and our AI experts will get back to you.</p>

      <form noValidate onSubmit={onSubmit} className="mt-[27px]" aria-describedby={`${id}-status`}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-name`} className="block text-xs leading-[normal] font-medium text-on-dark-muted">
              Name
            </label>
            <input id={`${id}-name`} name="name" required aria-required="true" autoComplete="name" placeholder="Your name" aria-invalid={!!errors.name} aria-describedby={described("name")} className={`mt-[5px] h-[46px] ${fieldClass}`} />
            {err("name")}
          </div>
          <div>
            <label htmlFor={`${id}-email`} className="block text-xs leading-[normal] font-medium text-on-dark-muted">
              Work email
            </label>
            <input
              id={`${id}-email`}
              name="email"
              required
              aria-required="true"
              type="email"
              autoComplete="email"
              placeholder="name@company.com"
              aria-invalid={!!errors.email}
              aria-describedby={described("email")}
              className={`mt-[5px] h-[46px] ${fieldClass}`}
            />
            {err("email")}
          </div>
          <div>
            <label htmlFor={`${id}-organisation`} className="block text-xs leading-[normal] font-medium text-on-dark-muted">
              Organisation
            </label>
            <input id={`${id}-organisation`} name="organisation" autoComplete="organization" placeholder="Company or department" className={`mt-[5px] h-[46px] ${fieldClass}`} />
          </div>
          <div>
            <label htmlFor={`${id}-phone`} className="block text-xs leading-[normal] font-medium text-on-dark-muted">
              Phone (optional)
            </label>
            <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" className={`mt-[5px] h-[46px] ${fieldClass}`} />
          </div>
        </div>
        <label htmlFor={`${id}-interest`} className="mt-3 block text-xs leading-[normal] font-medium text-on-dark-muted">
          Interested in
        </label>
        <div className="relative mt-[5px]">
          <select id={`${id}-interest`} name="interest" value={interest} onChange={(e) => setInterest(e.target.value)} className={`h-[46px] appearance-none pr-10 ${fieldClass} ${interest ? "" : "text-on-dark-faint"}`}>
            <option value="">
              Choose an option
            </option>
            {interests.map((o) => (
              <option key={o} value={o} className="text-ink">
                {o}
              </option>
            ))}
          </select>
          <Icon name="select-chevron" size={[10, 5]} className="pointer-events-none absolute top-1/2 right-[18px] -translate-y-1/2" />
        </div>
        <label htmlFor={`${id}-message`} className="mt-3 block text-xs leading-[normal] font-medium text-on-dark-muted">
          Message
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          required
          aria-required="true"
          rows={3}
          placeholder="Tell us the problem you want to solve, and any deadline"
          aria-invalid={!!errors.message}
          aria-describedby={described("message")}
          className={`mt-[5px] block h-[90px] resize-none py-3.5 ${fieldClass}`}
        />
        {err("message")}

        <div className="mt-2 border-t border-white/10 pt-[17px]">
          <p className="text-[11px] leading-[normal] font-semibold tracking-[0.1em] text-on-dark-muted">WHAT HAPPENS NEXT</p>
          <ol className="mt-3 grid grid-cols-3 gap-3">
            {nextSteps.map((s, i) => (
              <li key={s} className="min-h-24 rounded-2xl border border-white/10 bg-white/5 p-3 sm:px-4 sm:pt-3">
                <span className="text-step-gradient block font-display text-[22px] leading-[normal] font-bold">{String(i + 1).padStart(2, "0")}</span>
                <span className="mt-1.5 block text-[13px] leading-[18px] font-medium text-white">{s}</span>
              </li>
            ))}
          </ol>
        </div>

        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="bg-brand-gradient group mt-8 flex h-[52px] w-full items-center justify-center gap-3 rounded-full text-[15px] font-semibold text-white transition-opacity disabled:opacity-70"
        >
          {status.kind === "sending" ? "Sending…" : "Start a Conversation"}
          <Icon name="arrow-right-white" size={[13, 10]} className="transition-transform group-hover:translate-x-0.5" />
        </button>
        <p className="mt-3 text-center text-xs leading-[18px] text-on-dark-muted">
          We use your details only to reply to you. See our{" "}
          <Link href={routes.privacy} className="font-semibold text-white underline">
            Privacy Policy
          </Link>
          .
        </p>
        <div id={`${id}-status`} role="status" aria-live="polite" className="text-sm leading-[21px]">
          {status.kind === "sent" && <p className="mt-3 text-mint">Thank you. Your message has reached our team and we’ll be in touch shortly.</p>}
          {status.kind === "error" && (
            <p className="mt-3 text-[#ff9d9d]">
              Sorry, your message could not be sent. Please email{" "}
              <a className="underline" href={contact.email.href}>
                {contact.email.label}
              </a>{" "}
              or call{" "}
              <a className="underline" href={contact.phone.href}>
                {contact.phone.label}
              </a>
              .
            </p>
          )}
          {status.kind === "unavailable" && (
            <p className="mt-3 text-on-dark">
              Online messages aren’t connected yet, so nothing was sent. Please email{" "}
              <a className="font-semibold text-white underline" href={contact.email.href}>
                {contact.email.label}
              </a>{" "}
              or call{" "}
              <a className="font-semibold text-white underline" href={contact.phone.href}>
                {contact.phone.label}
              </a>
              .
            </p>
          )}
        </div>
      </form>
    </div>
  );
}

export function FaqContact() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative isolate bg-surface py-8 lg:py-12 [#capabilities+&]:pt-0">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(36%_40%_at_12%_62%,rgba(70,211,255,0.16),transparent),radial-gradient(40%_44%_at_88%_52%,rgba(124,92,255,0.18),transparent)]" />
      <div className="container-site">
        <div className="reveal grid gap-8 lg:grid-cols-[minmax(0,800px)_minmax(320px,1fr)]">
          <div>
            <SectionChip>FAQ</SectionChip>
            <SplitHeading id="faq-title" first="Questions," second="Answered." className="mt-[17px]" />
          </div>
          <p className="max-w-[520px] font-body text-[17px] leading-7 text-muted lg:pt-20">
            Everything you need to know about working with Metamind Systems on AI, from models and data security to how a project starts.
          </p>
        </div>
        <div className="reveal mt-8 grid items-start gap-6 lg:mt-10 lg:grid-cols-[minmax(0,740px)_minmax(360px,1fr)] lg:gap-8 xl:gap-[60px]">
          <Faq />
          <div id="contact">
            <ContactCard />
          </div>
        </div>
      </div>
    </section>
  );
}
