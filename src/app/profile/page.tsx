import type { Metadata } from "next";
import { PortfolioClient } from "@/components/PortfolioClient";

export const metadata: Metadata = {
  title: "Profil & Karya | Lucky Metha Purnomo",
  description: "Profil, pengalaman, dan portofolio pengembangan web Lucky Metha Purnomo.",
};

export default function ProfilePage() {
  return <PortfolioClient />;
}
