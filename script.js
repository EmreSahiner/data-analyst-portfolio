// =====================================================================
//  PROJELER — kendi projelerine göre düzenle.
//  links içindeki "#" adreslerini GitHub / Colab / dashboard linklerinle değiştir.
//  viz: "funnel" | "bars" | "line" | "ab" | "scatter" | "donut"
// =====================================================================
const PROJECTS = [
  {
    title: "Satış Hunisi & KPI Dashboard'u",
    team: "Satış ekibi için",
    desc: "Bir satış ekibinin ziyaretten satışa kadar olan sürecini SQL ile BigQuery üzerinde modelledim. Her aşamadaki dönüşüm oranlarını hesapladım, en çok kaybın yaşandığı adımı tespit ettim ve Google Sheets'te otomatik güncellenen bir KPI dashboard'u kurdum.",
    tools: "SQL, BigQuery, Google Sheets",
    analysis: "Satış hunisi analizi, KPI belirleme, veri temizleme",
    viz: "funnel",
    links: [["SQL Sorguları", "#"], ["Dashboard", "#"]],
  },
  {
    title: "Pazarlama Kampanyası Performans Analizi",
    team: "Pazarlama ekibi için",
    desc: "Farklı kanallardaki kampanyaların maliyet, tıklama ve dönüşüm verilerini iş kurallarına göre temizleyip birleştirdim. CTR, CPA ve ROAS gibi metriklerle kampanyaları karşılaştırarak bütçenin hangi kanallara kaydırılması gerektiğine dair öneriler sundum.",
    tools: "SQL, BigQuery, Google Sheets",
    analysis: "Kampanya performansı, KPI analizi, veri temizleme",
    viz: "bars",
    links: [["SQL Sorguları", "#"], ["Rapor", "#"]],
  },
  {
    title: "Otomatik Lead Edinimi & CRM Veri Hattı",
    team: "Satış ve pazarlama ekipleri için",
    desc: "Form ve web sitesi eventlerinden gelen lead'leri Zapier, API ve webhook'larla otomatik olarak topladım. Etiketleme planı oluşturup CRM verilerini veri ambarına çoğalttım, dbt modelleriyle tekrar eden kayıtları ayıklayıp (deduplication) analize hazır tablolar ürettim.",
    tools: "Zapier, API, Webhook, dbt, BigQuery",
    analysis: "Veri entegrasyonu, event tracking, veri dönüşümü",
    viz: "line",
    links: [["dbt Repo", "#"], ["Akış Şeması", "#"]],
  },
  {
    title: "A/B Testi ile Ürün Kararı",
    team: "Ürün ekibi için",
    desc: "Bir web sayfasının iki farklı versiyonunu karşılaştıran A/B testinin sonuçlarını analiz ettim. Dönüşüm oranlarını ve istatistiksel anlamlılığı değerlendirip sonucu Power BI'da interaktif bir dashboard ile görselleştirdim ve ürün ekibine veri odaklı bir öneri sundum.",
    tools: "Power BI, Looker Studio, SQL",
    analysis: "A/B testi, veri görselleştirme, veri bağlamlandırma",
    viz: "ab",
    links: [["Power BI Dashboard", "#"], ["Sunum", "#"]],
  },
  {
    title: "Churn Tahmini & Müşteri Segmentasyonu",
    team: "Ürün ve CRM ekipleri için",
    desc: "Python ile kullanıcı davranış verisini işleyip Scikit-learn ile hangi müşterilerin kayıp riski taşıdığını tahmin eden bir sınıflandırma modeli kurdum. Modeldeki en ayırt edici değişkenleri belirledim ve müşterileri segmentlere ayırarak her segment için aksiyon önerileri hazırladım.",
    tools: "Python, Pandas, Scikit-learn, Plotly, Google Colab",
    analysis: "Churn tahmini, segmentasyon, değişken önemi",
    viz: "scatter",
    links: [["Colab Notebook", "#"], ["GitHub", "#"]],
  },
  {
    title: "Bitirme Projesi: Gelir Tahmini",
    team: "Takım projesi · 2 hafta",
    desc: "Gerçek bir veri seti üzerinde, takım halinde haftalık sprint ve toplantılarla uçtan uca bir analiz projesi yürüttük. Veriyi çekip merkezileştirdik, keşifçi analiz yaptık, gelecekteki gelirleri tahmin eden bir model kurduk ve sonuçları bir dashboard ile sunduk. Tüm süreci Git ile versiyonladık.",
    tools: "Python, Pandas, Scikit-learn, Plotly, Git",
    analysis: "Gelir tahmini, EDA, dashboard, takım çalışması",
    viz: "donut",
    links: [["GitHub Repo", "#"], ["Sunum", "#"]],
  },
];

// ---------- Küçük SVG görselleri (temsili) ----------
const A = "#ffc21a", A2 = "#ff9f1a", M = "#5b5b8a", G = "rgba(255,255,255,.08)";
const grid = () =>
  [20, 45, 70, 95].map((y) => `<line x1="0" x2="320" y1="${y}" y2="${y}" stroke="${G}"/>`).join("");

