import type { Metadata } from "next";
import { AgencyHome } from "@/components/AgencyHome";
import { studioName, studioSlogan } from "@/data/studio";
import "./agency.css";

const title = `${studioName} | Jasa Pembuatan Website`;
const description = `${studioSlogan} Jasa pembuatan website bisnis, toko online, dan portal oleh Lucky Metha Purnomo.`;

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    images: [{
      url: "https://lucky-portfolio-mu.vercel.app/studio-card.png",
      width: 1200,
      height: 630,
      alt: "Lucky Web Studio. Lucky you found us.",
    }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["https://lucky-portfolio-mu.vercel.app/studio-card.png"] },
};

export default function HomePage() {
  return <AgencyHome />;
}
