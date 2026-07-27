import Link from "next/link";
import { FaInstagram } from "react-icons/fa6";
import { HiOutlineMapPin } from "react-icons/hi2";
import { assetPath, business, featuredItems, gallery } from "@/data/site";

export default function Home() {
  return <>
    <section className="hero section-shell">
      <div className="hero-copy"><span className="eyebrow">قلب الشعلان · دمشق</span><h1>من أول قهوة<br/>لآخر حكاية.</h1>
        <p>مساحتك الهادئة للقهوة، الحلو، والعمل — وكل لحظة تحب أن تطوّلها.</p>
        <div className="hero-actions"><Link className="button button-primary" href="/menu">استكشف القائمة</Link><a className="button button-ghost" href={business.phoneHref}>احجز طاولتك</a></div>
      </div>
      <div className="hero-visual"><img className="hero-main-image" src={assetPath("/images/gallery-interior-01.webp")} alt="الجلسات الداخلية في مايوركا كافيه"/>
        <div className="hero-detail-card"><img src={assetPath("/images/gallery-coffee-desserts-05.webp")} alt="قهوة وحلوى الفستق"/><span>لحظتك،<br/><b>على مزاجك.</b></span></div><span className="hero-stamp">EST. DAMASCUS</span>
      </div>
    </section>
    <section className="quick-info"><div><span>المكان</span><strong>{business.address}</strong></div><div><span>ساعات العمل</span><strong>{business.hours}</strong></div><div><span>للحجز والاستفسار</span><a href={business.phoneHref}>{business.phoneDisplay}</a></div><a className="round-link" href={business.mapUrl} target="_blank" rel="noreferrer" aria-label="افتح الموقع على الخريطة"><HiOutlineMapPin aria-hidden="true" size={21}/></a></section>
    <section className="intro section-shell"><div><span className="eyebrow">Coffee · Comfort · Community</span><h2>أكثر من قهوة.<br/>مكان يرجّعك لنفسك.</h2></div><div className="intro-copy"><p>في مايوركا، التفاصيل الصغيرة تصنع الفرق: كوب مضبوط، طبق يحلّي يومك، وركن مريح يجمعك مع أصحابك أو يترك لك مساحة تركّز.</p><Link className="text-link" href="/about">اكتشف حكاية المكان <span>←</span></Link></div></section>
    <section className="featured section-shell"><div className="section-heading"><div><span className="eyebrow">اختيارات مايوركا</span><h2>نكهات تستحق التجربة</h2></div><Link className="text-link" href="/menu">شاهد القائمة كاملة <span>←</span></Link></div>
      <div className="product-grid">{featuredItems.slice(0,4).map((item,index)=><article className={index===0?"product-card product-card-large":"product-card"} key={`${item.category}-${item.name}`}><img src={item.image} alt={item.name} loading={index>1?"lazy":"eager"}/><div><span>{item.category}</span><h3>{item.name}</h3><strong>{item.price?`${item.price} ل.س`:"السعر عند الطلب"}</strong></div></article>)}</div>
    </section>
    <section className="day-story"><div className="section-shell"><span className="eyebrow light">يومك في مايوركا</span><h2>من الصباح الهادئ<br/>إلى سهرات آخر الليل.</h2><div className="day-grid">
      <article><span>09:00</span><h3>صباح يبدأ براحتك</h3><p>فطور، قهوة، وإنترنت سريع لبداية مرتّبة.</p></article><article><span>15:00</span><h3>استراحة بطعم أحلى</h3><p>حلويات ومشروبات باردة تغيّر مزاج النهار.</p></article><article><span>21:00</span><h3>الوقت اللي يجمعنا</h3><p>جلسة دافئة وحكايات ما بدها تخلص.</p></article>
    </div></div></section>
    <section className="gallery-section section-shell"><div className="section-heading"><div><span className="eyebrow">أجواء مايوركا</span><h2>شوف المكان. حسّ اللحظة.</h2></div><a className="text-link social-link" href={business.instagram} target="_blank" rel="noreferrer"><FaInstagram aria-hidden="true" size={18}/><span>تابعنا على Instagram</span></a></div>
      <div className="gallery-grid">{gallery.map(image=><figure className={image.tall?"gallery-tile tall":"gallery-tile"} key={image.src}><img src={image.src} alt={image.alt} loading="lazy"/></figure>)}</div>
    </section>
    <section className="reservation section-shell"><div><span className="eyebrow light">طاولتك جاهزة</span><h2>خلي موعدنا<br/>في مايوركا.</h2></div><div><p>للحجز والاستفسار، اتصل بنا مباشرة وسنساعدك في اختيار الوقت المناسب.</p><a className="button button-light" href={business.phoneHref}>اتصل للحجز · {business.phoneDisplay}</a></div></section>
  </>;
}
