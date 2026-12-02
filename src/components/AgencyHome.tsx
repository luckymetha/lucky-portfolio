"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowDownRight, ArrowUpRight, PanelsTopLeft, ShoppingBag, Workflow } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PROJECTS } from "@/data/portfolio-data";
import { studioName, studioSlogan, studioWhatsApp } from "@/data/studio";
import layouts from "@/data/studio-layouts.json";
import { ProjectVisual } from "./ProjectVisual";

const services = [
  { icon: PanelsTopLeft, title: { id: "Website bisnis", en: "Business websites" }, copy: { id: "Company profile dan landing page yang menjelaskan penawaranmu dan memudahkan calon pelanggan menghubungi kamu.", en: "Company profiles and landing pages that make your offer clear and help prospects get in touch." } },
  { icon: ShoppingBag, title: { id: "Toko online", en: "Online stores" }, copy: { id: "Katalog produk, pemesanan, dan integrasi WhatsApp untuk mempersingkat langkah dari lihat produk sampai pesan.", en: "Product catalogs, ordering, and WhatsApp integration that make it easier to browse and buy." } },
  { icon: Workflow, title: { id: "Portal & dashboard", en: "Portals & dashboards" }, copy: { id: "Portal pendaftaran, antrean, dan dashboard yang mengikuti alur kerja timmu.", en: "Registration portals, queue systems, and dashboards built around your team's workflow." } },
];

const featured = [
  { id: "dretail-web", name: "dRetail", type: "Company profile" },
  { id: "boostra", name: "BOOSTRA", type: "E-commerce & CRM" },
  { id: "elc-indonesia", name: "ELC Indonesia", type: "EdTech" },
  { id: "klinik-kosim", name: "Klinik Dr. Kosim Syarif", type: "Healthcare" },
].flatMap(({ id, name, type }) => {
  const project = PROJECTS.find((item) => item.id === id);
  return project ? [{ project, name, type }] : [];
});

