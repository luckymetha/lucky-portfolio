import { MessageCircle } from "lucide-react";
import { studioWhatsApp } from "@/data/studio";

export function StudioWhatsAppButton({ language = "id" }: { language?: "id" | "en" }) {
  return (
    <a
      data-studio-whatsapp
      href={studioWhatsApp(undefined, language)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={language === "id" ? "Konsultasi via WhatsApp" : "Chat on WhatsApp"}
      className="fixed z-40 inline-flex min-h-13 items-center gap-2 rounded-full bg-[#176044] px-4 py-3 text-sm font-bold text-white shadow-lg shadow-black/20 hover:bg-[#104c36] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176044] motion-safe:transition motion-safe:hover:-translate-y-1 print:hidden"
      style={{ right: "max(16px, env(safe-area-inset-right))", bottom: "calc(16px + env(safe-area-inset-bottom))" }}
    >
      <MessageCircle size={22} aria-hidden="true" />
      WhatsApp
    </a>
  );
}
