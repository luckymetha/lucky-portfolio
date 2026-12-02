export const studioName = "Lucky Web Studio";
export const studioSlogan = "Lucky you found us.";

export function studioWhatsApp(template?: string, language: "id" | "en" = "id") {
  const message = language === "en"
    ? template ? `Hi Lucky Web Studio, I'd like to discuss the "${template}" website design.` : "Hi Lucky Web Studio, I'd like to discuss a website project."
    : template ? `Halo Lucky Web Studio, saya tertarik dengan template "${template}". Bisa konsultasi untuk website saya?` : "Halo Lucky Web Studio, saya ingin konsultasi tentang pembuatan website.";

  return `https://wa.me/6282278590986?text=${encodeURIComponent(message)}`;
}