export function AgencyHome() {
  const { lang, t } = useLanguage();
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = root.current?.querySelectorAll<HTMLElement>("[data-agency-reveal]");
    if (!elements?.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-agency-reveal", "visible");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.14 });

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const chat = studioWhatsApp(undefined, lang);
  const templateCount = layouts.length;
  const menu = [
    { href: "#layanan", label: t({ id: "Layanan", en: "Services" }) },
    { href: "#work", label: t({ id: "Proyek", en: "Projects" }) },
    { href: "/templates", label: t({ id: "Template", en: "Templates" }) },
    { href: "/profile", label: t({ id: "Profil", en: "Profile" }) },
    { href: "/profile#work", label: t({ id: "Karya lama", en: "Archive" }) },
    { href: "/resume", label: "CV" },
  ];

  return (
    <div className="agency" id="top" ref={root}>
      <header className="agency-header">
        <div className="agency-shell agency-nav">
          <Link href="/" className="agency-brand"><span aria-hidden="true">LW</span>{studioName}</Link>
          <nav aria-label={t({ id: "Navigasi utama", en: "Main navigation" })}>
            {menu.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
          <a className="agency-button agency-nav-chat" href={chat} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
      </header>

      <main>
        <section id="studio" className="agency-shell agency-hero" aria-labelledby="studio-title">
          <div className="agency-hero-copy">
            <p className="agency-kicker" lang="en">{studioSlogan}</p>
            <h1 id="studio-title">{t({ id: "Website yang bekerja", en: "Websites that work" })} <em>{t({ id: "untuk bisnismu.", en: "for your business." })}</em></h1>
            <p className="agency-intro">{t({ id: "Lucky Web Studio merancang dan membangun website untuk memperkenalkan bisnis, menjual produk, dan memudahkan layanan pelanggan.", en: "Lucky Web Studio designs and builds websites that introduce your business, sell products, and make customer service easier." })}</p>
            <div className="agency-actions">
              <a className="agency-button" href={chat} target="_blank" rel="noopener noreferrer">{t({ id: "Konsultasi via WhatsApp", en: "Get in touch on WhatsApp" })}</a>
              <a className="agency-button agency-secondary" href="#work">{t({ id: "Lihat proyek", en: "See our work" })}<ArrowDownRight size={18} aria-hidden="true" /></a>
            </div>
          </div>
          <figure className="agency-hero-art">
            <div className="agency-window">
              <div className="agency-window-bar"><span aria-hidden="true"><i /><i /><i /></span>BOOSTRA</div>
              <Image src="/images/projects/boostra.png" alt={t({ id: "Tampilan halaman utama BOOSTRA", en: "BOOSTRA homepage preview" })} width={1200} height={760} sizes="(max-width: 820px) 90vw, 600px" preload />
            </div>
            <figcaption>BOOSTRA <span>E-commerce &amp; CRM</span></figcaption>
          </figure>
        </section>

        <section id="layanan" className="agency-shell agency-section" aria-labelledby="services-title">
          <h2 id="services-title">{t({ id: "Layanan website", en: "Website services" })}</h2>
          <div className="agency-services">
            {services.map(({ icon: Icon, title, copy }) => (
              <article key={title.id} data-agency-reveal="">
                <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
                <h3>{t(title)}</h3>
                <p>{t(copy)}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="work" className="agency-shell agency-section" aria-labelledby="featured-title">
          <div className="agency-section-head">
            <h2 id="featured-title">{t({ id: "Proyek unggulan", en: "Selected projects" })}</h2>
            <Link href="/profile#work">{t({ id: "Lihat semua karya", en: "See all work" })}<ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className="agency-projects">
            {featured.map(({ project, name, type }) => (
              <article key={project.id} data-agency-reveal="">
                <ProjectVisual project={project} className="agency-project-visual" />
                <div className="agency-project-meta"><h3>{name}</h3><p>{type}</p></div>
                <p>{t(project.subtitle)}</p>
                {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`${t({ id: "Buka website", en: "Visit website" })} ${name}`}>{t({ id: "Buka website", en: "Visit website" })}<ArrowUpRight size={16} aria-hidden="true" /></a>}
              </article>
            ))}
          </div>
        </section>

        <section className="agency-shell agency-section" aria-labelledby="agency-templates-title">
          <div className="agency-catalog" data-agency-reveal="">
            <div>
              <h2 id="agency-templates-title">{t({ id: `${templateCount} template website`, en: `${templateCount} website templates` })}</h2>
              <p>{t({ id: "Bandingkan layout untuk bisnis, toko online, portal, dan acara. Pilih desainnya, lalu bawa pilihanmu ke WhatsApp.", en: "Compare layouts for businesses, stores, portals, and events, then share your chosen design on WhatsApp." })}</p>
              <Link className="agency-button" href="/templates">{t({ id: "Buka katalog template", en: "Browse the template catalog" })}</Link>
            </div>
            <div className="agency-layouts" aria-hidden="true">
              {layouts.filter(({ variant }) => ["shop", "dashboard", "creative"].includes(variant)).map(({ name, headline, paper, ink, blocks }) => (
                <div key={name} style={{ background: paper, color: ink }}>
                  <span>{name}</span><strong>{headline}</strong><div>{blocks.map((block) => <i key={block} />)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="agency-shell agency-contact" aria-labelledby="agency-contact-title" data-agency-reveal="">
          <h2 id="agency-contact-title">{t({ id: "Punya rencana bikin website?", en: "Planning a website?" })}</h2>
          <a className="agency-button" href={chat} target="_blank" rel="noopener noreferrer">{t({ id: "Diskusi di WhatsApp", en: "Chat on WhatsApp" })}</a>
        </section>
      </main>
      <footer className="agency-shell agency-footer"><strong>{studioName}</strong><p lang="en">{studioSlogan}</p></footer>
    </div>
  );
}
