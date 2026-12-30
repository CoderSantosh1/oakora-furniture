"use client";
import { mapThemeUploadAssetsInData , useOakoraReveal } from "../../../lib/oakoraAssets";

const DEFAULT_CONTENT: Record<string, unknown> = {
  "eyebrow": "FAQS",
  "title": "Frequently Asked",
  "titleHighlight": "Questions",
  "items": [
    {
      "question": "What types of furniture do you offer?",
      "answer": "We offer living room, bedroom, dining and office furniture, along with storage units and custom-made pieces."
    },
    {
      "question": "Can I order a custom size or finish?",
      "answer": "Yes. Share your measurements and preferred wood finish or fabric, and our team will prepare a design and quote."
    },
    {
      "question": "Do you deliver and assemble?",
      "answer": "Yes. We deliver to your home and our team assembles the furniture at no extra effort from you."
    },
    {
      "question": "How long does delivery take?",
      "answer": "Ready pieces usually ship within a few days. Custom orders take longer, and we confirm the timeline before you pay."
    },
    {
      "question": "Is there a warranty on your furniture?",
      "answer": "Our furniture comes with a warranty against manufacturing defects. Terms vary by material and product."
    }
  ]
};

export default function OakoraFurnitureFAQ1({ data = {} }: { data?: Record<string, unknown> }) {
  data = mapThemeUploadAssetsInData({ ...DEFAULT_CONTENT, ...data }) as Record<string, unknown>;
  const items = Array.isArray(data.items) ? (data.items as Record<string, string>[]) : [];
  const reveal = useOakoraReveal<HTMLDivElement>(0, 28);
  return (
    <section id="faq" className="bg-[#faf6f1] px-4 py-16 sm:px-6 sm:py-20" style={{ fontFamily: "var(--font-body)" }}>
      <div ref={reveal.ref} style={reveal.style} className="mx-auto max-w-6xl">
        <div className="mb-10 text-center sm:mb-14">
          <p className="flex items-center justify-center gap-3 text-xs font-extrabold tracking-[0.2em]" style={{ color: "var(--secondary-text)" }}>
            <span className="h-[3px] w-8" style={{ background: "var(--primary-bg)" }} />
            {String(data.eyebrow || "")}
            <span className="h-[3px] w-8" style={{ background: "var(--primary-bg)" }} />
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl" style={{ fontFamily: "var(--font-heading)", color: "var(--secondary-text)" }}>
            <span data-editor-inline-format-key="title">{String(data.title ?? "")}</span> <span data-editor-inline-format-key="titleHighlight" style={{ color: "var(--primary-bg)" }}>{String(data.titleHighlight ?? "")}</span>
          </h2>
        </div>
        <div className="border-t border-slate-200">
          {items.map((item, index) => (
            <div key={index} className="grid gap-2 border-b border-slate-200 py-6 sm:grid-cols-2 sm:gap-10 sm:py-7">
              <h3 className="text-base font-extrabold sm:text-lg" style={{ color: "var(--secondary-text)" }}>{item.question}</h3>
              <p className="text-sm leading-7 sm:text-[15px]" style={{ color: "var(--secondary-text)" }}>{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
(OakoraFurnitureFAQ1 as typeof OakoraFurnitureFAQ1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).editorFields = ["eyebrow","title","titleHighlight","items"];
(OakoraFurnitureFAQ1 as typeof OakoraFurnitureFAQ1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).defaultContent = DEFAULT_CONTENT;
