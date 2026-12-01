import fs from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const arDir = path.join(root, "ar");
const base = "https://www.hebeirenlong.com";
const sharedDescription = "مكونات أنابيب ووصلات وفلنجات صناعية من الفولاذ الكربوني والستانلس ستيل وفق معايير ASME وEN، مع شهادة EN 10204 3.1 عند طلبها.";

const englishFile = {
  "index.html": "",
  "products.html": "products.html",
  "quality.html": "quality.html",
  "insights.html": "insights.html",
  "case.html": "case.html",
  "about.html": "about.html",
  "steel-pipes.html": "steel-pipes.html",
  "butt-weld-fittings.html": "butt-weld-fittings.html",
  "flanges.html": "flanges.html",
  "forged-fittings.html": "forged-fittings.html",
  "pipe-caps.html": "pipe-caps.html",
  "custom-fabrication.html": "custom-fabrication.html",
  "quote-builder.html": "quote-builder.html",
  "export-process.html": "export-process.html",
  "material-certificate.html": "material-certificate.html",
  "uae-pipe-supplier.html": "uae-pipe-supplier.html",
  "saudi-pipe-supplier.html": "saudi-pipe-supplier.html",
  "contact.html": "contact.html",
};

function head(file, title, description, image, extraSchema = "") {
  const canonical = file === "index.html" ? `${base}/ar/` : `${base}/ar/${file}`;
  const alternate = `${base}/${englishFile[file]}`;
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${file === "index.html" ? `<link rel="preconnect" href="https://www.googletagmanager.com">
<link rel="preload" href="../assets/img/workshop.webp" as="image" type="image/webp" fetchpriority="high">
<link rel="preload" href="../assets/fonts/ibm-plex-sans-arabic-600.woff2" as="font" type="font/woff2" crossorigin>` : ""}
<script async src="https://www.googletagmanager.com/gtag/js?id=G-M5CLG8P3M8"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-M5CLG8P3M8');</script>
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="en" href="${alternate}">
<link rel="alternate" hreflang="ar" href="${canonical}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Hebei Renlong Pipe Fittings Co., Ltd.">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${base}/assets/img/${image}">
<meta property="og:locale" content="ar_AE">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${base}/assets/img/${image}">
<meta name="theme-color" content="#142225">
<link rel="stylesheet" href="../assets/styles.css?v=20261029-ratio">
<link rel="stylesheet" href="../assets/motion.css">
<link rel="stylesheet" href="../assets/v2.css?v=20261129-a11y">
<link rel="stylesheet" href="../assets/home-2026.css?v=20261130-speed1">
<link rel="stylesheet" href="../assets/inner-2026.css?v=20261201-dispatch1">
<link rel="stylesheet" href="../assets/features-2026.css?v=20261129-ar2">
<link rel="stylesheet" href="../assets/arabic-2026.css?v=20261129-ar1">
<link rel="stylesheet" href="../assets/forge-2026.css?v=20261201-forge4">
<script>document.documentElement.classList.add('anim')</script>
<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${base}/#organization`,
        name: "Hebei Renlong Pipe Fittings Co., Ltd.",
        url: `${base}/`,
        telephone: "+86-135-1348-3281",
        email: "renlongguandao@zohomail.cn",
        address: {
          "@type": "PostalAddress",
          streetAddress: "طريق يانتا، مقاطعة ينشان",
          addressLocality: "تشانغجو",
          addressRegion: "خبي",
          postalCode: "061300",
          addressCountry: "CN",
        },
      },
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: title,
        description,
        inLanguage: "ar",
        isPartOf: { "@id": `${base}/#website` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${base}/ar/` },
          ...(file === "index.html" ? [] : [{ "@type": "ListItem", position: 2, name: title, item: canonical }]),
        ],
      },
      ...(extraSchema ? [{ ...extraSchema }] : []),
    ],
  })}</script>
</head>`;
}

function header(file) {
  return `<body class="v2 home2026 lang-ar forge2026">
<div class="topbar" role="region" aria-label="بيانات التواصل">
  <div class="wrap">
    <span>ينشان، تشانغجو، خبي، الصين</span>
    <span>مكونات أنابيب صناعية وفق ASME وEN</span>
    <span class="spacer"></span>
    <a href="tel:+8613513483281" dir="ltr">+86 135 1348 3281</a>
    <a href="mailto:renlongguandao@zohomail.cn" dir="ltr">renlongguandao@zohomail.cn</a>
    <a class="language-switch" href="../${englishFile[file]}" hreflang="en" lang="en">English</a>
  </div>
</div>
<header class="masthead">
  <div class="wrap">
    <a class="wordmark" href="index.html">Renlong<small>Hebei Renlong Pipe Fittings Co., Ltd.</small></a>
    <a class="header-language" href="../${englishFile[file]}" hreflang="en" lang="en">English</a>
    <button class="navtoggle" type="button" aria-expanded="false" aria-controls="primary-nav">القائمة</button>
    <nav class="main" id="primary-nav" aria-label="التنقل الرئيسي">
      <ul>
        <li><a href="products.html"${file === "products.html" ? ' aria-current="page"' : ""}>المنتجات</a></li>
        <li><a href="quality.html"${file === "quality.html" ? ' aria-current="page"' : ""}>الجودة</a></li>
        <li><a href="insights.html"${file === "insights.html" ? ' aria-current="page"' : ""}>ملاحظات فنية</a></li>
        <li><a href="case.html"${file === "case.html" ? ' aria-current="page"' : ""}>نماذج الطلبات</a></li>
        <li><a href="about.html"${file === "about.html" ? ' aria-current="page"' : ""}>الشركة</a></li>
        <li><a href="contact.html"${file === "contact.html" ? ' aria-current="page"' : ""}>اتصل بنا</a></li>
      </ul>
    </nav>
    <a class="btn" href="quote-builder.html"${file === "quote-builder.html" ? ' aria-current="page"' : ""}>أنشئ طلب عرض سعر</a>
  </div>
</header>`;
}

function footer(note = "تُؤكد المواصفات وشروط التسليم لكل طلب.") {
  return `<footer>
  <div class="wrap">
    <div class="foot-grid">
      <div>
        <h3>هيبي رينلونغ لتركيبات الأنابيب</h3>
        <p>أنابيب ووصلات لحام وفلنجات ووصلات حدادة من ينشان، خبي، الصين.</p>
      </div>
      <div>
        <h3>الصفحات</h3>
        <ul>
          <li><a href="products.html">المنتجات</a></li>
          <li><a href="quality.html">الجودة</a></li>
          <li><a href="insights.html">ملاحظات فنية</a></li>
          <li><a href="case.html">نماذج الطلبات</a></li>
          <li><a href="about.html">الشركة</a></li>
          <li><a href="export-process.html">عملية التصدير</a></li>
          <li><a href="material-certificate.html">دليل الشهادة</a></li>
          <li><a href="contact.html">اتصل بنا</a></li>
        </ul>
      </div>
      <div>
        <h3>أسواق الخليج</h3>
        <ul>
          <li><a href="quote-builder.html">أنشئ طلب عرض سعر</a></li>
          <li><a href="uae-pipe-supplier.html">المشترون في الإمارات</a></li>
          <li><a href="saudi-pipe-supplier.html">المشترون في السعودية</a></li>
        </ul>
      </div>
      <div>
        <h3>الموقع</h3>
        <ul>
          <li>طريق يانتا، مقاطعة ينشان</li>
          <li>تشانغجو، خبي 061300، الصين</li>
          <li>بالقرب من ميناء هوانغهوا</li>
        </ul>
      </div>
      <div>
        <h3>التواصل</h3>
        <ul>
          <li><a href="tel:+8613513483281" dir="ltr">+86 135 1348 3281</a></li>
          <li><a href="mailto:renlongguandao@zohomail.cn" dir="ltr">renlongguandao@zohomail.cn</a></li>
          <li><a href="https://wa.me/8613513483281">واتساب</a></li>
        </ul>
      </div>
    </div>
    <div class="footnote"><span>&copy; 2026 Hebei Renlong Pipe Fittings Co., Ltd.</span><span class="spacer">${note}</span></div>
  </div>
</footer>
<script src="../assets/site.js"></script>
<script src="../assets/v2.js"></script>`;
}

const productData = {
  "steel-pipes": {
    title: "الأنابيب والمواسير الفولاذية | Renlong",
    description: "أنابيب seamless وملحومة ومجلفنة من الفولاذ الكربوني والستانلس ستيل، تُعرض بحسب المقاس والمعيار والكمية.",
    file: "steel-pipes.html",
    image: "catalog-v4/pipe-tubes.webp",
    alt: "أنابيب ومواسير فولاذية",
    heading: "الأنابيب مصنفة بالمقاس والدرجة وطريقة التصنيع.",
    intro: "أنابيب سلسة أو ملحومة أو مجلفنة بالغمس الساخن، مع مراجعة المعيار والقياس والدرجة قبل التسعير.",
    specs: [
      ["نطاق المقاسات", '1/2"–48" (DN15–DN1200) بحسب شكل المنتج'],
      ["الإنشاء", "سلس · ملحوم · مجلفن بالغمس الساخن"],
      ["المعايير", "API 5L · ASTM A106 / A53 / A312 · GB/T 9711"],
      ["المواد", "فولاذ كربوني · ستانلس ستيل 304 / 316"],
      ["المستندات", "EN 10204 3.1 مع الطلب"],
    ],
    gallery: [["gallery/pipes-ends.webp", "أطراف أنابيب مجهزة بحسب المقاس والإنشاء"], ["gallery/pipes-bundle.webp", "حزمة مواسير صغيرة القطر لعرض شكل المنتج"]],
    process: [["المقاس", "القطر الخارجي وسماكة الجدار أو الجدول"], ["المعيار", "مواصفة الأنبوب والدرجة ومتطلبات الاختبار"], ["الكمية", "عدد القطع أو الأمتار أو الوزن الإجمالي"], ["التسليم", "الطول والطلاء والوسم وميناء الوصول"]],
  },
  "butt-weld-fittings": {
    title: "وصلات لحام تناكبي ASME B16.9 وEN 10253 | Renlong",
    description: "أكواع وتيهات ومخفضات وأغطية للحام التناكبي وفق ASME B16.9 وEN 10253، من الفولاذ الكربوني والستانلس ستيل.",
    file: "butt-weld-fittings.html",
    image: "catalog-v4/butt-weld-fittings.webp",
    alt: "تيه فولاذي للحام التناكبي",
    heading: "أكواع وتيهات ومخفضات وأغطية.",
    intro: "وصلات سلسة أو ملحومة بأطراف مشطوفة ووسم برقم الصهر. تحدد المواصفة كل بند في عرض السعر.",
    specs: [
      ["المقاسات", '1/2"–48" (DN15–DN1200)'],
      ["الأشكال", "أكواع · انحناءات · تيهات · مخفضات · أغطية"],
      ["المعايير", "ASME B16.9 · EN 10253 · MSS SP-75"],
      ["المواد", "A234 WPB · A403 WP304 / 316 / 321"],
      ["السماكة", "الجدول أو سماكة الجدار المطلوبة"],
    ],
    gallery: [["gallery/tee-angle.webp", "تيه متساوٍ للحام التناكبي"], ["gallery/elbows.webp", "أكواع طويلة نصف القطر"]],
    process: [["الشكل", "كوع أو انحناء أو تيه أو مخفض أو غطاء"], ["الهندسة", "الزاوية ونصف القطر والمقاس المخفض وتجهيز الطرف"], ["المادة", "الدرجة والجدول ووسم رقم الصهر"], ["المعيار", "ASME أو EN أو مواصفة المشروع"]],
  },
  "flanges": {
    title: "فلنجات فولاذية ASME B16.5 وEN 1092-1 | Renlong",
    description: "فلنجات WN وSO وBL وملفوفة ولوحية وملولبة وفق ASME B16.5 وB16.47 وEN 1092-1.",
    file: "flanges.html",
    image: "catalog-v4/flanges.webp",
    alt: "فلنجة فولاذية بعنق لحام",
    heading: "نوع الفلنجة وفئة الضغط والوجه في بند واحد.",
    intro: "فلنجات بعنق لحام وانزلاقية وعمياء وملفوفة ولوحية وملولبة، مع مواءمة فئة الضغط والوجه والمادة والتشطيب والوسم.",
    specs: [
      ["الأنواع", "WN · SO · BL · ملتفة · لوحية · ملولبة"],
      ["الضغط", "Class 150–2500؛ PN6–PN40"],
      ["المعايير", "ASME B16.5 / B16.47 · EN 1092-1"],
      ["المواد", "A105 · 20# · 16Mn · F304 / F316"],
      ["الوجه", "RF · FF · RTJ"],
    ],
    gallery: [["gallery/flange-face.webp", "فلنجة بعنق لحام ووجه بارز"], ["gallery/flange-slip-on.webp", "فلنجة انزلاقية"]],
    process: [["النوع", "بعنق لحام أو انزلاقية أو عمياء أو ملفوفة"], ["الفئة", "فئة الضغط والمعيار المطبق"], ["الوجه", "وجه بارز أو مستوٍ أو حلقي"], ["المادة", "الدرجة والتشطيب ومتطلبات الوسم"]],
  },
  "forged-fittings": {
    title: "وصلات حدادة ASME B16.11 | Renlong",
    description: "وصلات حدادة ملولبة ومقبسية من الفولاذ الكربوني والستانلس ستيل لفئات 3000 و6000 رطل وفق ASME B16.11.",
    file: "forged-fittings.html",
    image: "catalog-v4/forged-fittings.webp",
    alt: "كوع مقبسي من الفولاذ المطاوع",
    heading: "وصلات صغيرة القطر للخطوط عالية الضغط.",
    intro: "أكواع وتيهات وكوبلنغات وأغطية ووصلات مقبسية أو ملولبة، مع مراجعة التجويف والسن والوسم مقابل البند المطلوب.",
    specs: [
      ["المقاسات", '1/8"–4"'],
      ["الفئات", "3000 LB · 6000 LB · SCH80"],
      ["المعيار", "ASME B16.11"],
      ["المواد", "A105 · F304 · F316"],
      ["الأطراف", "مقبسية للحام · ملولبة NPT / BSP"],
    ],
    gallery: [["gallery/forged-tee.webp", "تيه مقبسي مطاوع"], ["gallery/socket-elbow-carbon.webp", "كوع مقبسي من الفولاذ الكربوني"]],
    process: [["الأكواع", "90 و45 درجة، مقبسية أو ملولبة"], ["التيهات", "متساوية ومخفضة"], ["الكوبلنغات", "كاملة ونصفية ومخفضة"], ["الوصلات", "أغطية وسدادات ومجموعات وصل"]],
  },
  "pipe-caps": {
    title: "أغطية أنابيب فولاذية حسب الرسم | Renlong",
    description: "أغطية أنابيب بيضاوية وكروية ومصنعة حسب الرسم من الفولاذ الكربوني والستانلس ستيل.",
    file: "pipe-caps.html",
    image: "catalog-v4/pipe-caps.webp",
    alt: "أغطية أنابيب فولاذية",
    heading: "أغطية مشكّلة حسب الرسم.",
    intro: "تُراجع هندسة الغطاء وتفاصيل الحافة والسمك والمادة مقابل متطلبات المشروع قبل الإنتاج.",
    specs: [["الأشكال", "بيضاوية · كروية · نصف كروية"], ["الأساس", "رسم أو جدول ASME أو مواصفة مشروع"], ["المواد", "فولاذ كربوني · ستانلس · سبائكي"], ["الحافة", "مجهزة حسب الطلب"], ["المستندات", "EN 10204 3.1 مع الطلب"]],
    gallery: [["gallery/caps-range.webp", "أغطية أنابيب فولاذية"], ["gallery/caps-domed.webp", "أغطية مقببة قبل تجهيز الحافة"]],
    process: [["الهندسة", "شكل الغطاء والقطر والارتفاع"], ["السماكة", "المتطلبات الاسمية والحد الأدنى"], ["المادة", "الدرجة وتتبع رقم الصهر"], ["الحافة", "تجهيز اللحام وملاحظات الفحص"]],
  },
  "custom-fabrication": {
    title: "فلنجات وتصنيع أنابيب حسب الرسم | Renlong",
    description: "صفائح أنابيب وفلنجات وقطع مخصصة حسب الرسم، مع مراجعة المادة والتشغيل والفحص قبل العرض.",
    file: "custom-fabrication.html",
    image: "catalog-v4/custom-fabrication.webp",
    alt: "قطعة أنابيب مخصصة حسب الرسم",
    heading: "قطع خارج الجداول القياسية.",
    intro: "تُراجع القطع المخصصة من حيث المادة والأبعاد والثقب والتشغيل والوسم والفحص قبل العرض والإنتاج.",
    specs: [["القطع", "صفائح أنابيب · صفائح عمياء وفاصلة · محاور وحلقات"], ["القطع الخاصة", "كراسي تفريعات ووصلات غير قياسية"], ["المواد", "كربوني · ستانلس · سبائكي"], ["الأساس", "رسم العميل والمواصفة المعتمدة"], ["المستندات", "EN 10204 3.1 مع الطلب"]],
    gallery: [["gallery/custom-plates.webp", "صفائح مخصصة مثقبة"], ["gallery/custom-hub.webp", "محور فلنجة مخصص"]],
    process: [["الهندسة", "الأبعاد والثقب والتفاوتات"], ["المادة", "الدرجة والسماكة وتتبع الصهر"], ["التشغيل", "الوجه والثقب والسن والأشكال"], ["الفحص", "الوسم والتقارير ومتطلبات الطرف الثالث"]],
  },
};

