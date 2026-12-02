"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { studioName, studioSlogan, studioWhatsApp } from "@/data/studio";

const services = [
  { title: { id: "Website bisnis", en: "Business websites" }, copy: { id: "Company profile dan landing page untuk memperkenalkan jasa dan menerima prospek.", en: "Company profiles and landing pages that explain your services and capture enquiries." } },
  { title: { id: "Toko online", en: "Online stores" }, copy: { id: "Katalog produk, alur pemesanan, dan integrasi WhatsApp untuk memudahkan pembelian.", en: "Product catalogs, ordering flows, and WhatsApp integration to help customers buy." } },
  { title: { id: "Portal & dashboard", en: "Portals & dashboards" }, copy: { id: "Portal pendaftaran, antrean, atau dashboard operasional sesuai kebutuhan tim.", en: "Registration portals, queue systems, and operational dashboards tailored to your team." } },
];

export function StudioSection() {
  const { lang, t } = useLanguage();

  return (
    <section id="studio" aria-labelledby="studio-title" className="mx-auto max-w-6xl px-4 pt-24 pb-12 sm:px-6 sm:pt-28">
      <div className="rounded-[2rem] border border-sky-300/30 bg-zinc-950 p-6 text-white sm:p-10">
        <p lang="en" className="text-sm font-semibold tracking-wide text-sky-300">{studioSlogan}</p>
        <h1 id="studio-title" className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">{studioName}</h1>
        <p className="mt-4 max-w-2xl text-base text-zinc-300">{t({ id: "Jasa pembuatan website oleh Lucky Metha Purnomo untuk bisnis yang ingin tampil online, menjual produk, atau merapikan operasional.", en: "Website development by Lucky Metha Purnomo for businesses that want to go online, sell products, or streamline operations." })}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/templates" className="rounded-xl bg-sky-300 px-5 py-3 font-semibold text-zinc-950 hover:bg-sky-200">{t({ id: "Lihat 12 template", en: "Browse 12 templates" })}</Link>
          <a href={studioWhatsApp(undefined, lang)} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/35 px-5 py-3 font-semibold text-white hover:bg-white/10">{t({ id: "Konsultasi via WhatsApp", en: "Chat on WhatsApp" })}</a>
        </div>
        <div className="mt-7 grid gap-3 md:grid-cols-3">
          {services.map(({ title, copy }) => (
            <article key={title.id} className="rounded-2xl border border-white/15 bg-white/5 p-4">
              <h3 className="font-semibold">{t(title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">{t(copy)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
