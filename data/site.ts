export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const assetPath = (path: string) => `${basePath}${path}`;

export const business = {
  name: "مايوركا كافيه",
  englishName: "Mayorca Caffe",
  phoneDisplay: "0938933160",
  phoneHref: "tel:+963938933160",
  hours: "يومياً من 9 صباحاً حتى 1 ليلاً",
  address: "دمشق، الشعلان، بجانب موقف نورا",
  mapUrl: "https://maps.app.goo.gl/eqrnMS8kdzBmwEQS9",
  instagram: "https://www.instagram.com/mayorcacaffe.sy/",
  threads: "https://www.threads.com/@mayorcacaffe.sy",
};

export type MenuItem = { name: string; description?: string; price: number; image?: string; featured?: boolean };
export type MenuCategory = { id: string; label: string; eyebrow: string; items: MenuItem[] };

export const menuCategories: MenuCategory[] = [
  { id: "hot", label: "المشروبات الساخنة", eyebrow: "دفء كل يوم", items: [
    { name: "قهوة تركية", price: 250, image: assetPath("/images/menu-hot-drinks-01.webp"), featured: true },
    { name: "شاي", price: 250 }, { name: "هوت شوكليت", price: 350, image: assetPath("/images/menu-hot-drinks-02.webp") },
    { name: "زنجبيل وقرفة", price: 350 }, { name: "شاي منكّه", price: 250 }, { name: "زهورات", price: 270 },
    { name: "برتقال وزنجبيل", price: 350 }, { name: "كمون وليمون", price: 300 },
  ]},
  { id: "espresso", label: "الإسبريسو", eyebrow: "قهوة على مزاجك", items: [
    { name: "إسبريسو", description: "ريستريتو، سنغل أو لونغو", price: 250 }, { name: "إسبريسو دوبيو", price: 350 },
    { name: "إسبريسو ماكياتو", price: 350 }, { name: "إسبريسو كورتادو", price: 350 }, { name: "إسبريسو كومبانا", price: 350 },
    { name: "إسبريسو أفوغاتو", price: 350 }, { name: "موكاتشينو", price: 500 }, { name: "كابتشينو", description: "كلاسيك أو منكّه", price: 350 },
    { name: "كافيه لاتيه", description: "كلاسيك أو منكّه", price: 400 }, { name: "فلات وايت", description: "كلاسيك أو منكّه", price: 400 },
  ]},
  { id: "juice", label: "العصائر الطازجة", eyebrow: "انتعاش طبيعي", items: [
    { name: "برتقال", price: 420 }, { name: "ليمون", price: 420 }, { name: "بولو", price: 390 }, { name: "مانغا", price: 390 },
    { name: "توت", price: 390 }, { name: "فريز", price: 390 }, { name: "أناناس", price: 390 }, { name: "فريز وبرتقال", price: 420 },
    { name: "برتقال وليمون", price: 420 }, { name: "رمان", price: 400 },
  ]},
  { id: "milkshake", label: "ميلك شيك", eyebrow: "كريمي وغني", items: [
    { name: "شوكولا", price: 490, image: assetPath("/images/menu-milkshakes-01.webp"), featured: true }, { name: "فريز", price: 490 },
    { name: "فانيلا", price: 490 }, { name: "لوتس", price: 490 }, { name: "أوريو", price: 490 }, { name: "تشيز كيك", price: 490 },
    { name: "بيستاشيو", price: 590, image: assetPath("/images/menu-milkshakes-02.webp"), featured: true }, { name: "براونيز", price: 590 },
  ]},
  { id: "frappe", label: "فرابيه", eyebrow: "قهوة باردة", items: [
    { name: "كلاسيك فراب", price: 480 }, { name: "موكا فراب", price: 490 }, { name: "كراميل", price: 490 }, { name: "آيريش", price: 510 },
  ]},
  { id: "iced", label: "آيس لاتيه", eyebrow: "مزاج بارد", items: [
    { name: "كلاسيك", price: 350, image: assetPath("/images/menu-iced-latte-01.webp"), featured: true }, { name: "كراميل", price: 430 },
    { name: "آيريش", price: 400 }, { name: "بندق", price: 430 }, { name: "فانيلا", price: 430 }, { name: "موكا", price: 430 },
  ]},
  { id: "mocktails", label: "موكتيلات", eyebrow: "خلطات مايوركا", items: [
    { name: "جمايكا", description: "أناناس، برتقال ورمان", price: 480, image: assetPath("/images/menu-mocktails-01.webp"), featured: true },
    { name: "مانغو بيري", description: "توت، فريز ومانغا", price: 480 }, { name: "أوشن صن شاين", description: "مانغا، أناناس، موز وبرتقال", price: 590 },
    { name: "بينا كولادا", description: "أناناس، جوز هند وحليب جوز هند", price: 480 }, { name: "مايوركا درينك", price: 480 },
    { name: "موز وحليب", price: 380 }, { name: "موز وحليب وفريز", price: 400 }, { name: "موز وحليب وشوكولا", price: 400 }, { name: "أفوكادو", price: 500 },
  ]},
  { id: "soda", label: "موهيتو", eyebrow: "ألوان وانتعاش", items: [
    { name: "موهيتو كلاسيك", price: 390, image: assetPath("/images/menu-soda-01.webp"), featured: true }, { name: "ميكس بيري موهيتو", price: 390 },
    { name: "باشن فروت موهيتو", price: 390 }, { name: "موهيتو زنجبيل وليمون", price: 390 },
  ]},
  { id: "desserts", label: "الحلويات", eyebrow: "لحظة حلوة", items: [
    { name: "تشيز كيك لوتس", price: 0, image: assetPath("/images/menu-desserts-01.webp"), featured: true },
    { name: "حلا الفستق", price: 0, image: assetPath("/images/menu-desserts-02.webp"), featured: true },
    { name: "حلا الكاسات", price: 0, image: assetPath("/images/menu-desserts-03.webp") }, { name: "سينابون", price: 0, image: assetPath("/images/menu-desserts-04.webp") },
    { name: "تارت لوتس", price: 0, image: assetPath("/images/menu-desserts-05.webp") }, { name: "تارت الشوكولا", price: 0, image: assetPath("/images/menu-desserts-06.webp") },
  ]},
];

export const featuredItems = menuCategories.flatMap((category) => category.items.map((item) => ({ ...item, category: category.label }))).filter((item) => item.featured && item.image);
export const gallery = [
  { src: assetPath("/images/gallery-interior-01.webp"), alt: "جلسات مايوركا الداخلية", tall: true },
  { src: assetPath("/images/gallery-coffee-desserts-03.webp"), alt: "كرواسون وقهوة في مايوركا" },
  { src: assetPath("/images/gallery-interior-03.webp"), alt: "التصميم الداخلي المضيء" },
  { src: assetPath("/images/gallery-coffee-desserts-05.webp"), alt: "حلوى الفستق مع القهوة", tall: true },
  { src: assetPath("/images/gallery-coffee-desserts-07.webp"), alt: "لحظة عمل وقهوة" },
  { src: assetPath("/images/gallery-interior-04.webp"), alt: "واجهة مايوركا كافيه" },
];