function productPage(key) {
  const p = productData[key];
  const quoteCode = {
    "steel-pipes": "steel-pipe",
    "butt-weld-fittings": "butt-weld",
    "flanges": "flange",
    "forged-fittings": "forged",
    "pipe-caps": "pipe-cap",
    "custom-fabrication": "custom",
  }[key];
  return `${head(p.file, p.title, p.description, "workshop.jpg", {
    "@type": "Product",
    name: p.heading,
    description: p.description,
    category: "مكونات أنابيب صناعية",
    brand: { "@id": `${base}/#organization` },
  })}${header(p.file)}
<main>
  <section class="v2-pagehead">
    <div class="wrap v2-pagehead-grid">
      <div>
        <div class="dim">منتج أساسي</div>
        <h1>${p.heading}</h1>
        <p>${p.intro}</p>
      </div>
      <div class="v2-sidenote">أرسل المقاس والمعيار والمادة والكمية. تُراجع البيانات الناقصة قبل إصدار عرض السعر.</div>
    </div>
  </section>
  <section>
    <div class="wrap">
      <article class="v2-product">
        <div class="v2-product-media">
          <img src="../assets/img/${p.image}" width="1600" height="1200" alt="${p.alt}">
          <span class="v2-product-label">Renlong</span>
        </div>
        <div class="v2-product-copy">
          <div class="dim">النطاق الفني</div>
          <h2>${p.heading}</h2>
          <p>${p.intro}</p>
          <div class="v2-spec-list">
            ${p.specs.map(([label, value]) => `<div class="v2-spec-row"><b>${label}</b><span dir="auto">${value}</span></div>`).join("")}
          </div>
          <a class="btn" href="quote-builder.html?product=${quoteCode}">اطلب عرض سعر لهذا البند</a>
        </div>
      </article>
    </div>
  </section>
  <section class="v2-gallery-section">
    <div class="wrap">
      <div class="sechead"><div class="dim">معرض المنتج</div><h2>أشكال ومقاسات متعددة.</h2></div>
      <div class="v2-gallery-grid">
        ${p.gallery.map(([img, caption]) => `<figure><img src="../assets/img/${img}" width="1200" height="900" alt="${caption}" loading="lazy" decoding="async"><figcaption>${caption}</figcaption></figure>`).join("")}
      </div>
    </div>
  </section>
  <section class="band tight">
    <div class="wrap">
      <div class="sechead"><div class="dim on-dark">قائمة الطلب</div><h2>أربع نقاط تجعل العرض قابلاً للمقارنة.</h2></div>
      <div class="v2-process">
        ${p.process.map(([title, text], i) => `<div class="v2-process-step"><span>0${i + 1}</span><h3>${title}</h3><p>${text}</p></div>`).join("")}
      </div>
    </div>
  </section>
  <section class="v2-cta">
    <div class="wrap v2-cta-grid">
      <div><h2>أضف البند إلى طلب عرض السعر.</h2><p>يتحقق النموذج من المعلومات الأساسية ويجهز رسالة منظمة للإرسال.</p></div>
      <div class="actions"><a class="btn" href="quote-builder.html?product=${quoteCode}">أنشئ طلب عرض سعر</a><a class="btn on-dark" href="contact.html">تواصل مع المبيعات</a></div>
    </div>
  </section>
</main>
${footer()}
</body>
</html>`;
}

const home = `${head("index.html", "أنابيب ووصلات وفلنجات فولاذية | Renlong", sharedDescription, "workshop.jpg")}${header("index.html")}
<main>
  <section class="v2-hero home-hero">
    <div class="v2-hero-grid">
      <div class="v2-hero-copy">
        <p class="v2-kicker motion-line">أنابيب ووصلات وفلنجات للتوريد الصناعي</p>
        <h1 class="motion-line">عرض لكل بند. تحقق مقابل الطلب.</h1>
        <p class="v2-hero-lede motion-line">مكونات فولاذ كربوني واستانلس ستيل من 1/2 إلى 48 بوصة، وفق أبعاد ASME وEN، مع شهادة مطحنة EN 10204 3.1.</p>
        <div class="v2-hero-actions motion-line"><a class="btn" href="quote-builder.html">أنشئ طلب عرض سعر</a><a class="btn on-dark" href="products.html">استعرض المنتجات</a></div>
      </div>
      <div class="v2-hero-media">
        <img src="../assets/img/workshop.webp" width="1200" height="891" alt="وصلات كبيرة القطر داخل ورشة رينلونغ في ينشان" fetchpriority="high">
        <div class="v2-hero-caption">وصلات كبيرة القطر مجهزة ومخزنة في ورشة ينشان.</div>
      </div>
    </div>
    <div class="v2-specs" role="group" aria-label="نطاق التوريد">
      <div class="v2-spec"><span>نطاق المقاسات</span><strong dir="ltr">1/2"–48" (DN15–DN1200)</strong></div>
      <div class="v2-spec"><span>المعايير الأساسية</span><strong dir="ltr">ASME B16.9 / B16.5 / B16.11 / B16.47 · EN 10253 / EN 1092-1</strong></div>
      <div class="v2-spec"><span>المواد</span><strong dir="ltr">A234 WPB · A105 · A403 304 / 316 / 321</strong></div>
      <div class="v2-spec"><span>المستندات</span><strong>EN 10204 3.1 مع الطلب</strong></div>
    </div>
  </section>
  <section class="range-section">
    <div class="wrap home-range-layout">
      <div class="range-head">
        <div><div class="dim">نطاق المنتجات</div><h2>ابدأ من الجزء الذي يحتاجه الخط.</h2><p>أربع مجموعات أساسية، لكل مجموعة مواصفات ومسار تسعير بنداً بنداً.</p></div>
        <a class="btn" href="products.html">كل المواصفات</a>
      </div>
      <div class="range">
        <a class="range-card" href="products.html#pipes"><img src="../assets/img/catalog-v4/pipe-tubes.webp" width="1600" height="1200" alt="أنابيب ومواسير فولاذية"><div class="range-body"><div class="range-meta" dir="ltr">1/2"–48"</div><h3>الأنابيب والمواسير</h3><p>سلسة وملحومة ومجلفنة من الفولاذ الكربوني أو الستانلس ستيل.</p></div></a>
        <a class="range-card" href="products.html#butt-welding"><img src="../assets/img/catalog-v4/butt-weld-fittings.webp" width="1600" height="1200" alt="وصلات لحام تناكبي"><div class="range-body"><div class="range-meta" dir="ltr">ASME B16.9 · EN 10253</div><h3>وصلات اللحام التناكبي</h3><p>أكواع وتيهات ومخفضات وأغطية لأنظمة الأنابيب الملحومة.</p></div></a>
        <a class="range-card" href="products.html#flanges"><img src="../assets/img/catalog-v4/flanges.webp" width="1600" height="1200" alt="فلنجات فولاذية"><div class="range-body"><div class="range-meta" dir="ltr">Class 150–2500</div><h3>الفلنجات</h3><p>بعنق لحام وانزلاقية وعمياء وملفوفة ولوحية وفق ASME وEN.</p></div></a>
        <a class="range-card" href="products.html#forged"><img src="../assets/img/catalog-v4/forged-fittings.webp" width="1600" height="1200" alt="وصلات حدادة مقبسية وملولبة"><div class="range-body"><div class="range-meta" dir="ltr">3000 / 6000 LB</div><h3>وصلات الحدادة</h3><p>أكواع وتيهات وكوبلنغات ووصلات مقبسية أو ملولبة وفق ASME B16.11.</p></div></a>
      </div>
    </div>
  </section>
  <section class="buyer-tools-section">
    <div class="wrap">
      <div class="buyer-tools-layout">
        <div class="buyer-tools-intro"><div class="dim">أدوات المشتري</div><h2>من الاستفسار إلى التوثيق.</h2><p>جهّز قائمة البنود، تابع مسار التصدير وافهم شهادة المواد قبل الرد الأول.</p></div>
        <div class="buyer-tools-list">
          <a class="buyer-tool-link" href="quote-builder.html"><span>منشئ طلب العرض</span><div><strong>أنشئ طلباً بنداً بنداً.</strong><p>أضف المنتج والمقاس والمعيار والمادة والكمية، ثم راجع الرسالة قبل إرسالها.</p></div><i aria-hidden="true">+</i></a>
          <a class="buyer-tool-link" href="export-process.html"><span>عملية التصدير</span><div><strong>تابع الطلب من ينشان إلى الميناء.</strong><p>شاهد تسلسل الإنتاج والفحص والتغليف والمستندات قبل الشحن.</p></div><i aria-hidden="true">+</i></a>
          <a class="buyer-tool-link" href="material-certificate.html"><span>دليل الشهادة</span><div><strong>اقرأ شهادة EN 10204 3.1.</strong><p>اختر رقم الصهر والتحليل الكيميائي والاختبارات لمعرفة ما يراجعه المشتري.</p></div><i aria-hidden="true">+</i></a>
        </div>
      </div>
      <div class="gulf-directory" role="group" aria-label="صفحات أسواق الخليج">
        <a class="gulf-market-link" href="uae-pipe-supplier.html"><b>AE</b><div><strong>المشترون في الإمارات</strong><span>مسار عرض سعر لقائمة بنود المشترين والموزعين في الإمارات.</span></div><i aria-hidden="true">+</i></a>
        <a class="gulf-market-link" href="saudi-pipe-supplier.html"><b>SA</b><div><strong>المشترون في السعودية</strong><span>المعايير والمستندات ومتطلبات المشاريع للاستفسارات السعودية.</span></div><i aria-hidden="true">+</i></a>
      </div>
    </div>
  </section>
  <section class="v2-proof">
    <div class="v2-proof-media"><img src="../assets/img/inspection-hi.webp" width="1290" height="944" alt="تيهات ومخفضات فولاذية مجمعة قبل الفحص" loading="lazy" decoding="async"><div class="v2-media-label">ورشة ينشان · تجميع القطع حسب المقاس قبل الفحص والتغليف</div></div>
    <div class="v2-proof-copy">
      <div class="dim">قبل الشحن</div><h2>البضائع والمستندات تتحرك معاً.</h2>
      <div class="v2-proof-list">
        <div class="v2-proof-item"><div><h3>تسعير من القائمة الفعلية</h3><p>يبقى كل مقاس ودرجة ومعيار وكمية في سطر مستقل.</p></div></div>
        <div class="v2-proof-item"><div><h3>الفحص متفق عليه قبل الإنتاج</h3><p>تُثبت متطلبات الوسم والأبعاد والمستندات مع الطلب.</p></div></div>
        <div class="v2-proof-item"><div><h3>EN 10204 3.1 مع الطلب</h3><p>تُسلّم شهادة المطحنة مع البضاعة وتُراجع مقابل نطاق الطلب.</p></div></div>
      </div>
      <div><a class="btn ghost" href="material-certificate.html">اقرأ دليل الشهادة</a></div>
    </div>
  </section>
  <section class="band">
    <div class="wrap">
      <div class="sechead"><div class="dim on-dark">من قائمة البنود إلى التحميل</div><h2>عرض سعر يمكن فحصه بنداً بنداً.</h2><p>حافظ على ارتباط المنتج والشروط والمستندات والتغليف قبل بدء الإنتاج.</p></div>
      <div class="v2-process">
        <div class="v2-process-step"><span>01 / أرسل</span><h3>شارك المتطلبات</h3><p>المنتج والمقاس والمعيار والمادة والكمية وميناء الوصول.</p></div>
        <div class="v2-process-step"><span>02 / راجع</span><h3>أغلق الفجوات</h3><p>تُجمع الأبعاد أو الدرجات أو تعليمات الفحص الناقصة مرة واحدة.</p></div>
        <div class="v2-process-step"><span>03 / سعّر</span><h3>سعر لكل بند</h3><p>يفصل العرض البند والكمية والأساس التجاري والمستندات.</p></div>
        <div class="v2-process-step"><span>04 / شحن</span><h3>افحص وغلّف</h3><p>يُراجع الوسم والفحص والتغليف التصديري مقابل الطلب.</p></div>
      </div>
    </div>
  </section>
  <section class="v2-cta">
    <div class="wrap v2-cta-grid"><div><h2>أرسل الرسم أو القائمة أو رسالة واتساب.</h2><p>سننظم النطاق ونرد بالنقاط الناقصة قبل التسعير.</p></div><div class="actions"><a class="btn" href="quote-builder.html">أنشئ طلب عرض سعر</a><a class="btn on-dark" href="https://wa.me/8613513483281">واتساب</a></div></div>
  </section>
