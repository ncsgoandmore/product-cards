import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = { title: "Коллекция посуды", description: "Адаптивные карточки товаров на Next.js и Tailwind CSS" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="ru"><body className="min-h-screen antialiased">{children}</body></html>;
}
