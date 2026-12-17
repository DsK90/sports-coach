import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Konto anlegen",
  description:
    "Erstelle ein Konto bei Sports Coach und starte mit einem klaren Tagesplan für dein Training.",
  alternates: { canonical: "/register" },
  robots: { index: true, follow: true },
};

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