</main>
${footer()}
</body>
</html>`;

const products = `${head("products.html", "المنتجات والمواصفات | Renlong", "الأنابيب ووصلات اللحام التناكبي والفلنجات ووصلات الحدادة مع مواصفات ASME وEN.", "workshop.jpg")}${header("products.html")}
<main>
  <section class="v2-pagehead"><div class="wrap v2-pagehead-grid"><div><div class="dim">نطاق المنتجات</div><h1>مكونات أنابيب بمعيار واضح.</h1><p>ابدأ بالمنتج والمعيار والمادة والكمية المطلوبة. يبقى النطاق مقروءاً حتى إصدار العرض والتحقق من الطلب.</p></div><div class="v2-sidenote">المقاسات والمعايير أدناه إرشادية. تُؤكد المواصفة الفعلية لكل بند عند الطلب.</div></div></section>
  <section><div class="wrap"><div class="v2-products">
    <article class="v2-product" id="pipes"><div class="v2-product-media"><img src="../assets/img/catalog-v4/pipe-tubes.webp" width="1600" height="1200" alt="أنابيب فولاذية"><span class="v2-product-label">أنابيب</span></div><div class="v2-product-copy"><div class="dim">الأنابيب والمواسير</div><h2>الأنابيب مصنفة بالمقاس والدرجة والإنشاء.</h2><p>أنابيب سلسة وملحومة ومجلفنة، مع التحقق من المعيار والقياس والدرجة قبل التسعير.</p><div class="v2-spec-list"><div class="v2-spec-row"><b>المقاس</b><span dir="ltr">1/2"–48" (DN15–DN1200)</span></div><div class="v2-spec-row"><b>الإنشاء</b><span>سلس · ملحوم · مجلفن</span></div><div class="v2-spec-row"><b>المعايير</b><span dir="ltr">API 5L · ASTM A106 / A53 / A312</span></div><div class="v2-spec-row"><b>المستندات</b><span>EN 10204 3.1</span></div></div><a class="btn" href="quote-builder.html?product=steel-pipe">اطلب عرض سعر</a></div></article>
    <article class="v2-product" id="butt-welding"><div class="v2-product-media"><img src="../assets/img/catalog-v4/butt-weld-fittings.webp" width="1600" height="1200" alt="وصلات لحام تناكبي"><span class="v2-product-label">تناكبي</span></div><div class="v2-product-copy"><div class="dim">وصلات اللحام التناكبي</div><h2>أكواع وتيهات ومخفضات وأغطية.</h2><p>وصلات بأطراف مشطوفة ووسم برقم الصهر، تُراجع المواصفة في كل سطر.</p><div class="v2-spec-list"><div class="v2-spec-row"><b>المقاس</b><span dir="ltr">1/2"–48"</span></div><div class="v2-spec-row"><b>المعايير</b><span dir="ltr">ASME B16.9 · EN 10253</span></div><div class="v2-spec-row"><b>المواد</b><span dir="ltr">A234 WPB · A403 WP304 / 316 / 321</span></div><div class="v2-spec-row"><b>المستندات</b><span>EN 10204 3.1</span></div></div><a class="btn" href="quote-builder.html?product=butt-weld">اطلب عرض سعر</a></div></article>
    <article class="v2-product" id="flanges"><div class="v2-product-media"><img src="../assets/img/catalog-v4/flanges.webp" width="1600" height="1200" alt="فلنجات فولاذية"><span class="v2-product-label">فلنجات</span></div><div class="v2-product-copy"><div class="dim">الفلنجات</div><h2>النوع وفئة الضغط والمادة في بند واحد.</h2><p>فلنجات WN وSO وBL وملفوفة ولوحية وملولبة، مع ضبط الوجه والمادة والتشطيب.</p><div class="v2-spec-list"><div class="v2-spec-row"><b>الضغط</b><span dir="ltr">Class 150–2500؛ PN6–PN40</span></div><div class="v2-spec-row"><b>المعايير</b><span dir="ltr">ASME B16.5 / B16.47 · EN 1092-1</span></div><div class="v2-spec-row"><b>المواد</b><span dir="ltr">A105 · F304 · F316</span></div><div class="v2-spec-row"><b>الوجه</b><span dir="ltr">RF · FF · RTJ</span></div></div><a class="btn" href="quote-builder.html?product=flange">اطلب عرض سعر</a></div></article>
    <article class="v2-product" id="forged"><div class="v2-product-media"><img src="../assets/img/catalog-v4/forged-fittings.webp" width="1600" height="1200" alt="وصلات حدادة"><span class="v2-product-label">حدادة</span></div><div class="v2-product-copy"><div class="dim">وصلات الحدادة</div><h2>وصلات صغيرة القطر للخطوط عالية الضغط.</h2><p>وصلات مقبسية أو ملولبة مع التحقق من التجويف والسن والوسم.</p><div class="v2-spec-list"><div class="v2-spec-row"><b>المقاس</b><span dir="ltr">1/8"–4"</span></div><div class="v2-spec-row"><b>الفئة</b><span dir="ltr">3000 / 6000 LB</span></div><div class="v2-spec-row"><b>المعيار</b><span dir="ltr">ASME B16.11</span></div><div class="v2-spec-row"><b>المواد</b><span dir="ltr">A105 · F304 · F316</span></div></div><a class="btn" href="quote-builder.html?product=forged">اطلب عرض سعر</a></div></article>
  </div></div></section>
  <section class="band tight" id="enquiry-routes"><div class="wrap"><div class="sechead"><div class="dim on-dark">مسار الاستفسار</div><h2>ثلاثة مسارات شراء ومراجعة واحدة بنداً بنداً.</h2><p>استخدم المسار المطابق لنطاق الطلب. يبقى كل بند مرتبطاً بصنفه ومواصفته ومتطلبات مستنداته.</p></div><div class="v2-process">
    <div class="v2-process-step"><span>01 / صنف قياسي</span><h3>أرسل المواصفة</h3><p>اذكر شكل المنتج والمقاس والمعيار والدرجة والكمية وأي فئة ضغط أو جدول أو وجه فلنجة أو تجهيز طرف.</p></div>
    <div class="v2-process-step"><span>02 / حزمة مختلطة</span><h3>أبقِ كل بند مستقلاً</h3><p>لا تدمج مقاسات أو درجات أو معايير أو متطلبات فحص مختلفة في وصف كتالوجي واحد.</p></div>
    <div class="v2-process-step"><span>03 / تصنيع حسب الرسم</span><h3>ثبّت إصدار الرسم</h3><p>أرسل إصدار الرسم المعتمد والمادة والسماكة والتفاوتات والوسم ومتطلبات الفحص.</p></div>
  </div><div class="actions" style="margin-top:32px"><a class="btn" href="quote-builder.html">أنشئ طلب عرض سعر بنداً بنداً</a><a class="btn on-dark" href="custom-fabrication.html">راجع نطاقاً حسب الرسم</a></div></div></section>
  <section class="v2-cta"><div class="wrap v2-cta-grid"><div><h2>حوّل قائمة المشتريات إلى طلب منظم.</h2><p>أضف كل بند بمعياره ومادته وكميته ثم أرسل الطلب من الموقع.</p></div><div class="actions"><a class="btn" href="quote-builder.html">أنشئ طلب عرض سعر</a><a class="btn on-dark" href="contact.html">تواصل مع المبيعات</a></div></div></section>
</main>
${footer()}
</body>
</html>`;

const quoteBuilder = `${head("quote-builder.html", "أنشئ طلب عرض سعر للأنابيب والوصلات والفلنجات | Renlong", "أنشئ طلب عرض سعر منظم للأنابيب والوصلات والفلنجات، ثم راجعه وأرسله بالبريد أو واتساب.", "workshop.jpg")}${header("quote-builder.html")}
<main>
  <section class="v2-pagehead"><div class="wrap v2-pagehead-grid"><div><div class="dim">منشئ طلب العرض</div><h1>أنشئ طلب عرض سعر بنداً بنداً.</h1><p>أضف كل صنف مع المقاس والمعيار والمادة والكمية، ثم راجع رسالة الطلب قبل إرسالها.</p></div><div class="v2-sidenote">لا يصدر السعر تلقائياً. تراجع رينلونغ المواصفات وترد بالتوافر والنقاط الناقصة والشروط التجارية.</div></div></section>
  <section class="rfq-principle-band"><div class="wrap"><div class="rfq-principles"><div><span>1 / أضف</span><strong>ابنِ بنود الشراء</strong></div><div><span>2 / راجع</span><strong>اكتشف التفاصيل الناقصة</strong></div><div><span>3 / أرسل</span><strong>بالبريد أو واتساب</strong></div></div></div></section>
  <section class="rfq-section"><div class="wrap rfq-workbench">
    <form class="rfq-sheet" id="rfq-form" novalidate>
      <div class="rfq-sheet-head"><div><h2>مواصفات البنود</h2><p>أكمل المعلومات اللازمة لمراجعة الصنف. يمكن إرفاق الرسومات أو جداول الكميات بعد فتح البريد أو واتساب.</p></div><span id="rfq-line-count" aria-live="polite">بند واحد</span></div>
      <div class="rfq-lines" id="rfq-lines"></div>
      <div class="rfq-sheet-actions"><button class="rfq-add" id="rfq-add-line" type="button">أضف بنداً آخر</button><button class="btn" id="rfq-generate" type="button">أنشئ الطلب</button></div>
      <div class="rfq-buyer">
        <h2>بيانات المشتري والتسليم</h2><p>بيانات التواصل اختيارية وتسهل التعرف على الطلب. لا يرسل هذا النموذج البيانات ولا يخزنها على خادم.</p>
        <div class="rfq-buyer-grid">
          <div class="rfq-field wide"><label for="rfq-buyer-company">اسم شركة المشتري</label><input id="rfq-buyer-company" name="buyer-company" autocomplete="organization" placeholder="اسم الشركة"></div>
          <div class="rfq-field wide"><label for="rfq-buyer-contact">اسم جهة الاتصال</label><input id="rfq-buyer-contact" name="buyer-contact" autocomplete="name" placeholder="الاسم"></div>
          <div class="rfq-field wide"><label for="rfq-buyer-email">البريد أو الهاتف</label><input id="rfq-buyer-email" name="buyer-email" autocomplete="email" placeholder="name@company.com / WhatsApp number"></div>
          <div class="rfq-field wide"><label for="rfq-country">دولة الوصول</label><select id="rfq-country" name="country"><option value="">اختر الدولة</option><option value="United Arab Emirates">الإمارات العربية المتحدة</option><option value="Saudi Arabia">المملكة العربية السعودية</option><option value="Kuwait">الكويت</option><option value="Oman">عمان</option><option value="Qatar">قطر</option><option value="Bahrain">البحرين</option><option value="Other destination">وجهة أخرى</option></select></div>
          <div class="rfq-field wide"><label for="rfq-port">ميناء الوصول</label><input id="rfq-port" name="port" placeholder="مثال: جبل علي، الدمام"></div>
          <div class="rfq-field wide"><label>المستندات المطلوبة</label><div class="rfq-doc-options"><label><input type="checkbox" name="documents" value="EN 10204 3.1" checked> EN 10204 3.1</label><label><input type="checkbox" name="documents" value="تقرير فحص الأبعاد"> تقرير فحص الأبعاد</label><label><input type="checkbox" name="documents" value="فحص طرف ثالث"> فحص طرف ثالث</label><label><input type="checkbox" name="documents" value="شهادة المنشأ"> شهادة المنشأ</label></div></div>
          <div class="rfq-field full"><label for="rfq-notes">متطلبات إضافية</label><textarea id="rfq-notes" name="notes" placeholder="الوسم، الطلاء، التغليف، الجدول الزمني أو متطلبات المشروع"></textarea></div>
        </div>
      </div>
    </form>
    <aside class="rfq-summary"><h2>الطلب المجهز</h2><p>راجع الرسالة الناتجة. للقوائم الطويلة انسخها أو أرفق جدول الكميات الأصلي بعد فتح البريد أو واتساب.</p><pre class="rfq-output empty" id="rfq-output">أكمل بنداً واحداً على الأقل ثم أنشئ الطلب.</pre><div class="rfq-summary-actions"><button class="btn wide" id="rfq-copy" type="button" disabled>انسخ الطلب</button><button class="btn" id="rfq-email" type="button" disabled>البريد</button><button class="btn on-dark" id="rfq-whatsapp" type="button" disabled>واتساب</button></div><div class="rfq-status" id="rfq-status" role="status" aria-live="polite"></div><p class="rfq-privacy">الخصوصية: تُجهز الأداة الرسالة داخل المتصفح فقط، ولا ترفع البيانات أو تخزنها.</p></aside>
  </div></section>
  <section id="line-format"><div class="wrap"><div class="sechead"><div class="dim">معيار المراجعة</div><h2>البند الجاهز للمراجعة يقرأ كمواصفة.</h2><p>استخدم سطراً مستقلاً لكل مقاس أو درجة أو معيار أو فئة ضغط أو جدول أو إصدار رسم مختلف. الأمثلة توضح التنسيق فقط؛ ويُؤكد التوافر والسعر والمستندات مقابل الاستفسار الفعلي.</p></div><table class="v2-detail-table">
    <tr><th>وصلة لحام تناكبي</th><td dir="ltr">90° long-radius elbow · 12 in / DN300 · ASME B16.9 · A234 WPB · SCH40 · 200 pcs</td></tr>
    <tr><th>فلنجة</th><td dir="ltr">Weld-neck flange · 8 in / DN200 · ASME B16.5 · A105 · Class 150 · RF · 40 pcs</td></tr>
    <tr><th>غطاء أنبوب</th><td dir="ltr">Pipe cap · 24 in / DN600 · ASME B16.9 · A234 WPB · SCH40 · 12 pcs</td></tr>
  </table><div class="facts">
    <div><h3>جاهز للمراجعة</h3><p>يظهر شكل المنتج والمقاس والمعيار والدرجة والكمية وأي تفاصيل الفئة أو الجدول أو الوجه.</p></div>
    <div><h3>إعادة توضيح</h3><p>إذا غاب تفصيل مطلوب، يُدرج مقابل البند المتأثر قبل تثبيت الشروط التجارية.</p></div>
    <div><h3>مراجعة رسم مطلوبة</h3><p>للقطع المصنعة حسب الرسم، يُعتمد إصدار الرسم المعتمد قبل الالتزام بالإنتاج وسعر ثابت.</p></div>
    <div><h3>الأساس التجاري محدد</h3><p>تُذكر وجهة الوصول وشرط التسليم وافتراضات التغليف حتى يمكن مقارنة نطاق التسليم على أساس متسق.</p></div>
  </div></div></section>
  <section class="v2-cta"><div class="wrap v2-cta-grid"><div><h2>هل لديك جدول كميات جاهز؟</h2><p>أرسل الملف الأصلي مباشرة. منشئ الطلب مناسب للقوائم القصيرة والمستخدمين على الهاتف.</p></div><div class="actions"><a class="btn" href="mailto:renlongguandao@zohomail.cn?subject=RFQ%20with%20line%20list">أرسل بالبريد</a><a class="btn on-dark" href="https://wa.me/8613513483281?text=I%20have%20a%20line%20list%20for%20quotation.">واتساب</a></div></div></section>
