"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import layouts from "@/data/studio-layouts.json";
import { studioWhatsApp } from "@/data/studio";

type Layout = typeof layouts[number];

const categories = Array.from(new Set(layouts.map(({ category }) => category)));
const openClass = "rounded-xl border border-current/25 px-3 py-2 text-sm font-semibold hover:bg-sky-500/10";
const chatClass = "rounded-xl bg-sky-300 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-sky-200";

function Demo({ layout }: { layout: Layout }) {
  const { brand, category, headline, action, blocks, variant, paper, ink, photo } = layout;

  return (
    <div className={`demo ${variant}`} style={{ "--paper": paper, "--text": ink } as CSSProperties}>
      <header className="demo-top"><strong>{brand}</strong><span>{blocks.slice(0, 2).join(" · ")}</span></header>
      <div className="demo-content">
        <div className="demo-hero"><p>{category}</p><h3>{headline}</h3><span className="demo-action">{action}</span></div>
        {photo ? (
          <Image unoptimized className="demo-photo" src={`https://images.unsplash.com/${photo}?auto=format&fit=crop&w=900&q=78`} alt="" width={900} height={600} />
        ) : variant === "dashboard" ? (
          <div className="demo-chart" aria-hidden="true">{Array.from({ length: 7 }, (_, index) => <i key={index} />)}</div>
        ) : <div className="demo-orbit" aria-hidden="true" />}
        <div className="demo-blocks">{blocks.map((block) => <div key={block}>{block}</div>)}</div>
      </div>
    </div>
  );
}

export function StudioCatalog() {
  const [category, setCategory] = useState("");
  const [selected, setSelected] = useState<Layout | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const visible = category ? layouts.filter((layout) => layout.category === category) : layouts;

  function openPreview(layout: Layout) {
    flushSync(() => setSelected(layout));
    dialog.current?.showModal();
  }

  return (
    <>
      <div className="my-6 flex flex-wrap items-center gap-3">
        <label htmlFor="studio-category" className="font-semibold">Jenis website</label>
        <select id="studio-category" value={category} onChange={(event) => setCategory(event.target.value)} className="rounded-lg border border-current/25 bg-[var(--bg-page)] px-3 py-2">
          <option value="">Semua desain</option>
          {categories.map((item) => <option key={item}>{item}</option>)}
        </select>
        <p aria-live="polite" className="text-sm text-[var(--text-secondary)]">{visible.length} desain</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((layout) => (
          <article key={layout.name} className="overflow-hidden rounded-2xl border border-current/15">
            <div aria-hidden="true"><Demo layout={layout} /></div>
            <div className="p-4">
              <p className="text-sm text-[var(--text-secondary)]">{layout.category}</p>
              <h2 className="mt-1 text-xl font-bold">{layout.name}</h2>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button type="button" aria-label={`Pratinjau ${layout.name}`} className={openClass} onClick={() => openPreview(layout)}>Pratinjau</button>
                <a className={chatClass} href={studioWhatsApp(layout.name)} target="_blank" rel="noopener noreferrer">Pilih via WhatsApp</a>
              </div>
            </div>
          </article>
        ))}
      </div>
      <dialog ref={dialog} aria-labelledby="studio-preview-title" className="studio-preview">
        {selected && <>
          <div className="flex items-center justify-between gap-3 p-4">
            <h2 id="studio-preview-title" className="text-lg font-bold">{selected.name}</h2>
            <form method="dialog"><button className={openClass}>Tutup</button></form>
          </div>
          <Demo layout={selected} />
          <div className="p-4"><a className={chatClass} href={studioWhatsApp(selected.name)} target="_blank" rel="noopener noreferrer">Pilih via WhatsApp</a></div>
        </>}
      </dialog>
    </>
  );
}
