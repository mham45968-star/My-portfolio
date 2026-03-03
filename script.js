// Portfolio Starter JS (dark mode + simple language toggle + mailto form + mobile menu)

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const THEME_KEY = "portfolio_theme";
const LANG_KEY = "portfolio_lang";

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
  const icon = theme === "light" ? "🌙" : "☀️";
  const t1 = $("#themeToggle");
  const t2 = $("#themeToggleMobile");
  if (t1) t1.textContent = icon;
  if (t2) t2.textContent = icon + (theme === "light" ? "" : "");
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  setTheme(current === "dark" ? "light" : "dark");
}

const I18N = {
  en: {
    portfolio:"Porfolio",
    Download_cv:"C.V.",
    hero_pill: "Student Specializing in Industrial and Energy Systems",
    hero_hi: "Hi, I'm",
    hero_name:"Maha Magdy",

    hero_subtitle:
      "A student in the Food Industry Technology Department, seeking to gain practical experience and develop my skills in food manufacturing and quality",
    hero_btn_projects: "View Projects",
    hero_btn_contact: "Contact Me",
    hero_location: "Cairo, Egypt",
    hero_degree: "East Port Said University of Technology",
    profile_role: "Junior Industrial Technology",
    stat_projects: "Projects",
    stat_certificates: "Certificates",
    stat_internships: "Internships",

    about_title: "About Me",
    about_text:
      "A Food Industry Technology student with an interest in food production processes and product quality, aiming to build practical skills and gain field experience in the food industry.",
    about_highlights: "Highlights",
    hl1: "Participated in training on food analysis",
    hl2: "Familiar with basic food manufacturing equipment and quality control procedures",
    hl3: "Committed to hygiene standards, safety rules, and teamwork in food industry environments",
    about_education: "Education",
    edu1: "East Port Said University of Technology",
    edu1b: "Food Industry Technology Program",
    edu2: "Expected Graduation: 2028",

    skills_title: "Skills",
    skills_tech: "Technical",
    skills_tools: "Tools",
    skills_soft: "Soft Skills",
    soft1: "Communication",
    soft2: "Problem-solving",
    soft3: "Time management",

    projects_title: "Projects",
    p1_desc: "The training included learning various food analysis methods and ensuring product quality and Safety/Participated in sample preparation, documenting results, and laboratory reporting.",
    p2_desc: "The project involved studying machine operation, oil extraction methods, and analyzing the final product quality/Sample preparation and testing to ensure the quality of the extracted oil.",
    

    contact_title: "Contact",
    contact_quick: "Quick Links",
    form_name: "Your name",
    form_email: "Your email",
    form_message: "Message",
    form_send: "Send",

    back_to_top: "Back to top ↑",
  },

  ar: {
    portfolio:"ملف الأعمال الشخصي",
    Download_cv:"السيرة الذاتية",

    hero_pill: "طالب متخصص في أنظمة الصناعة والطاقة",
    hero_hi: "مرحبًا، أنا",
    hero_name:"مها مجدي",
    hero_subtitle:
      "طالبة بقسم تكنولوجيا الصناعات الغذائية، أسعى لاكتساب خبرة عملية وتطوير مهاراتي في مجال تصنيع الأغذية وجودتها.",
    hero_btn_projects: "عرض المشاريع",
    hero_btn_contact: "تواصل معي",
    hero_location: "القاهره، مصر",
    hero_degree: "جامعة شرق بورسعيد التكنولوجية",
    profile_role: "تكنولوجي صناعي",
    stat_projects: "المشاريع",
    stat_certificates: "الشهادات",
    stat_internships: "التدريبات",
    

    about_title: "نبذة عني",
    about_text:
      "طالبة في قسم تكنولوجيا الصناعات الغذائية، مهتمة بعمليات إنتاج الأغذية وجودة المنتجات، وأسعى لتطوير المهارات العملية واكتساب خبرة ميدانية في مجال الصناعات الغذائية.",
    about_highlights: "أبرز النقاط",
    hl1: "شاركت في تدريب على تحليل الأغذية",
    hl2: "على دراية بالمعدات الأساسية لتصنيع الأغذية وإجراءات مراقبة الجودة",
    hl3: "ملتزمة بمعايير النظافة والسلامة والعمل الجماعي في بيئات صناعة الأغذية",
    about_education: "التعليم",
    edu1: "جامعة شرق بورسعيد التكنولوجية",
    edu1b: "برنامج تكنولوجيا الصناعات الغذائيه",
    edu2: "متوقع التخرج: 2028",

    skills_title: "المهارات",
    skills_tech: "المهارات التقنية",
    skills_tools: "الأدوات",
    skills_soft: "المهارات الشخصية",
    soft1: "التواصل",
    soft2: "حل المشكلات",
    soft3: "إدارة الوقت",

    projects_title: "المشاريع",
    p1_desc: "تضمن التدريب تعلم طرق مختلفة لتحليل الأغذية وضمان جودة وسلامة المنتجات، والمشاركة في إعداد العينات، توثيق النتائج، وإعداد التقارير المختبرية.",
    p2_desc: "تضمن المشروع دراسة تشغيل الماكينة، طرق استخلاص الزيت، وتحليل جودة المنتج النهائي، بالإضافة إلى إعداد العينات واختبارها لضمان جودة الزيت المستخلص.",
    

    contact_title: "التواصل",
    contact_quick: "روابط سريعة",
    form_name: "الاسم",
    form_email: "البريد الإلكتروني",
    form_message: "الرسالة",
    form_send: "إرسال",

    back_to_top: "العودة إلى الأعلى ↑",



  },
};

function setLanguage(lang) {
  const dict = I18N[lang] || I18N.en;
  document.documentElement.lang = lang === "ar" ? "ar" : "en";
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  $$("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  const btn = $("#langToggle");
  const btnM = $("#langToggleMobile");
  const label = lang === "ar" ? "EN" : "AR";
  if (btn) btn.textContent = label;
  if (btnM) btnM.textContent = label;

  localStorage.setItem(LANG_KEY, lang);
}

function toggleLanguage() {
  const current = localStorage.getItem(LANG_KEY) || "en";
  setLanguage(current === "en" ? "ar" : "en");
}

function setupMobileMenu() {
  const burger = $("#burger");
  const menu = $("#mobileMenu");
  if (!burger || !menu) return;

  function closeMenu() {
    menu.hidden = true;
    burger.setAttribute("aria-expanded", "false");
  }

  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-expanded", String(!open));
    menu.hidden = open;
  });

  $$(".mobileLink").forEach((a) => a.addEventListener("click", closeMenu));
}

function setupContactForm() {
  const form = $("#contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

    // Replace with your real email:
    const to = "you@example.com";
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  });
}

function init() {
  // Footer year
  const y = $("#year");
  if (y) y.textContent = String(new Date().getFullYear());

  // Theme
  const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
  setTheme(savedTheme);
  $("#themeToggle")?.addEventListener("click", toggleTheme);
  $("#themeToggleMobile")?.addEventListener("click", toggleTheme);

  // Language
  const savedLang = localStorage.getItem(LANG_KEY) || "en";
  setLanguage(savedLang);
  $("#langToggle")?.addEventListener("click", toggleLanguage);
  $("#langToggleMobile")?.addEventListener("click", toggleLanguage);

  setupMobileMenu();
  setupContactForm();
}

document.addEventListener("DOMContentLoaded", init);