</main>
<template id="rfq-line-template">
  <fieldset class="rfq-line"><legend><span class="rfq-line-number">البند 01</span><button class="rfq-line-remove" type="button">احذف البند</button></legend><div class="rfq-fields">
    <div class="rfq-field"><label>مجموعة المنتج<select data-field="product" required><option value="">اختر</option><option value="Steel pipe / tube">أنابيب / مواسير فولاذية</option><option value="Butt-weld fitting">وصلات لحام تناكبي</option><option value="Flange">فلنجة</option><option value="Forged fitting">وصلة حدادة</option><option value="Pipe cap">غطاء أنبوب</option><option value="Custom fabrication">تصنيع خاص</option></select></label></div>
    <div class="rfq-field wide"><label>الصنف أو الشكل<input data-field="item" required placeholder="مثال: كوع 90 درجة نصف قطر طويل"></label></div>
    <div class="rfq-field"><label>المقاس / DN<input data-field="size" required placeholder="12 in / DN300"></label></div>
    <div class="rfq-field"><label>المعيار<input data-field="standard" required placeholder="ASME B16.9"></label></div>
    <div class="rfq-field"><label>المادة<input data-field="material" required placeholder="A234 WPB"></label></div>
    <div class="rfq-field"><label>الكمية<input data-field="quantity" required placeholder="200 pcs"></label></div>
    <div class="rfq-field wide"><label>السماكة أو الفئة أو الوجه أو الأطراف<input data-field="detail" placeholder="SCH40 / Class 150 RF / BW ends"></label></div>
  </div></fieldset>
</template>
${footer("معلومات طلب العرض تؤكد لكل طلب.")}
<script src="../assets/quote-builder.js?v=20261129-ar3"></script>
</body>
</html>`;

const exportPage = `${head("export-process.html", "من ورشة ينشان إلى ميناء الوصول | Renlong", "تعرّف على مسار الطلب من مراجعة قائمة البنود والإنتاج والفحص والتغليف حتى التجهيز للتصدير قرب ميناء هوانغهوا.", "workshop.jpg")}${header("export-process.html")}
<main>
  <section class="v2-pagehead"><div class="wrap v2-pagehead-grid"><div><div class="dim">عملية التصدير</div><h1>من ورشة ينشان إلى ميناء الوصول.</h1><p>تابع المسار النموذجي من مراجعة المواصفات والإنتاج والفحص والتغليف حتى تجهيز الشحنة.</p></div><div class="v2-sidenote">هذا تسلسل نموذجي. تُؤكد متطلبات الفحص والتغليف والمستندات والمسار الفعلي لكل طلب.</div></div></section>
  <div class="route-banner" role="group" aria-label="مسار التصدير النموذجي"><div class="route-point"><span>الورشة</span><strong>ينشان، تشانغجو</strong></div><div class="route-line" aria-hidden="true"></div><div class="route-point"><span>الوصول للميناء</span><strong>هوانغهوا وموانئ شمال الصين</strong></div><div class="route-line" aria-hidden="true"></div><div class="route-point"><span>التسليم</span><strong>وجهة المشتري</strong></div></div>
  <section class="process-story"><div class="wrap">
    ${[
      ["flange-large.jpg", "العقد يبدأ ببند مقروء", "يبقى شكل المنتج والمقاس والمعيار والدرجة والكمية معاً. تُعاد الأبعاد أو متطلبات الفحص الناقصة قبل التسعير.", ["الصنف والكمية", "المعيار وفئة الضغط أو سماكة الجدار", "الوجهة والمستندات المطلوبة"]],
      ["workshop.webp", "الإنتاج يتبع النطاق المعتمد", "تُنظم التشكيل واللحام والتصنيع والتشطيب حول البند المطلوب، وتتحكم المواصفة في العمل.", ["تجهيز الأطراف والأبعاد", "الدرجة والوسم", "التشطيب المطلوب للطلب"]],
      ["inspection-hi.webp", "الفحص يسجل ما تم التحقق منه", "تُراجع الأبعاد والوسم والمستندات المطلوبة مقابل الطلب. وتُسلّم شهادة EN 10204 3.1 عندما تكون ضمن النطاق.", ["فحوصات بصرية وأبعاد", "نتائج كيميائية وميكانيكية في شهادة المواد", "فحص طرف ثالث أو مشروع عند الاتفاق"]],
      ["galvanized-yard.webp", "الوسم والتغليف يحافظان على وضوح البنود", "تُوسم البضائع وتُغلف للشحن البحري مع تعريف المنتج المتفق عليه.", ["وسم المقاس والفئة والدرجة ورقم الصهر", "تغليف بحزم أو صناديق أو منصات", "علامات التصدير وتحديد قائمة التعبئة"]],
      ["pipe-yard.webp", "تجهيز الشحنة كمستندات مترابطة", "تقع الورشة في ينشان، تشانغجو، مع وصول إلى هوانغهوا وموانئ شمال الصين. يُؤكد المسار النهائي لكل طلب.", ["قائمة التعبئة والفاتورة التجارية", "شهادات المواد والتقارير المتفق عليها", "شهادة المنشأ عند الحاجة"]],
    ].map(([img, title, text, list], i) => `<article class="process-stage"><div class="process-stage-media"><img src="../assets/img/${img}" alt="${title}" loading="lazy" decoding="async"><span>0${i + 1}</span></div><div class="process-stage-copy"><h2>${title}</h2><p>${text}</p><ul>${list.map((item) => `<li>${item}</li>`).join("")}</ul></div></article>`).join("")}
    <div class="document-travel"><div><div class="dim on-dark">حزمة المستندات</div><h2>المستندات تتبع البضائع.</h2></div><div class="document-travel-list"><div><strong>EN 10204 3.1</strong><p>شهادة المواد المطلوبة للطلب.</p></div><div><strong>سجلات الفحص</strong><p>تقارير الاختبارات والفحوصات المكتوبة في الطلب.</p></div><div><strong>قائمة التعبئة</strong><p>تعريف الطرود والبنود للاستلام والجمارك.</p></div><div><strong>المستندات التجارية</strong><p>الفاتورة والمنشأ والمستندات الأخرى المطلوبة.</p></div></div></div>
  </div></section>
  <section class="v2-cta"><div class="wrap v2-cta-grid"><div><h2>ابدأ بندك الأول في منشئ الطلب.</h2><p>أضف الصنف والمقاس والمعيار والمادة والكمية، ثم راجع الطلب وأرسله.</p></div><div class="actions"><a class="btn" href="quote-builder.html">أنشئ طلب عرض سعر</a><a class="btn on-dark" href="material-certificate.html">اقرأ شهادة 3.1</a></div></div></section>
</main>
${footer("تُؤكد متطلبات الفحص والتغليف والمسار لكل طلب.")}
</body>
</html>`;

const certificatePage = `${head("material-certificate.html", "دليل شهادة المواد EN 10204 3.1 | Renlong", "تعرّف على ما تتضمنه شهادة المواد EN 10204 3.1 وكيف يرتبط رقم الصهر وتحليل المواد والنتائج الميكانيكية بالطلب.", "inspection.jpg")}${header("material-certificate.html")}
<main>
  <section class="v2-pagehead"><div class="wrap v2-pagehead-grid"><div><div class="dim">دليل الشهادة</div><h1>اقرأ الشهادة مقابل الطلب.</h1><p>تربط شهادة المواد EN 10204 3.1 البضائع الموردة بدفعة المواد المفحوصة ونتائج الاختبار المسجلة.</p></div><div class="v2-sidenote">اختر حقلاً في المستند التوضيحي لمعرفة ما يراجعه المشتري ولماذا يهمه.</div></div></section>
  <div class="certificate-note"><div class="wrap"><strong>مستند توضيحي فقط.</strong> يشرح هذا الجزء بنية شهادة EN 10204 3.1 ولا يمثل شهادة صادرة أو سجلاً لمنتج معين.</div></div>
  <section class="certificate-workspace"><div class="wrap">
    <div class="certificate-document" role="group" aria-label="نموذج توضيحي لشهادة مواد EN 10204 3.1">
      <div class="certificate-doc-head"><div><strong>HEBEI RENLONG</strong><span>PIPE FITTINGS CO., LTD.</span></div><b>EN 10204<br>3.1</b></div>
      <div class="certificate-doc-title"><h2>Inspection certificate</h2><p>هيكل حقول توضيحي لشهادة اختبار المواد.</p></div>
      <div class="certificate-fields">
        ${[
          ["type", "نوع المستند", "شهادة فحص EN 10204 3.1", "نوع المستند والمعيار", "تحدد الشهادة نوع مستند الفحص وإقرار EN 10204 3.1.", "يتأكد المشتري من أن نوع الشهادة المطلوب هو نفسه المشار إليه في الاستفسار وأمر الشراء."],
          ["maker", "الجهة المصنعة", "Hebei Renlong / Yanshan works", "الجهة المصنعة والورشة", "يحدد المستند الشركة المصنعة وموقع الإنتاج.", "يمكن أن يشترط أمر الشراء مطابقة المصنع والورشة للمورد المعتمد."],
          ["order", "المرجع", "Certificate no. [per order] / PO [buyer reference]", "رقم الشهادة والطلب", "يرتبط رقم الشهادة بأمر الشراء والفاتورة أو نطاق التسليم.", "يستطيع المشتري تتبع المستند إلى الشحنة بدلاً من استلام شهادة عامة."],
          ["product", "نطاق المنتج", "[Product] · [Size] · [ASME or EN standard] · [Grade]", "المنتج والمعيار", "يُذكر شكل المنتج والمقاس والمعيار والدرجة الموردة.", "يجب أن تصف الشهادة البضائع الفعلية وليس مجموعة منتجات مشابهة فقط."],
          ["heat", "رقم الصهر", "[Traceable heat number]", "رقم الصهر", "يربط رقم الصهر نتائج الشهادة بدفعة المواد ووسم البضائع.", "هذه حلقة التتبع العملية بين المستند والوسم الفيزيائي ونتائج الفحص."],
          ["chemical", "التحليل الكيميائي", "C · Mn · Si · P · S · alloying elements", "التركيب الكيميائي", "تُقارن النتائج الكيميائية المقاسة بحدود درجة المادة المطلوبة.", "اسم الدرجة وحده لا يكفي؛ يجب أن تظهر النتائج ما تم فحصه."],
          ["mechanical", "الاختبارات الميكانيكية", "Tensile · yield · elongation · impact", "النتائج الميكانيكية", "تُسجل نتائج الشد والخضوع والاستطالة وأي اختبارات أخرى مطلوبة.", "يمكن للمشتري التحقق من أن الخصائص المسجلة تلبي الدرجة والمتطلبات."],
          ["signature", "الفحص والإصدار", "Authorised inspection and date", "الفحص والاعتماد", "يحمل المستند اعتماد الفحص أو الجودة وأي ملاحظات اختبار إضافية متفق عليها.", "يتأكد المشتري من أن الشهادة مكتملة ومرتبطة بالبضائع المفحوصة."],
        ].map(([key, label, val, title, detail, why]) => `<button class="certificate-field" type="button" data-cert-field="${key}" aria-pressed="false" data-title="${title}" data-detail="${detail}" data-why="${why}"><span>${label}</span><strong dir="auto">${val}</strong><i aria-hidden="true">+</i></button>`).join("")}
      </div>
      <div class="certificate-signature"><div><span></span>جهة الفحص</div><div><span></span>التاريخ / إصدار الشهادة</div></div>
    </div>
    <aside class="certificate-explainer" aria-live="polite"><span>الحقل المحدد</span><h2 id="cert-detail-title">نوع المستند والمعيار</h2><p id="cert-detail-text">تحدد الشهادة نوع مستند الفحص وإقرار EN 10204 3.1.</p><p class="cert-why" id="cert-detail-why">يتأكد المشتري من أن نوع الشهادة المطلوب هو نفسه المشار إليه في الاستفسار وأمر الشراء.</p></aside>
  </div></section>
  <section class="v2-cta"><div class="wrap v2-cta-grid"><div><h2>هل تحتاج مستندات 3.1 في العرض؟</h2><p>اذكر الدرجة والمعيار ونطاق المستند في كل بند. تصدر الشهادة الرسمية للطلب الفعلي.</p></div><div class="actions"><a class="btn" href="quote-builder.html">أنشئ طلب عرض سعر</a><a class="btn on-dark" href="export-process.html">تعرّف على عملية التصدير</a></div></div></section>
