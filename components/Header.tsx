"use client";
import Link from "next/link";
import { useState } from "react";
import { assetPath, business } from "@/data/site";

export function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <Link className="brand" href="/" aria-label="مايوركا كافيه - الرئيسية">
      <img src={assetPath("/images/mayorca-logo.webp")} alt="" width="62" height="62" />
      <span><b>{business.name}</b><small>{business.englishName}</small></span>
    </Link>
    <button className="menu-toggle" type="button" aria-label={open ? "إغلاق القائمة" : "فتح القائمة"} aria-expanded={open} onClick={() => setOpen(!open)}><span/><span/></button>
    <nav className={open ? "main-nav is-open" : "main-nav"} aria-label="التنقل الرئيسي">
      <Link href="/" onClick={() => setOpen(false)}>الرئيسية</Link><Link href="/menu" onClick={() => setOpen(false)}>القائمة</Link>
      <Link href="/about" onClick={() => setOpen(false)}>عن مايوركا</Link><Link href="/visit" onClick={() => setOpen(false)}>زورونا</Link>
      <a className="nav-cta" href={business.phoneHref}>احجز طاولتك</a>
    </nav>
  </header>;
}
