"use client";
import { useState } from "react";
import { mapThemeUploadAssetsInData , useOakoraReveal } from "../../../lib/oakoraAssets";

const line = "w-full border-0 border-b border-slate-300 bg-transparent py-1.5 text-sm outline-none focus:border-[var(--secondary-text)]";

const DEFAULT_CONTENT: Record<string, unknown> = {
  "eyebrow": "CONTACT US",
  "title": "Get in",
  "titleHighlight": "Touch",
  "description": "Have a question, need a quote, or want a custom piece for your home? Fill out the form below and our team will get back to you shortly.",
  "firstNameLabel": "First Name *",
  "lastNameLabel": "Last Name *",
  "emailLabel": "Email *",
  "phoneLabel": "Phone Number *",
  "subjectLabel": "Subject *",
  "messageLabel": "Message *",
  "buttonText": "Send Message"
};

export default function OakoraFurnitureContact1({ data = {} }: { data?: Record<string, unknown> }) {
  data = mapThemeUploadAssetsInData({ ...DEFAULT_CONTENT, ...data }) as Record<string, unknown>;
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);
  const reveal = useOakoraReveal<HTMLDivElement>(0, 28);
  return (
    <section id="contact" className="bg-white px-4 py-16 sm:px-6 sm:py-20" style={{ fontFamily: "var(--font-body)", color: "var(--secondary-text)" }}>
      <div ref={reveal.ref} style={reveal.style} className="mx-auto max-w-3xl">
        <p className="flex items-center gap-3 text-xs font-extrabold tracking-[0.18em]">
          <span className="h-[3px] w-8" style={{ background: "var(--primary-bg)" }} />
          {String(data.eyebrow || "")}
        </p>
        <h2 className="mt-2 text-4xl font-extrabold sm:text-5xl" style={{ fontFamily: "var(--font-heading)" }}>
          <span data-editor-inline-format-key="title">{String(data.title ?? "")}</span> <span data-editor-inline-format-key="titleHighlight" style={{ color: "var(--primary-bg)" }}>{String(data.titleHighlight ?? "")}</span>
        </h2>
        <p data-editor-inline-format-key="description" className="mt-3 max-w-xl text-sm leading-6" style={{ color: "var(--secondary-text)" }}>{String(data.description ?? "")}</p>
        <form className="mt-6" onSubmit={(event) => { event.preventDefault(); setSent(true); }}>
          <div className="grid gap-x-10 sm:grid-cols-2">
            <label className="block text-sm font-semibold">{String(data.firstNameLabel ?? "First Name")}<input required className={line} /></label>
            <label className="mt-4 block text-sm font-semibold sm:mt-0">{String(data.lastNameLabel ?? "Last Name")}<input required className={line} /></label>
          </div>
          <label className="mt-4 block text-sm font-semibold">{String(data.emailLabel ?? "Email")}<input required type="email" className={line} /></label>
          <label className="mt-4 block text-sm font-semibold">{String(data.phoneLabel ?? "Phone")}
            <input required inputMode="numeric" value={phone} onChange={(event) => setPhone(event.target.value.replace(/\D/g, ""))} className={line} />
          </label>
          <label className="mt-4 block text-sm font-semibold">{String(data.subjectLabel ?? "Subject")}<input required className={line} /></label>
          <label className="mt-4 block text-sm font-semibold">{String(data.messageLabel ?? "Message")}<textarea required rows={2} className={`${line} resize-none`} /></label>
          <button type="submit" className="mt-6 h-11 w-full rounded-full text-sm font-bold text-white" style={{ background: "var(--blue-bg)", fontFamily: "var(--font-button)" }}>{sent ? "Message sent" : String(data.buttonText ?? "Send Message")}</button>
        </form>
      </div>
    </section>
  );
}
(OakoraFurnitureContact1 as typeof OakoraFurnitureContact1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).editorFields = ["eyebrow","title","titleHighlight","description","firstNameLabel","lastNameLabel","emailLabel","phoneLabel","subjectLabel","messageLabel","buttonText"];
(OakoraFurnitureContact1 as typeof OakoraFurnitureContact1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).defaultContent = DEFAULT_CONTENT;