</main>
${footer("تنطبق الشهادة الصادرة على الطلب المورّد فعلياً.")}
<script src="../assets/certificate-viewer.js?v=20261129-ar1"></script>
</body>
</html>`;

function marketPage({ file, title, desc, countryKicker, h1, intro, image, imageAlt, imageNote, facts, bodyTitle, paragraphs, checklist, ctaTitle, ctaText, marketCode }) {
  return `${head(file, title, desc, "workshop.jpg", {
    "@type": "Service",
    name: title,
    provider: { "@id": `${base}/#organization` },
    areaServed: countryKicker,
    description: desc,
  })}${header(file)}
<main>
  <section class="market-hero">
    <div class="market-copy"><p class="v2-kicker">${countryKicker}</p><h1>${h1}</h1><p>${intro}</p><div class="market-actions"><a class="btn" href="quote-builder.html?market=${marketCode}">أنشئ طلب عرض سعر</a><a class="btn on-dark" href="https://wa.me/8613513483281?text=I%20need%20a%20quotation.">اسأل عبر واتساب</a></div></div>
    <div class="market-hero-media"><img src="../assets/img/${image}" width="1290" height="944" alt="${imageAlt}" fetchpriority="high"><span>${imageNote}</span></div>
  </section>
  <div class="market-facts" role="group" aria-label="نطاق التوريد">${facts.map(([label, value]) => `<div><span>${label}</span><strong dir="auto">${value}</strong></div>`).join("")}</div>
  <section class="market-body"><div class="wrap">
    <div class="market-split"><div><div class="dim">ابدأ من البند</div><h2>${bodyTitle}</h2>${paragraphs.map((p) => `<p>${p}</p>`).join("")}</div><div class="market-checklist"><h2>أرسل هذه التفاصيل</h2><ul>${checklist.map((item) => `<li>${item}</li>`).join("")}</ul></div></div>
    <div class="market-product-links">
      <a href="products.html#pipes"><div><strong>الأنابيب والمواسير</strong><span>سلسة وملحومة ومجلفنة</span></div><i aria-hidden="true">+</i></a>
      <a href="products.html#butt-welding"><div><strong>وصلات اللحام التناكبي</strong><span>أكواع وتيهات ومخفضات وأغطية</span></div><i aria-hidden="true">+</i></a>
      <a href="products.html#flanges"><div><strong>الفلنجات الفولاذية</strong><span dir="ltr">ASME B16.5 / B16.47 · EN 1092-1</span></div><i aria-hidden="true">+</i></a>
      <a href="products.html#forged"><div><strong>وصلات الحدادة</strong><span>مقبسية وملولبة، 3000 / 6000 LB</span></div><i aria-hidden="true">+</i></a>
    </div>
  </div></section>
  <section class="market-cta"><div class="wrap"><div><h2>${ctaTitle}</h2><p>${ctaText}</p></div><div class="actions"><a class="btn" href="quote-builder.html?market=${marketCode}">أنشئ طلب عرض سعر</a><a class="btn on-dark" href="contact.html">تواصل مع المبيعات</a></div></div></section>
</main>
${footer()}
</body>
</html>`;
}

const uaePage = marketPage({
  file: "uae-pipe-supplier.html",
  title: "مورد أنابيب ووصلات وفلنجات في الإمارات | Renlong",
  desc: "أنابيب ووصلات لحام وفلنجات ووصلات حدادة لموزعي ومشتري المشاريع في الإمارات، مع طلب عرض سعر بنداً بنداً.",
  countryKicker: "الإمارات العربية المتحدة / توريد الخليج",
  h1: "مكونات أنابيب لموزعي ومشتري المشاريع في الإمارات.",
  intro: "اطلب الأنابيب ووصلات اللحام والفلنجات ووصلات الحدادة من قائمة بنود واحدة، مع إبقاء المعيار والدرجة والمستندات واضحة لكل صنف.",
  image: "workshop.webp",
  imageAlt: "مكونات أنابيب كبيرة القطر داخل ورشة رينلونغ",
  imageNote: "يمكن أن تبقى طلبات الوصلات والفلنجات المختلطة مفصلة من الاستفسار حتى التغليف.",
  facts: [["نطاق المنتجات", "أنابيب ووصلات وفلنجات وحدادة"], ["نطاق المقاسات", '1/2"–48"'], ["المعايير الأساسية", "أبعاد ASME وEN"], ["المستندات", "EN 10204 3.1 مع الطلب"]],
  bodyTitle: "عرض السعر المفيد في الإمارات يبدأ بقائمة البنود.",
  paragraphs: ["لجبل علي أو أبوظبي أو أي وجهة أخرى في الإمارات، يحتاج عرض السعر إلى الصنف والمقاس والمعيار والمادة والكمية وميناء الوصول والأساس التجاري.", "تُحفظ الطلبات المختلطة بنداً بنداً حتى لا يختفي نوع الوصلة أو جدول الأنبوب أو وجه الفلنجة أو الدرجة أو المستندات داخل سعر إجمالي واحد."],
  checklist: ["شكل المنتج والكمية", "NPS أو DN والزاوية أو نصف القطر أو فئة الضغط", "ASME أو EN أو مواصفة المشروع", "درجة المادة والسماكة أو الجدول", "ميناء الوصول وشرط التسليم", "متطلبات الشهادة والفحص"],
  ctaTitle: "أرسل قائمة بنودك للإمارات.",
  ctaText: "يجهز منشئ الطلب بنية الأصناف أولاً، ثم يمكن إرسال جدول الكميات أو الرسم بعد فتح البريد أو واتساب.",
  marketCode: "UAE",
});

const saudiPage = marketPage({
  file: "saudi-pipe-supplier.html",
  title: "مورد أنابيب ووصلات وفلنجات في السعودية | Renlong",
  desc: "أنابيب ووصلات لحام وفلنجات ووصلات حدادة للمشترين الصناعيين في السعودية، مع توضيح المعايير والمتطلبات قبل العرض.",
  countryKicker: "المملكة العربية السعودية / التوريد الصناعي",
  h1: "مكونات أنابيب للمشترين الصناعيين في السعودية.",
  intro: "أرسل قائمة بنود للأنابيب الكربونية أو الستانلس ستيل ووصلات اللحام والفلنجات ووصلات الحدادة، مع إظهار المعيار ومستندات المشروع لكل بند.",
  image: "inspection-hi.webp",
  imageAlt: "وصلات فولاذية مجمعة للفحص في ورشة رينلونغ",
  imageNote: "تُراجع متطلبات المشروع مقابل الصنف ونطاق الطلب الفعلي.",
  facts: [["نطاق المنتجات", "أنابيب ووصلات وفلنجات وحدادة"], ["نطاق المقاسات", '1/2"–48"'], ["المعايير الأساسية", "ASME وEN ومواصفات المشاريع"], ["المستندات", "EN 10204 3.1 مع الطلب"]],
  bodyTitle: "اذكر المعيار ومسار المطابقة.",
  paragraphs: ["للدمام أو الجبيل أو جدة أو الرياض أو أي وجهة سعودية، أبقِ الصنف والمقاس والمعيار والمادة والكمية والوجهة معاً في الاستفسار.", "إذا كان الطلب يتطلب SABER أو مسار مطابقة خاصاً بالمشروع، فأدرج نطاق المنتج قبل عرض السعر حتى يمكن مراجعة المتطلب مقابل الطلب الفعلي."],
  checklist: ["شكل المنتج والكمية", "ASME أو EN أو مواصفة المشروع", "درجة المادة والسماكة أو فئة الضغط", "المدينة أو ميناء الوصول", "الفحص والوسم ونطاق المستندات", "أي متطلب SABER أو مسار مشروع"],
  ctaTitle: "أرسل قائمة بنودك للسعودية.",
  ctaText: "يجهز منشئ الطلب بنية الأصناف، ويمكن إرسال مواصفات المشروع والرسومات عبر البريد أو واتساب.",
  marketCode: "SA",
});

const contact = `${head("contact.html", "اطلب عرض سعر للأنابيب والوصلات والفلنجات | Renlong", "أرسل قائمة البنود أو الرسم أو رسالة واتساب لفريق رينلونغ للحصول على عرض منظم.", "workshop.jpg")}${header("contact.html")}
<main>
  <section class="v2-contact-intro"><div class="v2-contact-copy"><p class="v2-kicker motion-line">اطلب عرض سعر</p><h1 class="motion-line">أرسل المقاسات. واحصل على رد مفصّل.</h1><p class="motion-line">أرفق الرسم أو جدول الكميات بعد فتح البريد. سنحدد تفاصيل العرض الناقصة قبل التسعير.</p></div><div class="v2-contact-photo"><img src="../assets/img/custom-flange-machining.jpg" alt="فلنجة كبيرة قيد التشغيل في ورشة رينلونغ" fetchpriority="high"></div></section>
  <div class="wrap v2-contact-layout"><section class="v2-contact-details"><h2>تحدث مع المبيعات.</h2><div class="v2-contact-actions">
    <a class="v2-contact-action" href="quote-builder.html"><span>طلب منظم</span><strong>أنشئ طلب عرض سعر بنداً بنداً</strong></a>
    <a class="v2-contact-action" href="https://wa.me/8613513483281"><span>واتساب</span><strong dir="ltr">+86 135 1348 3281</strong></a>
    <a class="v2-contact-action" href="mailto:renlongguandao@zohomail.cn"><span>البريد الإلكتروني</span><strong dir="ltr">renlongguandao@zohomail.cn</strong></a>
    <a class="v2-contact-action" href="tel:+8613513483281"><span>الهاتف</span><strong dir="ltr">+86 135 1348 3281</strong></a>
  </div><table class="v2-detail-table"><tr><th>الشركة</th><td>Hebei Renlong Pipe Fittings Co., Ltd.</td></tr><tr><th>العنوان</th><td>طريق يانتا، مقاطعة ينشان، تشانغجو، خبي 061300، الصين</td></tr><tr><th>جهة الاتصال</th><td>Xiang Zhang، مدير المبيعات</td></tr><tr><th>وقت الرد المعتاد</th><td>خلال 24 ساعة</td></tr></table></section></div>
  <section class="band tight"><div class="wrap"><div class="sechead"><div class="dim on-dark">مسار الطلب</div><h2>من الاستفسار إلى التحميل.</h2></div><div class="v2-process"><div class="v2-process-step"><span>01 / استلام</span><h3>استلم القائمة</h3><p>الصنف والمقاس والمعيار والمادة والكمية.</p></div><div class="v2-process-step"><span>02 / مراجعة</span><h3>أغلق الفجوات</h3><p>تُوضح الأبعاد وتعليمات الفحص والتغليف الناقصة.</p></div><div class="v2-process-step"><span>03 / تسعير</span><h3>سعر لكل بند</h3><p>يحافظ العرض على بنية قائمة المشتري.</p></div><div class="v2-process-step"><span>04 / شحن</span><h3>افحص وغلّف</h3><p>يُراجع الوسم والمستندات والتغليف مقابل الطلب.</p></div></div></div></section>
