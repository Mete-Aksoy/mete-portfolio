"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  FileText,
  Globe,
  Check,
  Copy,
  X,
  Menu,
  Maximize2,
} from "lucide-react";

type Lang = "tr" | "en";
type Category = "all" | "uav" | "gcs" | "hw" | "software";

interface ProjectItem {
  id: string;
  category: Exclude<Category, "all">;
  badgeTr: string;
  badgeEn: string;
  titleTr: string;
  titleEn: string;
  descTr: string;
  descEn: string;
  image: string;
  tags: string[];
  links: { labelTr: string; labelEn: string; href: string }[];
}

const PROJECTS: ProjectItem[] = [
  {
    id: "savasan-iha",
    category: "uav",
    badgeTr: "Sabit Kanat İHA • Takım Kaptanı",
    badgeEn: "Fixed-Wing UAV • Team Leader",
    titleTr: "Alaca Savaşan İHA",
    titleEn: "Alaca Fighter UAV",
    descTr:
      "Sabit kanatlı İHA için IBVS/MPC tabanlı otonom hedef takip, kamikaze dalış algoritmaları, TensorRT QR tespiti ve PX4-ROS2-Gazebo simülasyon altyapısı.",
    descEn:
      "IBVS/MPC autonomous target pursuit, kamikaze dive guidance, TensorRT QR detection, and multi-UAV PX4-ROS2-Gazebo simulation for fixed-wing aircraft.",
    image: "/projects/savasan-iha.jpg",
    tags: ["Python", "PX4", "ROS2", "Gazebo", "YOLOv8", "TensorRT"],
    links: [
      {
        labelTr: "Proje Arşivi",
        labelEn: "Project Archive",
        href: "https://drive.google.com/drive/folders/1s7e_2SsF0p82TXY0rj4RI_ChHv_tzSeh?usp=drive_link",
      },
      {
        labelTr: "Algoritma & Simülasyon",
        labelEn: "Algorithms & Sim",
        href: "https://drive.google.com/drive/u/0/folders/1NRYiUUpKRv_Ti12EfHXnZJlxFLEwQdU7",
      },
    ],
  },
  {
    id: "dual-gcs",
    category: "gcs",
    badgeTr: "Komuta Kontrol Yazılımı",
    badgeEn: "Command & Control Software",
    titleTr: "Dual-UAV Yer Kontrol İstasyonu",
    titleEn: "Dual-UAV Ground Control Station",
    descTr:
      "Sabit ve döner kanat İHA'ları tek ekrandan eşzamanlı yöneten; canlı TCP video akışı, YOLOv8 hedef tespiti ve dinamik görev planlama sunan masaüstü arayüzü.",
    descEn:
      "Desktop GCS managing fixed-wing and rotary-wing UAVs simultaneously with live TCP video, YOLOv8 target detection, and interactive mission planning.",
    image: "/projects/dual-gcs.jpg",
    tags: ["Python", "PyQt5", "PyMAVLink", "DroneKit", "YOLOv8"],
    links: [
      {
        labelTr: "GitHub",
        labelEn: "GitHub",
        href: "https://github.com/Mete-Aksoy/gcs-ground-control-station",
      },
    ],
  },
  {
    id: "drssports",
    category: "software",
    badgeTr: "Mobil Uygulama & Otomasyon",
    badgeEn: "Mobile App & Automation",
    titleTr: "DRSSports — Formula 1 Uygulaması",
    titleEn: "DRSSports — Formula 1 App",
    descTr:
      "Canlı yarış takvimi, puan durumu ve seans sonuçları sunan Google Play uygulaması ile X ve Instagram için veri odaklı içerik botları.",
    descEn:
      "Google Play mobile app delivering live F1 schedules, standings, and session results, paired with automated X and Instagram data bots.",
    image: "/projects/drssports.jpg",
    tags: ["Flutter", "Dart", "Firebase", "REST API", "Google Play"],
    links: [
      {
        labelTr: "Play Store",
        labelEn: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.drssports.drs_sports_app&pcampaignid=web_share",
      },
      {
        labelTr: "Web Sitesi",
        labelEn: "Website",
        href: "http://drssports.com.tr/",
      },
    ],
  },
  {
    id: "rocket-gcs",
    category: "gcs",
    badgeTr: "Telemetri & 3B Görselleştirme",
    badgeEn: "Telemetry & 3D Visualization",
    titleTr: "Rocket GCS — Roket Yer İstasyonu",
    titleEn: "Rocket GCS — Telemetry Station",
    descTr:
      "Gerçek zamanlı sensör grafikleri, OpenGL 3B roket yönelim modeli, canlı Folium GPS haritası ve CRC16 doğrulamalı uçuş aşaması algılayıcı.",
    descEn:
      "Real-time sensor plots, OpenGL 3D rocket attitude model, live Folium GPS tracking, and CRC16-verified flight stage detection.",
    image: "/projects/rocket-gcs.jpg",
    tags: ["Python", "PyQt5", "OpenGL", "PyQtGraph", "CRC16"],
    links: [
      {
        labelTr: "GitHub",
        labelEn: "GitHub",
        href: "https://github.com/Mete-Aksoy/bir_roket_tak-m-",
      },
    ],
  },
  {
    id: "alkaboru-iha",
    category: "uav",
    badgeTr: "TEKNOFEST Türkiye 6.'lığı",
    badgeEn: "TEKNOFEST 6th Place in Türkiye",
    titleTr: "Alkabörü Serbest Görev İHA",
    titleEn: "Alkabörü Free-Mission UAV",
    descTr:
      "TEKNOFEST Uluslararası İHA Yarışması'nda ~690 takım arasından Türkiye 6.'lığı elde eden döner kanat platformu; aviyonik entegrasyon ve görüntü işleme.",
    descEn:
      "Ranked 6th among ~690 teams in TEKNOFEST International UAV Competition; contributed to avionics integration, telemetry topology, and vision.",
    image: "/projects/alkaboru-iha.jpg",
    tags: ["Aviyonik", "ArduPilot", "YOLOv8", "RF Haberleşme"],
    links: [
      {
        labelTr: "LinkedIn",
        labelEn: "LinkedIn",
        href: "https://www.linkedin.com/in/mete-aksoy-ktu-sarge",
      },
    ],
  },
  {
    id: "elektronik-harp",
    category: "hw",
    badgeTr: "RF & Savunma Teknolojileri",
    badgeEn: "RF & Defense Technologies",
    titleTr: "Elektronik Harp & SARGE EXPO",
    titleEn: "Electronic Warfare & SARGE EXPO",
    descTr:
      "GNU Radio tabanlı yön bulma/konum belirleme, RF anten sistemleri donanım liderliği ve ulusal savunma sanayi fuarı organizasyonu.",
    descEn:
      "Hardware team leadership on direction finding, GNU Radio signal processing, and RF antenna selection, alongside organizing SARGE EXPO.",
    image: "/projects/elektronik-harp.jpg",
    tags: ["GNU Radio", "Direction Finding", "RF / Anten", "Donanım"],
    links: [
      {
        labelTr: "LinkedIn",
        labelEn: "LinkedIn",
        href: "https://www.linkedin.com/in/mete-aksoy-ktu-sarge",
      },
    ],
  },
  {
    id: "kicad-pcb",
    category: "hw",
    badgeTr: "Elektronik Kart Tasarımı",
    badgeEn: "Hardware & Circuit Design",
    titleTr: "KiCad 9 Donanım & PCB Tasarımı",
    titleEn: "KiCad 9 Hardware & PCB Design",
    descTr:
      "Şematik devre tasarımı, çift katmanlı PCB bakır yol yerleşimi, DRC/ERC elektriksel kural kontrolleri ve 3 boyutlu kart modellemesi.",
    descEn:
      "Schematic capture, two-layer PCB routing, DRC/ERC design rule verification, and 3D board rendering in KiCad 9.",
    image: "/projects/kicad-pcb.jpg",
    tags: ["KiCad 9", "Schematic", "PCB Layout", "DRC / ERC"],
    links: [
      {
        labelTr: "GitHub",
        labelEn: "GitHub",
        href: "https://github.com/Mete-Aksoy/led-button-test",
      },
    ],
  },
  {
    id: "pricetaker",
    category: "software",
    badgeTr: "Veri Otomasyonu & Makine Öğrenmesi",
    badgeEn: "Data Automation & Machine Learning",
    titleTr: "Price-Taker Pro & E-Ticaret ML",
    titleEn: "Price-Taker Pro & E-Commerce ML",
    descTr:
      "Çoklu iş parçacığı ve SQLite ile anlık fiyat/arbitraj takibi yapan masaüstü yazılımı ve Kaggle üzerinde sayısal tahmin modelleri.",
    descEn:
      "Multi-threaded real-time price tracking desktop app backed by SQLite, alongside predictive ML models trained on Kaggle.",
    image: "/projects/pricetaker.jpg",
    tags: ["Python", "PyQt5", "SQLite3", "BeautifulSoup4", "Kaggle"],
    links: [
      {
        labelTr: "GitHub",
        labelEn: "GitHub",
        href: "https://github.com/Mete-Aksoy/Price-Taker-pro",
      },
    ],
  },
  {
    id: "unity-games",
    category: "software",
    badgeTr: "3B Simülasyon & Oyun Motoru",
    badgeEn: "3D Simulation & Game Engine",
    titleTr: "Unity 3D & Blender Prototipleri",
    titleEn: "Unity 3D & Blender Prototypes",
    descTr:
      "C# durum makinesi, ekonomi sistemi ve mobil kontroller içeren hayatta kalma oyunu ile Blender özel pistli 3B F1 sürüş simülasyonu.",
    descEn:
      "Survival & Trade prototype built with C# state machines and economy scripts, plus a 3D F1 driving simulation on custom Blender tracks.",
    image: "/projects/unity-games.jpg",
    tags: ["Unity 3D", "C#", "Blender", "State Machine"],
    links: [],
  },
];

