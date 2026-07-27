import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import { assetPath } from "@/data/site";

export const metadata: Metadata = {
  title: { default: "مايوركا كافيه | دمشق", template: "%s | مايوركا كافيه" },
  description: "قهوة، حلويات وأجواء دافئة في قلب الشعلان، دمشق. اكتشف قائمة مايوركا واحجز طاولتك.",
  icons: { icon: assetPath("/images/mayorca-logo.webp"), shortcut: assetPath("/images/mayorca-logo.webp") },
  openGraph: { title: "مايوركا كافيه | من أول قهوة لآخر حكاية", description: "قهوة، راحة، ومجتمع في قلب دمشق.", locale: "ar_SY", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl"><body>
    <Header/><main>{children}</main><Footer/>
    <div className="mobile-actions" aria-label="إجراءات سريعة"><Link href="/menu">القائمة</Link><a href="tel:+963938933160">اتصال</a><a href="https://maps.app.goo.gl/eqrnMS8kdzBmwEQS9" target="_blank" rel="noreferrer">الاتجاهات</a></div>
  </body></html>;
}