</main>
${footer()}
</body>
</html>`;

const quality = `${head("quality.html", "الفحص والاختبار وشهادة EN 10204 3.1 | Renlong", "تغطي مراقبة الجودة الاختبارات الميكانيكية والكيميائية والأبعاد، وتُسلّم شهادة EN 10204 3.1 مع الطلب.", "inspection.jpg")}${header("quality.html")}
<main>
  <section class="v2-pagehead"><div class="wrap v2-pagehead-grid"><div><div class="dim">مراقبة الجودة</div><h1>كيف تُفحص كل دفعة.</h1><p>تُصنع الدفعة وفق المعيار المطلوب وتُختبر، وترافق نتائج الفحص الشحنة.</p></div><div class="v2-sidenote">تُحدد الاختبارات والمستندات المطلوبة لكل طلب. الشهادات العامة لا تستبدل متطلبات أمر الشراء.</div></div></section>
  <section><div class="wrap"><div class="shots">
    <figure><img src="../assets/img/tee-large.jpg" width="1200" height="900" alt="تيهات مغلفة ومجمعة حسب بند الطلب" loading="lazy" decoding="async"><figcaption>تجميع الوصلات حسب بند الطلب قبل الفحص والشحن.</figcaption></figure>
    <figure><img src="../assets/img/elbow-carbon.webp" alt="وصلات كربونية مرتبة حسب المقاس والشكل" loading="lazy" decoding="async"><figcaption>ترتيب الوصلات حسب المقاس والشكل قبل التغليف.</figcaption></figure>
  </div></div></section>
  <section style="padding-top:0"><div class="wrap"><h2>الفحص والاختبار الداخلي</h2><table class="data" style="margin-top:18px"><thead><tr><th scope="col">الفحص</th><th scope="col">ما يغطيه</th></tr></thead><tbody>
    <tr><td>اختبار الشد</td><td>مقاومة الشد ومقاومة الخضوع والاستطالة لمادة الدفعة.</td></tr>
    <tr><td>اختبار الصدم</td><td>طاقة صدم شاربي عندما تتطلبها درجة المادة أو العميل.</td></tr>
    <tr><td>اختبار الانحناء</td><td>قابلية اللحامات والوصلات المشكّلة للانحناء.</td></tr>
    <tr><td>الاختبار الهيدروستاتيكي</td><td>إحكام الوصلات والأنابيب تحت الضغط عند الطلب.</td></tr>
    <tr><td>الموجات فوق الصوتية</td><td>سماكة الجدار في النقاط المطلوبة مقابل الرسم.</td></tr>
    <tr><td>تحليل الطيف</td><td>التركيب الكيميائي للتأكد من مطابقة الصهر للدرجة المطلوبة.</td></tr>
  </tbody></table></div></section>
  <section class="band"><div class="wrap"><div class="sechead"><div class="dim on-dark">المستندات</div><h2>أوراق ترافق البضائع.</h2></div><div class="facts">
    <div><h3>شهادة اختبار المواد</h3><p>EN 10204 3.1 لكل دفعة مع نتائج كيميائية وميكانيكية ورقم صهر يطابق الوسم.</p></div>
    <div><h3>تقارير الفحص</h3><p>سجلات الأبعاد والسماكة وتقارير أي اختبار مكتوب في الطلب.</p></div>
    <div><h3>مستندات الشحن</h3><p>قائمة تعبئة وفاتورة تجارية وشهادة منشأ والوسم المتفق عليه عند الحاجة.</p></div>
    <div><h3>مستندات الجودة</h3><p>شهادة EN 10204 3.1 وسجلات الفحص مع كل دفعة، ومستندات أخرى عند الطلب.</p></div>
  </div></div></section>
  <section id="traceability-chain"><div class="wrap"><div class="sechead"><div class="dim">التتبع</div><h2>التتبع سلسلة مستندات، وليس شهادة منفردة.</h2><p>تكون حزمة المستندات مفيدة عندما يمكن مطابقة بند الطلب وسجل المادة وسجل الفحص والوسم الفيزيائي بعضها ببعض.</p></div><table class="v2-detail-table">
    <tr><th>بند الطلب</th><td>الصنف والمقاس وفئة الضغط أو الجدول ودرجة المادة والكمية والمعيار.</td></tr>
    <tr><th>سجل المادة</th><td>رقم الصهر والتركيب الكيميائي والنتائج الميكانيكية للدفعة المرجعية.</td></tr>
    <tr><th>سجل الفحص</th><td>الاختبارات والقراءات المطلوبة في الطلب، مع مراجعة النتائج مقابل المتطلب المحدد.</td></tr>
    <tr><th>الوسم والتغليف</th><td>تعريف الصنف ورقم الصهر على البضاعة يطابقان سجل الفحص وقائمة التعبئة.</td></tr>
  </table><p style="margin-top:22px"><a class="v2-textlink" href="material-certificate.html">اقرأ كيف يتحقق المشتري من شهادة EN 10204 3.1</a></p></div></section>
  <section id="certificates"><div class="wrap"><div class="sechead"><div class="dim">مستندات الشركة</div><h2>الترخيص والشهادات.</h2><p><a class="v2-textlink" href="material-certificate.html">اقرأ دليل شهادة المواد EN 10204 3.1</a></p></div><div class="docs">
    <figure><a href="../assets/img/certs/business-license.jpg" target="_blank" rel="noopener"><img src="../assets/img/certs/business-license.jpg" alt="الترخيص التجاري" loading="lazy"></a><figcaption><b>الترخيص التجاري</b></figcaption></figure>
    <figure><a href="../assets/img/certs/ecm-ce-certificate.jpg" target="_blank" rel="noopener"><img src="../assets/img/certs/ecm-ce-certificate.jpg" alt="شهادة المطابقة" loading="lazy"></a><figcaption><b>شهادة المطابقة</b></figcaption></figure>
    <figure><a href="../assets/img/certs/iso9001-en-2025.jpg" target="_blank" rel="noopener"><img src="../assets/img/certs/iso9001-en-2025.jpg" alt="شهادة نظام إدارة الجودة، النسخة الإنجليزية" loading="lazy"></a><figcaption><b>شهادة نظام إدارة الجودة، النسخة الإنجليزية</b></figcaption></figure>
    <figure><a href="../assets/img/certs/iso9001-zh-2025.jpg" target="_blank" rel="noopener"><img src="../assets/img/certs/iso9001-zh-2025.jpg" alt="شهادة نظام إدارة الجودة، النسخة الصينية" loading="lazy"></a><figcaption><b>شهادة نظام إدارة الجودة، النسخة الصينية</b></figcaption></figure>
    <figure><a href="../assets/img/certs/foreign-trade-registration.jpg" target="_blank" rel="noopener"><img src="../assets/img/certs/foreign-trade-registration.jpg" alt="تسجيل حق التجارة الخارجية" loading="lazy"></a><figcaption><b>تسجيل حق التجارة الخارجية</b></figcaption></figure>
    <figure><a href="../assets/img/certs/credit-code.jpg" target="_blank" rel="noopener"><img src="../assets/img/certs/credit-code.jpg" alt="شهادة الرمز الائتماني" loading="lazy"></a><figcaption><b>شهادة الرمز الائتماني</b></figcaption></figure>
  </div></div></section>
  <section><div class="wrap"><div class="sechead"><div class="dim">الوسم والتغليف</div><h2>كيف تصل البضائع.</h2></div><div class="facts">
    <div><h3>الوسم</h3><p>المقاس والفئة والدرجة ورقم الصهر على البضاعة، مع علامات العميل والشحن حسب الطلب.</p></div>
    <div><h3>التغليف</h3><p>على شكل حزم أو صناديق أو منصات، مع معالجة الأخشاب وفق قواعد الوجهة.</p></div>
    <div><h3>التحميل</h3><p>تحميل من هوانغهوا وموانئ شمال الصين الأخرى مع توحيد مستندات المنتجات.</p></div>
  </div></div></section>
  <section class="band tight"><div class="wrap"><div class="sechead"><div class="dim on-dark">الخطوة التالية</div><h2>هل تحتاج اختباراً أو شهادة غير مذكورة؟</h2><p>اذكرها في مرحلة الاستفسار لنؤكد الإمكانية والتكلفة.</p></div><div class="actions"><a class="btn" href="quote-builder.html">أنشئ طلب عرض سعر</a></div></div></section>
</main>
${footer("تُسلّم مستندات الجودة مقابل استفسار وطلب محددين.")}
</body>
</html>`;

const about = `${head("about.html", "نبذة عن هيبي رينلونغ لتركيبات الأنابيب | Renlong", "تأسست رينلونغ في ينشان، تشانغجو عام 2014 وتصنع الأنابيب والوصلات والفلنجات قرب ميناء هوانغهوا للمشترين الصناعيين.", "workshop.jpg")}${header("about.html")}
<main>
  <section class="pagehead"><div class="wrap"><div class="sechead"><div class="dim">الشركة</div><h1>ورشة وصلات في ينشان، خبي.</h1><p>تأسست عام 2014 في ينشان، تشانغجو، إحدى قواعد الأكواع والوصلات في الصين. رأس المال المسجل 36 مليون يوان، والموقع قريب من ميناء هوانغهوا والطرق السريعة والسكك.</p></div></div></section>
  <section style="padding-top:48px"><div class="wrap"><table class="data"><tbody>
    <tr><td>الشركة</td><td>Hebei Renlong Pipe Fittings Co., Ltd.</td></tr><tr><td>التأسيس</td><td>سبتمبر 2014</td></tr><tr><td>رأس المال المسجل</td><td>36,000,000 يوان صيني</td></tr><tr><td>الورشة</td><td>طريق يانتا، مقاطعة ينشان، تشانغجو، خبي 061300، الصين</td></tr><tr><td>النطاق</td><td>وصلات لحام تناكبي وحدادة وفلنجات وتصنيع فلنجات حسب الرسم وأغطية وأنابيب وكراسي تفريعات</td></tr><tr><td>أسواق التصدير</td><td>الشرق الأوسط وجنوب شرق آسيا وأفريقيا وأوروبا والأمريكتان، أكثر من 20 دولة</td></tr>
  </tbody></table></div></section>
  <section class="tight"><div class="wrap"><div class="sechead"><div class="dim">سجل الورشة</div><h2>مشاهد الإنتاج والفحص والتجهيز من ورشة ينشان.</h2></div><div class="shots">
    <figure><img src="../assets/img/pipe-yard.jpg" width="1200" height="900" alt="أنابيب فولاذية في المخزون" loading="lazy" decoding="async"><figcaption>أنابيب فولاذية.</figcaption></figure>
    <figure><img src="../assets/img/flange-large.jpg" width="500" height="336" alt="فلنجة فولاذية كبيرة في المخزون" loading="lazy" decoding="async"><figcaption>فلنجات في المخزون.</figcaption></figure>
    <figure><img src="../assets/img/pipe-galvanized.webp" width="1200" height="900" alt="أنابيب ووصلات مجلفنة مجهزة للتصدير" loading="lazy" decoding="async"><figcaption>أنابيب ووصلات مجلفنة مجهزة للتصدير.</figcaption></figure>
    <figure><img src="../assets/img/inspection-hi.webp" width="1290" height="944" alt="وصلات فولاذية مجمعة حسب المقاس قبل الفحص" loading="lazy" decoding="async"><figcaption>وصلات مجمعة حسب المقاس قبل الفحص.</figcaption></figure>
    <figure><img src="../assets/img/elbow-heavywall.jpg" width="500" height="495" alt="أكواع ذات جدار سميك مجهزة للتغليف" loading="lazy" decoding="async"><figcaption>أكواع ذات جدار سميك مجهزة للتغليف.</figcaption></figure>
    <figure><img src="../assets/img/custom-flange-machining.jpg" width="1000" height="750" alt="فلنجة كبيرة مخصصة قيد التشغيل في ورشة رينلونغ" loading="lazy" decoding="async"><figcaption>تشغيل فلنجة كبيرة مخصصة في الورشة.</figcaption></figure>
  </div></div></section>
  <section><div class="wrap"><div class="sechead"><div class="dim">ماذا تفعل الورشة</div><h2>الإنتاج والتشطيب والفحص في مكان واحد.</h2></div><div class="facts">
    <div><h3>التشكيل واللحام</h3><p>أكواع وانحناءات وتيهات ومخفضات وأغطية ورؤوس بأنواع تجهيز الأطراف المطلوبة.</p></div>
    <div><h3>التشغيل والتشطيب</h3><p>تجهيز وثقب الفلنجات، قطع السن وقياسه، والطلاء أو الجلفنة.</p></div>
    <div><h3>الفحص</h3><p>فحوصات كيميائية وميكانيكية وأبعاد في مختبرنا، تُسجل لكل دفعة.</p></div>
    <div><h3>التعبئة والشحن</h3><p>وسم وتغليف للشحن البحري وتوحيد المنتجات ضمن مجموعة مستندات واحدة.</p></div>
  </div></div></section>
  <section class="band tight"><div class="wrap"><div class="sechead"><div class="dim on-dark">الخطوة التالية</div><h2>تعال بقائمة مقاسات، واخرج بعرض سعر.</h2></div><div class="actions"><a class="btn" href="quote-builder.html">أنشئ طلب عرض سعر</a><a class="btn on-dark" href="export-process.html">شاهد عملية التصدير</a><a class="btn on-dark" href="products.html">استعرض المنتجات</a></div></div></section>
