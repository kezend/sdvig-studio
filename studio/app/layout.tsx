import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Сдвиг — издательская студия",
  description: "Создавайте интерактивные 3D-книги из PDF и делитесь ими по ссылке.",
  icons: {icon:"/favicon.svg"},
};
export default function RootLayout({children}: Readonly<{children:React.ReactNode}>) {
  return <html lang="ru"><body>{children}</body></html>;
}