const COPY = {
  tr: {
    navProjects: "Projeler",
    navExp: "Deneyim & Eğitim",
    navSkills: "Yetkinlikler",
    navContact: "İletişim",
    cvBtn: "Özgeçmiş (CV)",
    portfolioBtn: "Teknik Portfolyo",
    heroTag: "ELEKTRİK-ELEKTRONİK MÜHENDİSLİĞİ • SAVUNMA & OTONOM SİSTEMLER",
    heroSub:
      "Karadeniz Teknik Üniversitesi Elektrik-Elektronik Mühendisliği (%100 İngilizce) öğrencisi. Otonom İHA sistemleri, yer kontrol istasyonları (GCS), elektronik harp donanımları ve uçtan uca yazılım ürünleri geliştiriyorum.",
    heroPrimaryCta: "Projeleri İncele",
    heroSecondaryCta: "Teknik Portfolyo (PDF)",
    stackLabel: "TEMEL TEKNOLOJİLER",
    projectsEyebrow: "SEÇİLİ ÇALIŞMALAR",
    projectsTitle: "Mühendislik & Yazılım Projeleri",
    projectsDesc: "İHA otonomisi, komuta kontrol yazılımları, RF/PCB donanım ve mobil ürünler.",
    catAll: "Tümü",
    catUav: "İHA & Otonomi",
    catGcs: "Yer Kontrol (GCS)",
    catHw: "Donanım & EH",
    catSw: "Mobil & Yazılım",
    expEyebrow: "KARİYER & AKADEMİK GEÇMİŞ",
    expTitle: "Liderlik, Eğitim & Lisanslar",
    leadershipHeading: "Liderlik & Takım Görevleri",
    eduHeading: "Eğitim",
    certsHeading: "Lisanslar & Başarılar",
    docsHeading: "İndirilebilir Belgeler",
    skillsEyebrow: "TEKNİK YETKİNLİKLER",
    skillsTitle: "Mühendislik Araçları & Altyapı",
    contactEyebrow: "İLETİŞİM",
    contactTitle: "Birlikte Çalışalım",
    contactDesc: "Staj başvuruları, Ar-Ge projeleri veya teknik iş birlikleri için doğrudan ulaşabilirsiniz.",
    formName: "Ad Soyad / Kurum",
    formEmail: "E-posta Adresi",
    formMsg: "Mesajınız...",
    formSend: "Mesaj Gönder",
    formSending: "Gönderiliyor...",
    formOk: "Mesajınız iletildi. En kısa sürede dönüş yapacağım.",
    formErr: "Gönderim sırasında bir hata oluştu. Lütfen e-posta ile ulaşın.",
    copied: "Kopyalandı",
    copyEmail: "Kopyala",
    rights: "Tüm hakları saklıdır.",
  },
  en: {
    navProjects: "Projects",
    navExp: "Experience & Education",
    navSkills: "Capabilities",
    navContact: "Contact",
    cvBtn: "Resume (CV)",
    portfolioBtn: "Tech Portfolio",
    heroTag: "ELECTRICAL & ELECTRONICS ENGINEERING • DEFENSE & AUTONOMOUS SYSTEMS",
    heroSub:
      "Electrical & Electronics Engineering (100% English) student at Karadeniz Technical University. Building autonomous UAV algorithms, ground control stations (GCS), electronic warfare hardware, and full-stack software.",
    heroPrimaryCta: "View Projects",
    heroSecondaryCta: "Tech Portfolio (PDF)",
    stackLabel: "CORE TECHNOLOGIES",
    projectsEyebrow: "SELECTED WORK",
    projectsTitle: "Engineering & Software Projects",
    projectsDesc: "UAV autonomy, command & control stations, RF/PCB hardware, and mobile products.",
    catAll: "All",
    catUav: "UAV & Autonomy",
    catGcs: "Ground Control (GCS)",
    catHw: "Hardware & EW",
    catSw: "Mobile & Software",
    expEyebrow: "BACKGROUND & CREDENTIALS",
    expTitle: "Leadership, Education & Licenses",
    leadershipHeading: "Leadership & Engineering Teams",
    eduHeading: "Education",
    certsHeading: "Licenses & Achievements",
    docsHeading: "Downloadable Documents",
    skillsEyebrow: "CAPABILITIES",
    skillsTitle: "Engineering Stack & Tools",
    contactEyebrow: "CONTACT",
    contactTitle: "Let's Connect",
    contactDesc: "Available for engineering internships, defense R&D collaborations, and software projects.",
    formName: "Name / Organization",
    formEmail: "Email Address",
    formMsg: "Your message...",
    formSend: "Send Message",
    formSending: "Sending...",
    formOk: "Message received. I will get back to you shortly.",
    formErr: "Could not send message. Please reach out directly via email.",
    copied: "Copied",
    copyEmail: "Copy",
    rights: "All rights reserved.",
  },
};

