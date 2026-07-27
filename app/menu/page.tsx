"use client";
import { useMemo, useState } from "react";
import { menuCategories } from "@/data/site";
export default function MenuPage(){
  const [active,setActive]=useState("hot"); const [query,setQuery]=useState("");
  const visibleCategories=menuCategories.filter(entry=>entry.items.some(item=>Boolean(item.image)));
  const category=visibleCategories.find(entry=>entry.id===active)??visibleCategories[0];
  const items=useMemo(()=>category.items.filter(item=>item.image&&item.name.includes(query.trim())),[category,query]);
  return <><section className="page-hero menu-hero section-shell"><span className="eyebrow">قائمة مايوركا</span><h1>كل مزاج<br/>إله نكهته.</h1><p>اختر فئتك المفضلة واكتشف مشروبات مايوركا. الأسعار بالليرة السورية.</p></section>
    <section className="menu-layout section-shell"><div className="category-tabs" role="tablist" aria-label="فئات القائمة">{visibleCategories.map(entry=><button key={entry.id} type="button" role="tab" aria-selected={active===entry.id} className={active===entry.id?"active":""} onClick={()=>{setActive(entry.id);setQuery("")}}><small>{entry.eyebrow}</small><span>{entry.label}</span></button>)}</div>
      <div className="menu-content"><div className="menu-title"><div><span className="eyebrow">{category.eyebrow}</span><h2>{category.label}</h2></div><label className="menu-search"><span className="sr-only">ابحث في الفئة</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث في الفئة..."/></label></div>
        <div className="menu-items">{items.map(item=><article className="menu-item" key={item.name}>{item.image?<img src={item.image} alt="" loading="lazy"/>:<span className="menu-dot" aria-hidden="true"/>}<div><h3>{item.name}</h3>{item.description&&<p>{item.description}</p>}</div><strong>{item.price?`${item.price} ل.س`:"حسب الاختيار"}</strong></article>)}</div><p className="menu-note">الأسعار والمكونات قابلة للتحديث. يرجى التواصل معنا للتأكد من التوفر اليومي.</p>
      </div></section></>;
}
