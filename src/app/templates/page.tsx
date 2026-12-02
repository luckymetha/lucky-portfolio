import type { Metadata } from "next";
import Link from "next/link";
import { StudioCatalog } from "@/components/StudioCatalog";
import { studioName, studioSlogan, studioWhatsApp } from "@/data/studio";
import "./studio-templates.css";

export const metadata: Metadata = {
  title: `Katalog Template Website | ${studioName}`,
  description: "Pilih dari 12 desain website untuk bisnis, toko online, portal, dan acara.",
};

export default function TemplatesPage() {
  return (
    <main lang="id" className="mx-auto min-h-screen max-w-6xl px-4 py-10 text-[var(--text-primary)] sm:px-6">
      <nav aria-label="Lucky Web Studio" className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <Link href="/#studio" className="font-semibold">{studioName}</Link>
        <a href={studioWhatsApp()} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-current px-4 py-2 text-sm font-semibold">WhatsApp</a>
      </nav>
      <p lang="en" className="mb-3 font-semibold text-sky-700 dark:text-sky-300">{studioSlogan}</p>
      <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">Pilih desain websitemu.</h1>
      <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">Bandingkan 12 layout. Buka pratinjau lalu bawa desain pilihanmu ke konsultasi WhatsApp.</p>
      <StudioCatalog />
      <Link href="/#studio" className="mt-10 inline-block underline underline-offset-4">Kembali ke portofolio</Link>
    </main>
  );
}