</main>
${footer("تُسعّر المواصفات لكل طلب، وتعرض الصور إنتاجاً نموذجياً.")}
</body>
</html>`;

const insights = `${head("insights.html", "قائمة التحقق لعرض سعر الأنابيب والوصلات | Renlong", "دليل عملي لبناء قائمة بنود واضحة للأنابيب ووصلات اللحام والفلنجات ووصلات الحدادة.", "workshop.jpg")}${header("insights.html")}
<main><article>
  <header class="v2-article-head"><div class="wrap"><div class="v2-article-meta"><span>ملاحظة فنية</span><span>مراجعة 29 نوفمبر 2026</span><span>قراءة 6 دقائق</span></div><h1>ما يحتاجه طلب عرض سعر الوصلات قبل أن يصبح السعر مفيداً.</h1><p class="v2-article-deck">قد يبدو البند مكتملاً ومع ذلك تنقصه تفصيلة تغيّر المادة أو الفحص أو التغليف أو الأساس التجاري.</p></div></header>
  <div class="wrap v2-article-layout"><div class="v2-article-body">
    <h2>سعّر الصنف، لا اسم الفئة.</h2><p>عبارة «كوع 90 درجة» ليست وصفاً شرائياً مكتملاً. يمكن لمشترين استخدام الكلمات نفسها مع احتياجات مختلفة في الأبعاد والمعيار والدرجة والاختبارات والتغليف.</p>
    <blockquote>أسرع عرض ليس أول عرض يُكتب، بل العرض الذي لا يحتاج إلى إعادة بنائه بعد توضيح المواصفة.</blockquote>
    <h2>استخدم سطراً مستقلاً لكل صنف تسليم.</h2><p>عندما يتغير المقاس أو فئة الضغط أو درجة المادة أو نوع الطرف، أنشئ سطراً جديداً. لا تدمج الاختلافات في بند واحد باسم «حزمة وصلات».</p>
    <div class="v2-line-example"><span>البند 01</span> · 200 قطعة · كوع 90 درجة نصف قطر طويل · 12 بوصة · ASME B16.9 · ASTM A234 WPB · جدول الأنبوب المطابق يؤكد لاحقاً · الوسم والفحص يؤكدان لاحقاً</div>
    <p>هذا مثال غير مكتمل؛ وظيفته إظهار الفجوات: جدول الأنبوب والوسم ومتطلبات الفحص ما زالت بحاجة إلى قرار.</p>
    <h2>الحقول التي تغيّر السعر.</h2><ul class="v2-article-list">
      <li><strong>شكل المنتج</strong><span>كوع أو تيه أو مخفض أو غطاء أو فلنجة أو أنبوب أو وصلة حدادة.</span></li>
      <li><strong>المقاس والهندسة</strong><span>NPS أو DN والزاوية ونصف القطر والمقاس المخفض ونوع الوجه أو الطرف.</span></li>
      <li><strong>المعيار الحاكم</strong><span>مواصفة المشروع ومرجع ASME أو EN وأي متطلب إضافي.</span></li>
      <li><strong>درجة المادة</strong><span>اذكر الدرجة في كل سطر ولا تفترض درجة واحدة لحزمة مختلطة.</span></li>
      <li><strong>الكمية والوحدة</strong><span>قطع أو أمتار أو مجموعات، وليس الوزن الإجمالي فقط.</span></li>
      <li><strong>الفحص والمستندات</strong><span>تقارير الاختبار والوسم وفحص الطرف الثالث.</span></li>
      <li><strong>التغليف والوجهة</strong><span>التغليف التصديري وميناء الوصول وأي قيد تحميل.</span></li>
      <li><strong>الأساس التجاري</strong><span>شرط التسليم والعملة وتوقعات التسليم وصلاحية السعر.</span></li>
    </ul>
    <h2>اربط الوصلة بالأنبوب.</h2><p>إذا كان الأنبوب مطلوباً وفق جدول محدد، فاذكر ما إذا كانت الوصلة يجب أن تتبعه أو تتبع سماكة مستقلة أو رسماً معتمداً.</p>
    <h2>افصل المعيار عن متطلب المشروع.</h2><p>يحدد المعيار متطلب المنتج العام، وقد يضيف المشروع وسماً أو فحصاً أو مستندات أو تعليماً للتغليف. كلها تنتمي إلى الاستفسار المفيد.</p>
    <h2>اجعل الوجهة جزءاً من العرض.</h2><p>تكلفة المنتج وحدها لا تصنع سعراً قابلاً للاستخدام. يحتاج العرض إلى ميناء الوصول وشرط التسليم وافتراض التغليف.</p>
    <p>المعيار المطلوب والرسم المعتمد ومواصفة الشراء تحكم المنتج النهائي. هذه الملاحظة قائمة تحقق ولا تستبدل تلك المستندات.</p>
  </div><aside class="v2-aside"><div class="v2-aside-card"><h2>هل قائمة البنود جاهزة؟</h2><p>أرسلها كجدول أو رسم أو رسالة مكتوبة، وسنحدد التفاصيل الناقصة قبل التسعير.</p><a class="btn" href="quote-builder.html">أنشئ طلب عرض سعر</a></div><div class="v2-aside-card"><h2>صفحات المنتجات</h2><p><a class="v2-textlink" href="products.html#butt-welding">وصلات اللحام التناكبي</a></p><p><a class="v2-textlink" href="products.html#flanges">الفلنجات</a></p></div></aside></div>