export default function PortfolioPage() {
  const [lang, setLang] = useState<Lang>("tr");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeCat, setActiveCat] = useState<Category>("all");
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");

  const t = COPY[lang];
  const isTr = lang === "tr";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filteredProjects =
    activeCat === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === activeCat);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("muhammetmeteaksoy@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("sending");
    const form = e.currentTarget;
    try {
      const res = await fetch("https://formspree.io/f/xzzveknr", {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setFormStatus("ok");
        form.reset();
      } else {
        setFormStatus("err");
      }
    } catch {
      setFormStatus("err");
    }
  };

  return (
    <div className="min-h-screen bg-[#072D59] text-[#DBF2FC]">
      {/* ======================== NAVIGATION ======================== */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#072D59]/88 backdrop-blur-xl border-b border-[#DBF2FC]/12 py-3 shadow-lg shadow-[#041B38]/40"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 md:px-8 flex items-center justify-between">
          <a
            href="#top"
            className={`text-base md:text-lg font-bold tracking-tight transition-colors ${
              scrolled ? "text-[#DBF2FC]" : "text-[#072D59]"
            }`}
          >
            Muhammet Mete Aksoy
          </a>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium">
            {[
              { href: "#projects", label: t.navProjects },
              { href: "#experience", label: t.navExp },
              { href: "#skills", label: t.navSkills },
              { href: "#contact", label: t.navContact },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`transition-colors ${
                  scrolled
                    ? "text-[#DBF2FC]/80 hover:text-white"
                    : "text-[#072D59]/80 hover:text-[#072D59]"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="/Muhammet_Mete_Aksoy_CV.pdf"
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition ${
                scrolled
                  ? "border-[#DBF2FC]/25 text-[#DBF2FC] hover:bg-[#DBF2FC]/10"
                  : "border-[#072D59]/25 text-[#072D59] hover:bg-[#072D59]/8"
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              {t.cvBtn}
            </a>

            <button
              onClick={() => setLang(isTr ? "en" : "tr")}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold border transition cursor-pointer ${
                scrolled
                  ? "border-[#DBF2FC]/25 text-[#DBF2FC] hover:bg-[#DBF2FC]/10"
                  : "border-[#072D59]/25 text-[#072D59] hover:bg-[#072D59]/8"
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              {lang.toUpperCase()}
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#FD6E88] text-white shadow-md shadow-[#FD6E88]/30 hover:brightness-105 transition"
            >
              {t.navContact}
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
            className={`md:hidden p-2 rounded-lg ${
              scrolled ? "text-[#DBF2FC]" : "text-[#072D59]"
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="md:hidden bg-[#072D59] border-b border-[#DBF2FC]/15 px-5 pt-3 pb-5 space-y-3"
            >
              {[
                { href: "#projects", label: t.navProjects },
                { href: "#experience", label: t.navExp },
                { href: "#skills", label: t.navSkills },
                { href: "#contact", label: t.navContact },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-1.5 text-sm font-medium text-[#DBF2FC]/90 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-2 flex flex-wrap items-center gap-2">
                <a
                  href="/Muhammet_Mete_Aksoy_CV.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border border-[#DBF2FC]/25 text-[#DBF2FC]"
                >
                  <FileText className="w-3.5 h-3.5" />
                  {t.cvBtn}
                </a>
                <button
                  onClick={() => setLang(isTr ? "en" : "tr")}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold border border-[#DBF2FC]/25 text-[#DBF2FC]"
                >
                  <Globe className="w-3.5 h-3.5" />
                  {lang.toUpperCase()}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ======================== HERO (SEAL BLUE -> NAVY BLUE + FLUTED GLASS ORB) ======================== */}
      <section
        id="top"
        className="relative pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #DBF2FC 0%, #D2EEFB 36%, #5B9BD0 72%, #072D59 100%)",
        }}
      >
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Editorial Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 z-10"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#072D59]/8 border border-[#072D59]/15 text-[#072D59] text-[11px] font-semibold tracking-wider uppercase">
                <span className="w-2 h-2 rounded-full bg-[#FD6E88]" />
                {t.heroTag}
              </div>

              <h1 className="mt-5 text-4xl sm:text-5xl md:text-6xl leading-[1.08] tracking-tight text-[#072D59]">
                <span className="block font-light">Muhammet</span>
                <span
                  className="block font-semibold italic mt-1"
                  style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                >
                  Mete Aksoy
                </span>
              </h1>

              <p className="mt-5 text-base md:text-lg text-[#072D59]/80 max-w-xl leading-relaxed font-normal">
                {t.heroSub}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FD6E88] text-white font-semibold text-sm shadow-lg shadow-[#FD6E88]/35 hover:translate-y-[-1px] hover:brightness-105 transition"
                >
                  {t.heroPrimaryCta}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="/Muhammet_Mete_Aksoy_Portfolyo.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#072D59] text-[#DBF2FC] font-semibold text-sm shadow-md shadow-[#072D59]/20 hover:bg-[#0A3B73] transition"
                >
                  <FileText className="w-4 h-4" />
                  {t.heroSecondaryCta}
                </a>
              </div>
            </motion.div>

            {/* Right Visual Sculpture: Luminous Crimson/Navy/Seal Orb + Fluted Glass */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="lg:col-span-5 relative h-[320px] sm:h-[380px] flex items-center justify-center"
            >
              {/* Ambient Backlight */}
              <div
                className="absolute w-72 h-72 sm:w-80 sm:h-80 rounded-full blur-3xl opacity-75"
                style={{
                  background:
                    "radial-gradient(circle at 35% 35%, #FD6E88 0%, #5899D4 50%, #072D59 100%)",
                }}
              />

              {/* Main 3D Sphere */}
              <div
                className="orb-animate relative w-60 h-60 sm:w-72 sm:h-72 rounded-full shadow-2xl overflow-hidden"
                style={{
                  background:
                    "radial-gradient(circle at 28% 28%, #DBF2FC 0%, #FD6E88 34%, #1A4E85 68%, #072D59 100%)",
                  boxShadow:
                    "inset -18px -24px 40px rgba(4, 22, 48, 0.7), inset 14px 14px 32px rgba(255, 255, 255, 0.65), 0 25px 60px rgba(7, 45, 89, 0.35)",
                }}
              >
                <div
                  className="absolute top-6 right-8 w-28 h-20 rounded-full blur-md opacity-70"
                  style={{
                    background: "radial-gradient(circle, #FD6E88 0%, transparent 70%)",
                  }}
                />
              </div>

              {/* Fluted / Ribbed Glass Overlay Panel on Left Half */}
              <div className="fluted-glass absolute left-4 sm:left-8 top-2 bottom-2 w-[46%] rounded-2xl pointer-events-none" />
            </motion.div>
          </div>

          {/* Core Stack Strip at Bottom of Hero */}
          <div className="mt-14 pt-6 border-t border-[#DBF2FC]/20">
            <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#DBF2FC]/75 mb-3">
              {t.stackLabel}
            </div>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-2 text-sm md:text-base font-semibold tracking-tight text-white/95">
              <span>PX4 & ArduPilot</span>
              <span className="text-[#FD6E88]">•</span>
              <span>ROS2 & Gazebo</span>
              <span className="text-[#FD6E88]">•</span>
              <span>YOLOv8 & TensorRT</span>
              <span className="text-[#FD6E88]">•</span>
              <span>PyQt5 & OpenGL</span>
              <span className="text-[#FD6E88]">•</span>
              <span>GNU Radio (EW)</span>
              <span className="text-[#FD6E88]">•</span>
              <span>KiCad 9 PCB</span>
              <span className="text-[#FD6E88]">•</span>
              <span>Flutter & Next.js</span>
            </div>
          </div>
        </div>
      </section>

      {/* ======================== PROJECTS (SIDE-BY-SIDE VISUAL CARDS) ======================== */}
      <section id="projects" className="scroll-mt-24 py-20 md:py-24 bg-[#072D59]">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="text-xs font-bold tracking-[0.18em] uppercase text-[#FD6E88]">
                {t.projectsEyebrow}
              </div>
              <h2 className="mt-2 text-3xl md:text-4xl font-bold text-white tracking-tight">
                {t.projectsTitle}
              </h2>
              <p className="mt-2 text-sm md:text-base text-[#DBF2FC]/70 max-w-xl">
                {t.projectsDesc}
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "all", label: t.catAll },
                  { id: "uav", label: t.catUav },
                  { id: "gcs", label: t.catGcs },
                  { id: "hw", label: t.catHw },
                  { id: "software", label: t.catSw },
                ] as { id: Category; label: string }[]
              ).map((cat) => {
                const active = activeCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCat(cat.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                      active
                        ? "bg-[#FD6E88] text-white shadow-md shadow-[#FD6E88]/25"
                        : "bg-[#DBF2FC]/8 text-[#DBF2FC]/80 border border-[#DBF2FC]/15 hover:bg-[#DBF2FC]/15"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Horizontal Visual + Content Cards */}
          <div className="space-y-6">
            {filteredProjects.map((proj, idx) => {
              const title = isTr ? proj.titleTr : proj.titleEn;
              const desc = isTr ? proj.descTr : proj.descEn;
              const badge = isTr ? proj.badgeTr : proj.badgeEn;

              return (
                <motion.article
                  key={proj.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.2) }}
                  className="group grid md:grid-cols-12 gap-6 items-center rounded-2xl bg-[#0B386B]/65 border border-[#DBF2FC]/14 p-4 sm:p-5 hover:border-[#DBF2FC]/30 transition shadow-xl shadow-[#041A35]/30"
                >
                  {/* Visual Preview (Left on even, Right on odd for editorial rhythm, or consistently side-by-side) */}
                  <div className="md:col-span-5 relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#052042] border border-[#DBF2FC]/12">
                    <img
                      src={proj.image}
                      alt={title}
                      loading="lazy"
                      onClick={() => setLightbox({ src: proj.image, title })}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500 cursor-zoom-in"
                    />
                    <button
                      onClick={() => setLightbox({ src: proj.image, title })}
                      aria-label="Görseli Büyüt"
                      className="absolute bottom-2.5 right-2.5 p-2 rounded-lg bg-[#072D59]/80 backdrop-blur-md text-[#DBF2FC] border border-[#DBF2FC]/20 opacity-0 group-hover:opacity-100 transition cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Concise Details Side-by-Side */}
                  <div className="md:col-span-7 flex flex-col justify-between py-1">
                    <div>
                      <span className="inline-block text-[11px] font-semibold tracking-wide uppercase text-[#FD6E88]">
                        {badge}
                      </span>
                      <h3 className="mt-1 text-xl sm:text-2xl font-bold text-white tracking-tight">
                        {title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-[15px] text-[#DBF2FC]/80 leading-relaxed">
                        {desc}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {proj.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-[#DBF2FC]/10 text-[#DBF2FC] border border-[#DBF2FC]/15"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {proj.links.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-2.5">
                        {proj.links.map((lk) => (
                          <a
                            key={lk.href}
                            href={lk.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#DBF2FC] text-[#072D59] hover:bg-white transition"
                          >
                            {isTr ? lk.labelTr : lk.labelEn}
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======================== EXPERIENCE, EDUCATION & LICENSES ======================== */}
      <section
        id="experience"
        className="scroll-mt-24 py-20 bg-[#052347] border-y border-[#DBF2FC]/10"
      >
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="mb-12">
            <div className="text-xs font-bold tracking-[0.18em] uppercase text-[#FD6E88]">
              {t.expEyebrow}
            </div>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-white tracking-tight">
              {t.expTitle}
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Leadership Timeline */}
            <div className="lg:col-span-7 rounded-2xl bg-[#072D59]/80 border border-[#DBF2FC]/14 p-6">
              <h3 className="text-lg font-bold text-white mb-5">{t.leadershipHeading}</h3>
              <div className="space-y-5 border-l-2 border-[#FD6E88]/50 pl-5">
                {[
                  {
                    role: isTr
                      ? "Elektronik Harp Takım Kaptanı"
                      : "Electronic Warfare Team Leader",
                    org: "KTÜ Savunma ve Ar-Ge Topluluğu (SARGE)",
                    date: isTr ? "09.2026 – Devam Ediyor" : "09.2026 – Present",
                    note: isTr
                      ? "Yön bulma/konum belirleme, RF haberleşme ve donanım birimi yönetimi."
                      : "Direction finding, RF communications, and hardware unit leadership.",
                  },
                  {
                    role: isTr ? "Yönetim Kurulu Üyesi" : "Board Member",
                    org: "KTÜ Savunma ve Ar-Ge Topluluğu (SARGE)",
                    date: isTr ? "09.2025 – Devam Ediyor" : "09.2025 – Present",
                    note: isTr
                      ? "Teknik takım koordinasyonu ve KTÜ SARGE EXPO savunma sanayi fuarı organizasyonu."
                      : "Technical team coordination and organizing the SARGE EXPO defense industry fair.",
                  },
                  {
                    role: isTr
                      ? "Alaca Savaşan İHA Takım Kaptanı"
                      : "Alaca Fighter UAV Team Leader",
                    org: "KTÜ Savunma ve Ar-Ge Topluluğu (SARGE)",
                    date: "08.2025 – 08.2026",
                    note: isTr
                      ? "Sabit kanat otonom görev algoritmaları, simülasyon ve aviyonik ekip liderliği."
                      : "Led fixed-wing autonomous algorithms, simulation, and avionics integration.",
                  },
                  {
                    role: isTr
                      ? "Alkabörü İHA Elektrik & Yazılım Üyesi"
                      : "Alkabörü UAV Electrical & Software Member",
                    org: "KTÜ Savunma ve Ar-Ge Topluluğu (SARGE)",
                    date: "10.2024 – 07.2025",
                    note: isTr
                      ? "TEKNOFEST Uluslararası İHA Yarışması Serbest Görev Türkiye 6.'lığı (~690 takım)."
                      : "Ranked 6th out of ~690 teams in TEKNOFEST International UAV Competition.",
                  },
                ].map((item) => (
                  <div key={item.role} className="relative">
                    <span className="absolute -left-[25px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#FD6E88]" />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-semibold text-white text-base">{item.role}</h4>
                      <span className="text-xs font-medium text-[#DBF2FC]/65">{item.date}</span>
                    </div>
                    <div className="text-xs font-medium text-[#DBF2FC]/85 mt-0.5">{item.org}</div>
                    <p className="text-xs sm:text-sm text-[#DBF2FC]/70 mt-1">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education + Certifications + Documents */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-[#072D59]/80 border border-[#DBF2FC]/14 p-6">
                <h3 className="text-lg font-bold text-white mb-4">{t.eduHeading}</h3>
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-semibold text-white">Karadeniz Teknik Üniversitesi</h4>
                    <span className="text-xs text-[#DBF2FC]/65">2024 – 2029</span>
                  </div>
                  <p className="text-sm text-[#DBF2FC]/80 mt-1">
                    {isTr
                      ? "Elektrik-Elektronik Mühendisliği (%100 İngilizce), Lisans"
                      : "B.Sc. in Electrical & Electronics Engineering (100% English)"}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-[#072D59]/80 border border-[#DBF2FC]/14 p-6">
                <h3 className="text-lg font-bold text-white mb-4">{t.certsHeading}</h3>
                <ul className="space-y-2.5 text-sm text-[#DBF2FC]/85">
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FD6E88] mt-2 shrink-0" />
                    <span>
                      {isTr
                        ? "SHGM İHA-1 Ticari Pilot Lisansı"
                        : "SHGM UAV-1 Commercial Pilot License"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FD6E88] mt-2 shrink-0" />
                    <span>
                      {isTr
                        ? "Türk Hava Kurumu Radyo Kontrollü Model Uçak (B) Sertifikası"
                        : "THK Radio Controlled Model Aircraft (B) Certificate"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FD6E88] mt-2 shrink-0" />
                    <span>
                      {isTr
                        ? "TÜBİTAK Millî Teknoloji Kulüpler Birliği Akademisi"
                        : "TÜBİTAK National Technology Clubs Academy"}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl bg-[#DBF2FC] text-[#072D59] p-6">
                <h3 className="text-base font-bold">{t.docsHeading}</h3>
                <p className="text-xs text-[#072D59]/75 mt-1">
                  {isTr
                    ? "Güncel özgeçmiş ve detaylı görsel proje portfolyosu (PDF)."
                    : "Up-to-date resume and illustrated engineering portfolio (PDF)."}
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <a
                    href="/Muhammet_Mete_Aksoy_CV.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#072D59] text-white hover:bg-[#0B3C75] transition"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    {t.cvBtn}
                  </a>
                  <a
                    href="/Muhammet_Mete_Aksoy_Portfolyo.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#FD6E88] text-white hover:brightness-105 transition"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    {t.portfolioBtn}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================== CAPABILITIES / SKILLS ======================== */}
      <section id="skills" className="scroll-mt-24 py-20 bg-[#072D59]">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="mb-10">
            <div className="text-xs font-bold tracking-[0.18em] uppercase text-[#FD6E88]">
              {t.skillsEyebrow}
            </div>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-white tracking-tight">
              {t.skillsTitle}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: isTr ? "Otonomi & Simülasyon" : "Autonomy & Simulation",
                items: [
                  "PX4 & ArduPilot",
                  "ROS2 & Gazebo",
                  "MAVLink (PyMAVLink / DroneKit)",
                  "IBVS & MPC Takip Algoritmaları",
                  "MATLAB & Simulink",
                ],
              },
              {
                title: isTr ? "Yapay Zeka & Görüntü" : "Vision & Edge AI",
                items: [
                  "YOLOv8 (Ultralytics)",
                  "NVIDIA TensorRT (.engine)",
                  "OpenCV & GStreamer",
                  "NVIDIA Jetson Nano",
                  "Kaggle Veri Modelleme",
                ],
              },
              {
                title: isTr ? "Donanım & Elektronik Harp" : "Hardware & EW",
                items: [
                  "KiCad 9 (Şematik & PCB)",
                  "GNU Radio & RF Yön Bulma",
                  "Aviyonik Sistem Entegrasyonu",
                  "Mikrodenetleyiciler & C/C++",
                  "Linux (Ubuntu)",
                ],
              },
              {
                title: isTr ? "Yazılım & Arayüz" : "Software & Interfaces",
                items: [
                  "Python (PyQt5, PyQtGraph, OpenGL)",
                  "Dart / Flutter (Google Play)",
                  "TypeScript / Next.js",
                  "C# / Unity 3D & Blender",
                  "Git, GitHub & SQLite3",
                ],
              },
            ].map((group) => (
              <div
                key={group.title}
                className="rounded-2xl bg-[#0B386B]/60 border border-[#DBF2FC]/14 p-5"
              >
                <h3 className="text-base font-bold text-white pb-3 border-b border-[#DBF2FC]/12">
                  {group.title}
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#DBF2FC]/80">
                  {group.items.map((skill) => (
                    <li key={skill} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FD6E88]" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================== CONTACT ======================== */}
      <section
        id="contact"
        className="scroll-mt-24 py-20 bg-[#052347] border-t border-[#DBF2FC]/12"
      >
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <div className="text-xs font-bold tracking-[0.18em] uppercase text-[#FD6E88]">
                {t.contactEyebrow}
              </div>
              <h2 className="mt-2 text-3xl md:text-4xl font-bold text-white tracking-tight">
                {t.contactTitle}
              </h2>
              <p className="mt-3 text-sm md:text-base text-[#DBF2FC]/75 leading-relaxed">
                {t.contactDesc}
              </p>

              <div className="mt-7 space-y-3.5 text-sm">
                <div className="flex items-center justify-between gap-2 p-3.5 rounded-xl bg-[#072D59] border border-[#DBF2FC]/15">
                  <a
                    href="mailto:muhammetmeteaksoy@gmail.com"
                    className="flex items-center gap-2.5 text-white hover:text-[#DBF2FC] truncate"
                  >
                    <Mail className="w-4 h-4 text-[#FD6E88] shrink-0" />
                    <span className="truncate">muhammetmeteaksoy@gmail.com</span>
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-[#DBF2FC]/12 text-[#DBF2FC] hover:bg-[#DBF2FC]/20 transition shrink-0 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-300" />
                        {t.copied}
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        {t.copyEmail}
                      </>
                    )}
                  </button>
                </div>

                <a
                  href="tel:+905516884240"
                  className="flex items-center gap-2.5 p-3.5 rounded-xl bg-[#072D59] border border-[#DBF2FC]/15 text-white hover:border-[#DBF2FC]/35 transition"
                >
                  <Phone className="w-4 h-4 text-[#FD6E88]" />
                  <span>+90 551 688 42 40</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/mete-aksoy-ktu-sarge"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-[#072D59] border border-[#DBF2FC]/15 text-white hover:border-[#DBF2FC]/35 transition"
                >
                  <span className="flex items-center gap-2.5">
                    <Linkedin className="w-4 h-4 text-[#FD6E88]" />
                    linkedin.com/in/mete-aksoy-ktu-sarge
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#DBF2FC]/60" />
                </a>

                <a
                  href="https://github.com/Mete-Aksoy"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-[#072D59] border border-[#DBF2FC]/15 text-white hover:border-[#DBF2FC]/35 transition"
                >
                  <span className="flex items-center gap-2.5">
                    <Github className="w-4 h-4 text-[#FD6E88]" />
                    github.com/Mete-Aksoy
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#DBF2FC]/60" />
                </a>

                <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-[#072D59]/60 border border-[#DBF2FC]/10 text-[#DBF2FC]/80">
                  <MapPin className="w-4 h-4 text-[#FD6E88]" />
                  <span>Trabzon, Türkiye</span>
                </div>
              </div>
            </div>

            {/* Clean Contact Form */}
            <div className="lg:col-span-7 rounded-2xl bg-[#072D59] border border-[#DBF2FC]/15 p-6 sm:p-8">
              <form onSubmit={handleFormSubmit} className="space-y-4" noValidate>
                <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" />
                <input type="hidden" name="_subject" value="Muhammet Mete Aksoy — Portfolyo Mesajı" />

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#DBF2FC]/80 mb-1.5">
                      {t.formName}
                    </label>
                    <input
                      name="name"
                      required
                      placeholder={t.formName}
                      className="w-full rounded-xl bg-[#052347] border border-[#DBF2FC]/20 px-4 py-3 text-sm text-white placeholder-[#DBF2FC]/40 focus:outline-none focus:border-[#FD6E88]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#DBF2FC]/80 mb-1.5">
                      {t.formEmail}
                    </label>
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="ornek@kurum.com"
                      className="w-full rounded-xl bg-[#052347] border border-[#DBF2FC]/20 px-4 py-3 text-sm text-white placeholder-[#DBF2FC]/40 focus:outline-none focus:border-[#FD6E88]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#DBF2FC]/80 mb-1.5">
                    {isTr ? "Mesaj" : "Message"}
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    placeholder={t.formMsg}
                    className="w-full rounded-xl bg-[#052347] border border-[#DBF2FC]/20 px-4 py-3 text-sm text-white placeholder-[#DBF2FC]/40 focus:outline-none focus:border-[#FD6E88]"
                  />
                </div>

                {formStatus === "ok" && (
                  <div className="rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-200 px-4 py-2.5 text-sm">
                    {t.formOk}
                  </div>
                )}
                {formStatus === "err" && (
                  <div className="rounded-xl bg-[#FD6E88]/15 border border-[#FD6E88]/40 text-[#FD6E88] px-4 py-2.5 text-sm">
                    {t.formErr}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={formStatus === "sending"}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#FD6E88] text-white font-semibold text-sm shadow-lg shadow-[#FD6E88]/30 hover:brightness-105 disabled:opacity-60 transition cursor-pointer"
                >
                  {formStatus === "sending" ? t.formSending : t.formSend}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ======================== FOOTER ======================== */}
      <footer className="py-8 bg-[#041B38] border-t border-[#DBF2FC]/10">
        <div className="max-w-6xl mx-auto px-5 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#DBF2FC]/65">
          <div>
            © {new Date().getFullYear()} <strong className="text-white font-semibold">Muhammet Mete Aksoy</strong>.{" "}
            {t.rights}
          </div>
          <div className="flex items-center gap-5">
            <a href="https://github.com/Mete-Aksoy" target="_blank" rel="noreferrer" className="hover:text-white transition">
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/mete-aksoy-ktu-sarge"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              LinkedIn
            </a>
            <a href="/Muhammet_Mete_Aksoy_CV.pdf" target="_blank" rel="noreferrer" className="hover:text-white transition">
              CV (PDF)
            </a>
          </div>
        </div>
      </footer>

      {/* ======================== LIGHTBOX MODAL ======================== */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[60] bg-[#041B38]/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-2xl overflow-hidden bg-[#072D59] border border-[#DBF2FC]/25 shadow-2xl"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#DBF2FC]/15">
                <span className="text-sm font-semibold text-white">{lightbox.title}</span>
                <button
                  onClick={() => setLightbox(null)}
                  className="p-1.5 rounded-lg text-[#DBF2FC] hover:bg-[#DBF2FC]/10 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <img src={lightbox.src} alt={lightbox.title} className="w-full max-h-[78vh] object-contain bg-[#041B38]" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
