import type { Metadata } from "next";
import { PortfolioClient } from "@/components/PortfolioClient";
import { studioName, studioSlogan } from "@/data/studio";

const title = `${studioName} | Jasa Pembuatan Website`;
const description = `${studioSlogan} Jasa pembuatan website bisnis, toko online, dan portal oleh Lucky Metha Purnomo.`;

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export default function HomePage() {
  return <PortfolioClient />;
}