</article></main>
${footer()}
</body>
</html>`;

const casePage = `${head("case.html", "نموذج تخطيط طلب مكونات أنابيب | Renlong", "مثال تمثيلي يبين كيفية تنظيم حزمة وصلات وفلنجات مختلطة للعرض والفحص والتغليف.", "workshop.jpg")}${header("case.html")}
<main>
  <div class="v2-case-note"><div class="wrap">توضح الأقسام الأولى بنية طلب عرض سعر. ويستخدم قسم سجل الشحن الأخير أدلة المشروع والشحنة؛ ولعدم توفر أمر شراء رسمي، لا يُعرض كحالة طلب مكتمل.</div></div>
  <section class="v2-case-hero"><div class="v2-case-copy"><p class="v2-kicker">هيكل توضيحي لطلب عرض سعر · موزع / مخزون</p><h1>قائمة بنود واحدة، أربع مجموعات منتجات.</h1><p>حزمة مختلطة لموزع في الخليج، منظمة حول البند بدلاً من منتج رئيسي واحد.</p></div><div class="v2-case-facts"><div class="v2-case-fact"><span>نوع المشتري</span><strong>موزع أنابيب / مخزون</strong></div><div class="v2-case-fact"><span>النطاق</span><strong>أكواع وتيهات ومخفضات وفلنجات</strong></div><div class="v2-case-fact"><span>المعايير</span><strong>ASME B16.9 · ASME B16.5</strong></div><div class="v2-case-fact"><span>المستندات</span><strong>EN 10204 3.1 لكل بند</strong></div></div></section>
  <section><div class="wrap v2-case-body"><div><div class="dim">النطاق</div><h2>عرض يبقى مقروءاً بعد نمو الحزمة.</h2><p>في الطلب المختلط يخفي السعر الإجمالي الأماكن التي قد يتغير فيها النطاق: نوع الوصلة وجدول الأنبوب ووجه الفلنجة ودرجة المادة والمستندات.</p><p>يحافظ هذا التصميم على بنية بنود المشتري ويستخدم المعرفات نفسها في العرض والفحص وقائمة التعبئة ومستندات الشحن.</p><table class="v2-detail-table"><tr><th>نطاق الوصلات</th><td>أكواع 90 درجة · تيهات متساوية ومخفضة · مخفضات مركزية</td></tr><tr><th>نطاق الفلنجات</th><td>فلنجات بعنق لحام، وفئات الضغط تؤكد لكل بند</td></tr><tr><th>المواد</th><td>درجات كربونية وستانلس ستيل تؤكد لكل بند</td></tr><tr><th>الفحص</th><td>متطلبات الطلب المحددة تتفق قبل الإنتاج</td></tr><tr><th>التغليف</th><td>تغليف تصديري مع تعريف البنود</td></tr></table><div class="v2-timeline"><div class="v2-timeline-row"><strong>01 · النطاق</strong><span>يرسل المشتري القائمة ويحدد ما إذا كانت توجد متطلبات خاصة بالمشروع.</span></div><div class="v2-timeline-row"><strong>02 · التوضيح</strong><span>تُجمع الأبعاد والدرجات وأنواع الوجوه والفحص والتغليف مرة واحدة.</span></div><div class="v2-timeline-row"><strong>03 · العرض</strong><span>يتبع العرض بنية البنود نفسها ويفصل الأساس التجاري.</span></div><div class="v2-timeline-row"><strong>04 · الشحن</strong><span>تُراجع الوسم والتغليف ومستندات EN 10204 3.1 مقابل النطاق المعتمد.</span></div></div><div class="actions" style="margin-top:28px"><a class="btn" href="quote-builder.html">أرسل قائمة مشابهة</a></div></div><div class="v2-case-image"><img src="../assets/img/custom-flange-stock.jpg" width="1200" height="900" alt="فلنجات وصفائح مخصصة لطلب مختلط" loading="lazy" decoding="async"></div></div></section>
  <section class="order-pattern-section" aria-labelledby="order-patterns-title"><div class="wrap"><div class="order-pattern-head"><div><div class="dim">هياكل طلب عرض السعر</div><h2 id="order-patterns-title">ثلاثة أنماط شراء وثلاث مخاطر مواصفات.</h2></div><p>هياكل تمثيلية لأغراض التخطيط فقط، وليست مراجع لطلبات عملاء مكتملة.</p></div><div class="order-pattern-list">
    <article class="order-pattern"><img src="../assets/img/custom-flange-stock.jpg" width="1200" height="900" alt="مخزون فلنجات وصفائح مخصصة لطلب مختلط" loading="lazy"><div class="order-pattern-copy"><span>تعبئة مخزون الموزع</span><h3>لا يبقى الطلب المختلط قابلاً للتدقيق إلا إذا ظل كل بند مستقلاً.</h3><p>بالنسبة للموزع، يجب أن يحتفظ كل بند بشكل المنتج والمقاس وفئة الضغط أو الجدول والكمية ومتطلب الفحص وأساس التغليف، وهو ما يمنع تحول الوصف الكتالوجي إلى عرض غامض.</p><ul><li>الصنف والمقاس والكمية</li><li>فئة الضغط أو الجدول أو وجه الفلنجة</li><li>الفحص والوسم والتغليف</li></ul></div></article>
    <article class="order-pattern"><img src="../assets/img/pipe-yard.webp" width="1200" height="900" alt="أنابيب ووصلات داخل ورشة رينلونغ" loading="lazy"><div class="order-pattern-copy"><span>توريد أنابيب</span><h3>لا يمكن مقارنة جدول الأنابيب إلا على أساس تسليم واحد.</h3><p>يجب ذكر القطر الخارجي وسماكة الجدار والدرجة وأطوال التوريد وتجهيز الطرف والطلاء والوجهة معاً؛ وإلا تعذرت مقارنة نطاق العرض والتكلفة النهائية على أساس متسق.</p><ul><li>القطر الخارجي وسماكة الجدار</li><li>طول التوريد وتجهيز الطرف</li><li>الطلاء والوجهة وشرط التسليم</li></ul></div></article>
    <article class="order-pattern"><img src="../assets/img/custom-flange-machining.jpg" width="1000" height="750" alt="فلنجة كبيرة مخصصة قيد التشغيل" loading="lazy"><div class="order-pattern-copy"><span>تصنيع حسب الرسم</span><h3>لا يُثبت السعر النهائي قبل اعتماد الرسم.</h3><p>يجب تثبيت الهندسة والثقب والمادة والتفاوتات والوسم ومتطلبات الفحص على إصدار رسم واحد قبل الالتزام بالإنتاج.</p><ul><li>إصدار الرسم المعتمد</li><li>المادة والسماكة وتتبع رقم الصهر</li><li>التشغيل والفحص غير الإتلافي عند الحاجة والفحص النهائي</li></ul></div></article>
  </div></div></section>
  <section class="band tight" id="dispatch-record"><div class="wrap"><div class="sechead"><div class="dim on-dark">السعودية · مشروع خزانات</div><h2>من مراجعة جدول الكميات إلى تحميل الحاوية.</h2><p>يتتبع سجل الشحن هذا حزمة أنابيب ووصلات وفلنجات لمشروع خزانات سعودي من قائمة كميات من 42 بنداً إلى التغليف وتحميل الحاوية. يستند السجل إلى جدول الكميات وعرض السعر وأرشيف يضم 42 صورة شحن. ولم يتوفر أمر شراء رسمي، لذلك يُعرض كسجل شحن وليس كحالة طلب مكتمل.</p></div><div class="v2-process">
    <div class="v2-process-step"><span>01 / أساس العرض</span><h3>مراجعة 42 بنداً</h3><p>فُصلت بنود الأنابيب والوصلات والفلنجات قبل إعداد العرض التقديري.</p></div>
    <div class="v2-process-step"><span>02 / نطاق التوريد</span><h3>أنابيب ووصلات وفلنجات</h3><p>شمل النطاق أنابيب كربونية ومجلفنة، وأكواع نصف قطر طويل، وفلنجات فئة 150.</p></div>
    <div class="v2-process-step"><span>03 / التغليف</span><h3>تغليف تصديري حسب الشكل</h3><p>جُهزت القطع الطويلة والوصلات الملفوفة وحزم الفلنجات لتحميل الحاوية.</p></div>
    <div class="v2-process-step"><span>04 / التحميل</span><h3>سجل الحاوية</h3><p>تتابع الصور البضائع من النقل والتحميل حتى الحالة النهائية داخل الحاوية.</p></div>
  </div><div class="v2-shot-grid" style="margin-top:36px">
    <figure><img src="../assets/img/dispatch-20261122/featured/truck-container.webp" width="1200" height="900" alt="حاوية على مركبة النقل لشحنة مشروع خزانات سعودي" loading="lazy"><figcaption>الحاوية على مركبة النقل.</figcaption></figure>
    <figure><img src="../assets/img/dispatch-20261122/featured/wrapped-fittings.webp" width="1200" height="900" alt="بضائع ملفوفة جاهزة للتحميل" loading="lazy"><figcaption>بضائع ملفوفة ومجهزة للتحميل.</figcaption></figure>
    <figure><img src="../assets/img/dispatch-20261122/featured/large-elbows.webp" width="1200" height="900" alt="أكواع كبيرة معبأة داخل الحاوية" loading="lazy"><figcaption>أكواع كبيرة معبأة داخل الحاوية.</figcaption></figure>
    <figure><img src="../assets/img/dispatch-20261122/featured/flange-bundles.webp" width="1200" height="900" alt="فلنجات محزومة وملفوفة حسب المقاس" loading="lazy"><figcaption>فلنجات محزومة وملفوفة حسب المقاس.</figcaption></figure>
    <figure><img src="../assets/img/dispatch-20261122/featured/container-loading.webp" width="1200" height="900" alt="بضائع معبأة أثناء تحميلها في الحاوية" loading="lazy"><figcaption>تحميل البضائع المعبأة في الحاوية.</figcaption></figure>
    <figure><img src="../assets/img/dispatch-20261122/featured/packed-container.webp" width="1200" height="900" alt="داخل الحاوية بعد اكتمال التحميل" loading="lazy"><figcaption>داخل الحاوية بعد اكتمال التحميل.</figcaption></figure>
  </div><div class="dispatch-archive" role="region" aria-labelledby="dispatch-archive-title"><div class="sechead"><div><div class="dim on-dark">أرشيف الصور الكامل</div><h3 id="dispatch-archive-title">42 صورة من سجل الشحن.</h3></div><p>تسلسل الفحص والتغليف والتحميل المقدم لهذا السجل. اضغط على أي صورة لعرض النسخة الأكبر.</p></div><div class="dispatch-archive-grid">
    <a href="../assets/img/dispatch-20261122/full/492.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 01"><img src="../assets/img/dispatch-20261122/gallery/492.webp" width="480" height="360" alt="صورة الشحن 01: حاوية وبضائع معبأة للتصدير" loading="lazy"><span>01</span></a>
    <a href="../assets/img/dispatch-20261122/full/493.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 02"><img src="../assets/img/dispatch-20261122/gallery/493.webp" width="480" height="360" alt="صورة الشحن 02: حزم فلنجات ملفوفة على منصات" loading="lazy"><span>02</span></a>
    <a href="../assets/img/dispatch-20261122/full/494.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 03"><img src="../assets/img/dispatch-20261122/gallery/494.webp" width="480" height="360" alt="صورة الشحن 03: بضائع تصدير محملة للنقل" loading="lazy"><span>03</span></a>
    <a href="../assets/img/dispatch-20261122/full/495.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 04"><img src="../assets/img/dispatch-20261122/gallery/495.webp" width="480" height="360" alt="صورة الشحن 04: وصلات ملفوفة داخل الحاوية" loading="lazy"><span>04</span></a>
    <a href="../assets/img/dispatch-20261122/full/496.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 05"><img src="../assets/img/dispatch-20261122/gallery/496.webp" width="480" height="360" alt="صورة الشحن 05: حاوية مفتوحة على مركبة النقل" loading="lazy"><span>05</span></a>
    <a href="../assets/img/dispatch-20261122/full/498.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 06"><img src="../assets/img/dispatch-20261122/gallery/498.webp" width="480" height="360" alt="صورة الشحن 06: أبواب الحاوية قبل المغادرة" loading="lazy"><span>06</span></a>
    <a href="../assets/img/dispatch-20261122/full/499.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 07"><img src="../assets/img/dispatch-20261122/gallery/499.webp" width="480" height="360" alt="صورة الشحن 07: رزم فلنجات ملفوفة داخل الحاوية" loading="lazy"><span>07</span></a>
    <a href="../assets/img/dispatch-20261122/full/500.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 08"><img src="../assets/img/dispatch-20261122/gallery/500.webp" width="480" height="360" alt="صورة الشحن 08: قطع طويلة وأكواع داخل الحاوية" loading="lazy"><span>08</span></a>
    <a href="../assets/img/dispatch-20261122/full/502.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 09"><img src="../assets/img/dispatch-20261122/gallery/502.webp" width="480" height="360" alt="صورة الشحن 09: منصات ملفوفة داخل الحاوية" loading="lazy"><span>09</span></a>
    <a href="../assets/img/dispatch-20261122/full/503.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 10"><img src="../assets/img/dispatch-20261122/gallery/503.webp" width="480" height="360" alt="صورة الشحن 10: أطراف أنابيب مجهزة في الورشة" loading="lazy"><span>10</span></a>
    <a href="../assets/img/dispatch-20261122/full/504.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 11"><img src="../assets/img/dispatch-20261122/gallery/504.webp" width="480" height="360" alt="صورة الشحن 11: أنابيب ووصلات كبيرة في الورشة" loading="lazy"><span>11</span></a>
    <a href="../assets/img/dispatch-20261122/full/505.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 12"><img src="../assets/img/dispatch-20261122/gallery/505.webp" width="480" height="360" alt="صورة الشحن 12: حزم فلنجات ملفوفة حسب المقاس" loading="lazy"><span>12</span></a>
    <a href="../assets/img/dispatch-20261122/full/506.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 13"><img src="../assets/img/dispatch-20261122/gallery/506.webp" width="480" height="360" alt="صورة الشحن 13: بضائع ملفوفة باللون الأزرق جاهزة للتحميل" loading="lazy"><span>13</span></a>
    <a href="../assets/img/dispatch-20261122/full/507.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 14"><img src="../assets/img/dispatch-20261122/gallery/507.webp" width="480" height="360" alt="صورة الشحن 14: حلقات ملفوفة داخل الحاوية" loading="lazy"><span>14</span></a>
    <a href="../assets/img/dispatch-20261122/full/508.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 15"><img src="../assets/img/dispatch-20261122/gallery/508.webp" width="480" height="360" alt="صورة الشحن 15: أحمال ملفوفة بالأزرق داخل الحاوية" loading="lazy"><span>15</span></a>
    <a href="../assets/img/dispatch-20261122/full/509.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 16"><img src="../assets/img/dispatch-20261122/gallery/509.webp" width="480" height="360" alt="صورة الشحن 16: أطراف أكواع كبيرة معبأة داخل الحاوية" loading="lazy"><span>16</span></a>
    <a href="../assets/img/dispatch-20261122/full/511.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 17"><img src="../assets/img/dispatch-20261122/gallery/511.webp" width="480" height="360" alt="صورة الشحن 17: أطراف أكواع كبيرة مجهزة للشحن" loading="lazy"><span>17</span></a>
    <a href="../assets/img/dispatch-20261122/full/512.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 18"><img src="../assets/img/dispatch-20261122/gallery/512.webp" width="480" height="360" alt="صورة الشحن 18: منصات ملفوفة داخل الحاوية" loading="lazy"><span>18</span></a>
    <a href="../assets/img/dispatch-20261122/full/513.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 19"><img src="../assets/img/dispatch-20261122/gallery/513.webp" width="480" height="360" alt="صورة الشحن 19: صناديق وطرود محملة داخل الحاوية" loading="lazy"><span>19</span></a>
    <a href="../assets/img/dispatch-20261122/full/514.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 20"><img src="../assets/img/dispatch-20261122/gallery/514.webp" width="480" height="360" alt="صورة الشحن 20: بضائع ملفوفة وصناديق داخل الحاوية" loading="lazy"><span>20</span></a>
    <a href="../assets/img/dispatch-20261122/full/515.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 21"><img src="../assets/img/dispatch-20261122/gallery/515.webp" width="480" height="360" alt="صورة الشحن 21: طرود تحمل عبر أبواب الحاوية" loading="lazy"><span>21</span></a>
    <a href="../assets/img/dispatch-20261122/full/516.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 22"><img src="../assets/img/dispatch-20261122/gallery/516.webp" width="480" height="360" alt="صورة الشحن 22: تجميعات حلقات كبيرة ملفوفة" loading="lazy"><span>22</span></a>
    <a href="../assets/img/dispatch-20261122/full/517.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 23"><img src="../assets/img/dispatch-20261122/gallery/517.webp" width="480" height="360" alt="صورة الشحن 23: أطراف أكواع كبيرة داخل الحاوية" loading="lazy"><span>23</span></a>
    <a href="../assets/img/dispatch-20261122/full/518.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 24"><img src="../assets/img/dispatch-20261122/gallery/518.webp" width="480" height="360" alt="صورة الشحن 24: منصات ملفوفة مكدسة داخل الحاوية" loading="lazy"><span>24</span></a>
    <a href="../assets/img/dispatch-20261122/full/519.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 25"><img src="../assets/img/dispatch-20261122/gallery/519.webp" width="480" height="360" alt="صورة الشحن 25: داخل الحاوية بعد التعبئة" loading="lazy"><span>25</span></a>
    <a href="../assets/img/dispatch-20261122/full/520.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 26"><img src="../assets/img/dispatch-20261122/gallery/520.webp" width="480" height="360" alt="صورة الشحن 26: بضائع ملفوفة داخل الحاوية" loading="lazy"><span>26</span></a>
    <a href="../assets/img/dispatch-20261122/full/522.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 27"><img src="../assets/img/dispatch-20261122/gallery/522.webp" width="480" height="360" alt="صورة الشحن 27: بضائع معبأة في الورشة" loading="lazy"><span>27</span></a>
    <a href="../assets/img/dispatch-20261122/full/523.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 28"><img src="../assets/img/dispatch-20261122/gallery/523.webp" width="480" height="360" alt="صورة الشحن 28: أوجه فلنجات كبيرة قبل التغليف" loading="lazy"><span>28</span></a>
    <a href="../assets/img/dispatch-20261122/full/525.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 29"><img src="../assets/img/dispatch-20261122/gallery/525.webp" width="480" height="360" alt="صورة الشحن 29: أقراص فلنجات مرتبة للفحص" loading="lazy"><span>29</span></a>
    <a href="../assets/img/dispatch-20261122/full/526.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 30"><img src="../assets/img/dispatch-20261122/gallery/526.webp" width="480" height="360" alt="صورة الشحن 30: مناولة مكونات أنابيب في الورشة" loading="lazy"><span>30</span></a>
    <a href="../assets/img/dispatch-20261122/full/528.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 31"><img src="../assets/img/dispatch-20261122/gallery/528.webp" width="480" height="360" alt="صورة الشحن 31: حاوية محملة بالصناديق" loading="lazy"><span>31</span></a>
    <a href="../assets/img/dispatch-20261122/full/530.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 32"><img src="../assets/img/dispatch-20261122/gallery/530.webp" width="480" height="360" alt="صورة الشحن 32: داخل الحاوية قبل التحميل" loading="lazy"><span>32</span></a>
    <a href="../assets/img/dispatch-20261122/full/531.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 33"><img src="../assets/img/dispatch-20261122/gallery/531.webp" width="480" height="360" alt="صورة الشحن 33: رافعة شوكية تنقل مكونات أنابيب" loading="lazy"><span>33</span></a>
    <a href="../assets/img/dispatch-20261122/full/532.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 34"><img src="../assets/img/dispatch-20261122/gallery/532.webp" width="480" height="360" alt="صورة الشحن 34: رافعة شوكية تنقل أطراف أنابيب كبيرة" loading="lazy"><span>34</span></a>
    <a href="../assets/img/dispatch-20261122/full/533.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 35"><img src="../assets/img/dispatch-20261122/gallery/533.webp" width="480" height="360" alt="صورة الشحن 35: حلقات فلنجات ومكونات حشوات" loading="lazy"><span>35</span></a>
    <a href="../assets/img/dispatch-20261122/full/534.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 36"><img src="../assets/img/dispatch-20261122/gallery/534.webp" width="480" height="360" alt="صورة الشحن 36: بضائع محزومة جاهزة للتحميل" loading="lazy"><span>36</span></a>
    <a href="../assets/img/dispatch-20261122/full/535.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 37"><img src="../assets/img/dispatch-20261122/gallery/535.webp" width="480" height="360" alt="صورة الشحن 37: حزمة أنابيب طويلة على منصات" loading="lazy"><span>37</span></a>
    <a href="../assets/img/dispatch-20261122/full/536.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 38"><img src="../assets/img/dispatch-20261122/gallery/536.webp" width="480" height="360" alt="صورة الشحن 38: حزم فلنجات على منصات" loading="lazy"><span>38</span></a>
    <a href="../assets/img/dispatch-20261122/full/537.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 39"><img src="../assets/img/dispatch-20261122/gallery/537.webp" width="480" height="360" alt="صورة الشحن 39: حزم فلنجات وأكواع في الورشة" loading="lazy"><span>39</span></a>
    <a href="../assets/img/dispatch-20261122/full/538.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 40"><img src="../assets/img/dispatch-20261122/gallery/538.webp" width="480" height="360" alt="صورة الشحن 40: بضائع ملفوفة مجهزة على الأرض" loading="lazy"><span>40</span></a>
    <a href="../assets/img/dispatch-20261122/full/539.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 41"><img src="../assets/img/dispatch-20261122/gallery/539.webp" width="480" height="360" alt="صورة الشحن 41: صناديق وصلات صغيرة" loading="lazy"><span>41</span></a>
    <a href="../assets/img/dispatch-20261122/full/540.webp" target="_blank" rel="noopener" aria-label="افتح صورة الشحن 42"><img src="../assets/img/dispatch-20261122/gallery/540.webp" width="480" height="360" alt="صورة الشحن 42: وصلات أنابيب كبيرة في الورشة" loading="lazy"><span>42</span></a>
  </div></div><div class="actions" style="margin-top:32px"><a class="btn" href="quote-builder.html">أرسل جدول كميات مشابهاً</a><a class="btn on-dark" href="contact.html">ناقش حزمة مختلطة</a></div></div></section>
</main>
${footer()}
</body>
</html>`;

const files = {
  "index.html": home,
  "products.html": products,
  "steel-pipes.html": productPage("steel-pipes"),
  "butt-weld-fittings.html": productPage("butt-weld-fittings"),
  "flanges.html": productPage("flanges"),
  "forged-fittings.html": productPage("forged-fittings"),
  "pipe-caps.html": productPage("pipe-caps"),
  "custom-fabrication.html": productPage("custom-fabrication"),
  "quality.html": quality,
  "insights.html": insights,
  "case.html": casePage,
  "about.html": about,
  "quote-builder.html": quoteBuilder,
  "export-process.html": exportPage,
  "material-certificate.html": certificatePage,
  "uae-pipe-supplier.html": uaePage,
  "saudi-pipe-supplier.html": saudiPage,
  "contact.html": contact,
};

for (const [name, html] of Object.entries(files)) {
  await fs.writeFile(path.join(arDir, name), html, "utf8");
}

console.log(`Generated ${Object.keys(files).length} Arabic pages.`);
