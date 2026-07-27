import Link from "next/link";
import { assetPath, business } from "@/data/site";
export function Footer() {
  return <footer className="footer">
    <div className="footer-brand"><img src={assetPath("/images/mayorca-logo.webp")} alt="شعار مايوركا كافيه" width="88" height="88" loading="lazy"/><div><strong>{business.name}</strong><p>قهوة، راحة، ومجتمع.</p></div></div>
    <div><h3>استكشف</h3><Link href="/menu">القائمة</Link><Link href="/about">عن مايوركا</Link><Link href="/visit">الموقع والتواصل</Link></div>
    <div><h3>تواصل معنا</h3><a href={business.phoneHref}>{business.phoneDisplay}</a><a href={business.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={business.mapUrl} target="_blank" rel="noreferrer">Google Maps</a></div>
    <div className="footer-bottom"><span>© 2026 Mayorca Caffe</span><span>نسخة تجريبية — المحتوى قابل للتحديث</span></div>
  </footer>;
}