const VIZ = {
  funnel: () => {
    const rows = [["Ziyaret", 300], ["Lead", 210], ["Demo", 130], ["Teklif", 80], ["Satış", 46]];
    return `<svg viewBox="0 0 320 190">${rows.map(([l, w], i) =>
      `<rect x="${55 + (260 - w * 0.86) / 2}" y="${i * 37 + 4}" width="${w * 0.86}" height="28" rx="6" fill="${A}" opacity="${1 - i * 0.15}"/>
       <text x="6" y="${i * 37 + 23}" fill="#a9a9c8" font-size="11">${l}</text>`).join("")}</svg>`;
  },
  bars: () => {
    const v = [62, 88, 45, 74, 30, 56];
    const ch = ["Search", "Social", "Email", "Video", "Display", "Affil."];
    return `<svg viewBox="0 0 320 190">${grid()}${v.map((h, i) =>
      `<rect x="${i * 52 + 12}" y="${150 - h * 1.4}" width="30" height="${h * 1.4}" rx="4" fill="${i === 1 ? A : M}"/>
       <text x="${i * 52 + 27}" y="172" fill="#a9a9c8" font-size="10" text-anchor="middle">${ch[i]}</text>`).join("")}</svg>`;
  },
  line: () => {
    const a = [120, 110, 115, 95, 90, 70, 75, 55, 45, 30];
    const b = [140, 138, 130, 132, 120, 118, 110, 112, 100, 96];
    const p = (arr) => arr.map((y, i) => `${i * 34 + 8},${y}`).join(" ");
    return `<svg viewBox="0 0 320 190">${grid()}
      <polyline points="${p(b)}" fill="none" stroke="${M}" stroke-width="3" stroke-linecap="round"/>
      <polyline points="${p(a)}" fill="none" stroke="${A}" stroke-width="3.5" stroke-linecap="round"/>
      ${a.map((y, i) => `<circle cx="${i * 34 + 8}" cy="${y}" r="3.5" fill="${A}"/>`).join("")}
      <text x="8" y="180" fill="#a9a9c8" font-size="10">● Lead akışı  ● Manuel giriş</text></svg>`;
  },
  ab: () => `<svg viewBox="0 0 320 190">${grid()}
      <rect x="50" y="70" width="80" height="90" rx="8" fill="${M}"/>
      <rect x="190" y="40" width="80" height="120" rx="8" fill="${A}"/>
      <text x="90" y="62" fill="#f3f3fa" font-size="13" text-anchor="middle" font-weight="600">A</text>
      <text x="230" y="32" fill="#f3f3fa" font-size="13" text-anchor="middle" font-weight="600">B</text>
      <text x="90" y="178" fill="#a9a9c8" font-size="10" text-anchor="middle">Kontrol</text>
      <text x="230" y="178" fill="#a9a9c8" font-size="10" text-anchor="middle">Varyant</text></svg>`,
  scatter: () => {
    let s = 7;
    const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    const pts = Array.from({ length: 60 }, (_, i) => {
      const c = i % 3, cx = [70, 165, 255][c], cy = [120, 60, 130][c];
      return `<circle cx="${cx + (rnd() - 0.5) * 80}" cy="${cy + (rnd() - 0.5) * 60}" r="4.5" fill="${[A, M, A2][c]}" opacity=".9"/>`;
    }).join("");
    return `<svg viewBox="0 0 320 190">${grid()}${pts}</svg>`;
  },
  donut: () => {
    const segs = [[0.45, A], [0.3, A2], [0.25, M]];
    let off = 0; const C = 2 * Math.PI * 55;
    const arcs = segs.map(([f, c]) => {
      const el = `<circle cx="95" cy="95" r="55" fill="none" stroke="${c}" stroke-width="26" stroke-dasharray="${f * C} ${C}" stroke-dashoffset="${-off * C}" transform="rotate(-90 95 95)"/>`;
      off += f; return el;
    }).join("");
    const trend = [150, 140, 145, 120, 110, 95, 85, 70];
    return `<svg viewBox="0 0 320 190">${arcs}
      <polyline points="${trend.map((y, i) => `${190 + i * 17},${y}`).join(" ")}" fill="none" stroke="${A}" stroke-width="3" stroke-linecap="round"/>
      <polyline points="${[70, 55, 45].map((y, i) => `${309 - 34 + i * 17},${y}`).join(" ")}" fill="none" stroke="${A}" stroke-width="3" stroke-dasharray="4 5" stroke-linecap="round"/></svg>`;
  },
};

const VIZ_LABEL = {
  funnel: "funnel_conversion", bars: "campaign_roas", line: "lead_pipeline",
  ab: "ab_test_result", scatter: "customer_segments", donut: "revenue_forecast",
};

// ---------- Render ----------
const list = document.getElementById("project-list");
list.innerHTML = PROJECTS.map((p, i) => `
  <article class="project reveal">
    <div class="project-visual">
      <div class="viz-title"><span>${VIZ_LABEL[p.viz]}.viz</span><span>temsili görsel</span></div>
      <div class="viz-body">${VIZ[p.viz]()}</div>
    </div>
    <div>
      <div class="project-head">
        <span class="project-num">${String(i + 1).padStart(2, "0")}</span>
        <div><h3 class="project-title">${p.title}</h3><p class="project-team">${p.team}</p></div>
      </div>
      <p class="project-desc">${p.desc}</p>
      <p class="meta"><b>Araçlar:</b> ${p.tools}</p>
      <p class="meta"><b>Analiz:</b> ${p.analysis}</p>
      <div class="project-links">${p.links.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${t} ↗</a>`).join("")}</div>
    </div>
  </article>`).join("");

// ---------- UI ----------
document.getElementById("year").textContent = new Date().getFullYear();

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));

document.querySelectorAll(".section > *:not(#project-list), .project").forEach((el) => el.classList.add("reveal"));
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

const links = [...navLinks.querySelectorAll("a")];
const spy = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section").forEach((s) => spy.observe(s));
