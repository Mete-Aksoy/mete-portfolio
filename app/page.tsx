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
  Globe,
  Check,
  Copy,
  X,
  Menu,
  Maximize2,
  Youtube,
  Smartphone,
} from "lucide-react";

type Lang = "tr" | "en";
type Category = "all" | "uav" | "gcs" | "hw" | "software";

interface ProjectLink {
  labelTr: string;
  labelEn: string;
  href: string;
  kind?: "github" | "linkedin" | "youtube" | "play" | "web";
}

interface ProjectItem {
  id: string;
  category: Exclude<Category, "all">;
  ongoing?: boolean;
  periodTr: string;
  periodEn: string;
  badgeTr: string;
  badgeEn: string;
  titleTr: string;
  titleEn: string;
  descTr: string;
  descEn: string;
  image: string;
  tags: string[];
  links: ProjectLink[];
}

// Strict chronological order: Newest / Ongoing -> Completed (Newest to Oldest)
const PROJECTS: ProjectItem[] = [
  {
    id: "elektronik-harp",
    category: "hw",
    ongoing: true,
    periodTr: "Devam Ediyor",
    periodEn: "Ongoing",
    badgeTr: "Takım Kaptanı & Donanım Sorumlusu",
    badgeEn: "Team Leader & Hardware Lead",
    titleTr: "Elektronik Harp Sistemleri (KTÜ SARGE)",
    titleEn: "Electronic Warfare Systems (KTÜ SARGE)",
    descTr:
      "Yön bulma ve konum belirleme (Direction Finding), GNU Radio tabanlı sinyal analizi, RF haberleşme mimarisi ve anten seçimi süreçlerinin teknik liderliği.",
    descEn:
      "Leading hardware development on direction finding, GNU Radio signal processing, RF communication links, and antenna selection.",
    image: "/projects/elektronik-harp.jpg",
    tags: ["Elektronik Harp", "GNU Radio", "Direction Finding", "RF & Anten"],
    links: [
      {
        labelTr: "KTÜ SARGE LinkedIn",
        labelEn: "KTÜ SARGE LinkedIn",
        href: "https://www.linkedin.com/company/ktusarge/",
        kind: "linkedin",
      },
    ],
  },
  {
    id: "drssports",
    category: "software",
    ongoing: true,
    periodTr: "Devam Ediyor",
    periodEn: "Ongoing",
    badgeTr: "Mobil Uygulama & Sosyal Medya Otomasyonu",
    badgeEn: "Mobile App & Social Automation",
    titleTr: "DRSSports — Formula 1 Uygulaması",
    titleEn: "DRSSports — Formula 1 App",
    descTr:
      "Canlı yarış takvimi, puan durumu ve seans sonuçları sunan Google Play uygulaması ile X ve Instagram için veri odaklı içerik botları.",
    descEn:
      "Google Play app delivering live F1 schedules, standings, and session results, paired with automated X and Instagram content bots.",
    image: "/projects/drssports.jpg",
    tags: ["Flutter", "Dart", "Firebase", "REST API", "Google Play"],
    links: [
      {
        labelTr: "Play Store",
        labelEn: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.drssports.drs_sports_app&pcampaignid=web_share",
        kind: "play",
      },
      {
        labelTr: "drssports.com.tr",
        labelEn: "drssports.com.tr",
        href: "http://drssports.com.tr/",
        kind: "web",
      },
    ],
  },
  {
    id: "savasan-algoritma",
    category: "uav",
    periodTr: "Tamamlandı",
    periodEn: "Completed",
    badgeTr: "Otonom Görev & Görüntü İşleme",
    badgeEn: "Autonomous Mission & Computer Vision",
    titleTr: "Savaşan İHA Otonom Takip & Kamikaze Algoritmaları",
    titleEn: "Fighter UAV Autonomous Pursuit & Kamikaze Algorithms",
    descTr:
      "Yarışma sunucusu telemetrisi ve özel nesne tespit modeliyle rakip İHA'ya kilitlenen gerçek zamanlı takip sistemi ile otonom kamikaze dalış algoritması.",
    descEn:
      "Real-time aerial target pursuit filtering server telemetry with custom object detection, alongside autonomous kamikaze dive guidance tested in simulation.",
    image: "/projects/savasan-algoritma.jpg",
    tags: ["Python", "YOLOv8", "Otonom Güdüm", "Gazebo Simülasyon", "MAVLink"],
    links: [
      {
        labelTr: "LinkedIn Gönderisi",
        labelEn: "LinkedIn Post",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7530733539529662464/",
        kind: "linkedin",
      },
    ],
  },
  {
    id: "savasan-iha",
    category: "uav",
    periodTr: "Tamamlandı",
    periodEn: "Completed",
    badgeTr: "Sabit Kanat İHA • Takım Kaptanı",
    badgeEn: "Fixed-Wing UAV • Team Leader",
    titleTr: "Alaca Savaşan İHA",
    titleEn: "Alaca Fighter UAV",
    descTr:
      "TEKNOFEST Savaşan İHA süreci kapsamında sabit kanatlı İHA'nın aviyonik sistem entegrasyonu, mekanik üretimi, uçuş testleri ve ekip koordinasyonu.",
    descEn:
      "Team leadership across fixed-wing avionics integration, airframe production, flight testing, and technical coordination for TEKNOFEST Fighter UAV.",
    image: "/projects/savasan-iha.jpg",
    tags: ["Sabit Kanat", "PX4 / ArduPilot", "Aviyonik", "Sistem Mühendisliği"],
    links: [
      {
        labelTr: "LinkedIn Gönderisi",
        labelEn: "LinkedIn Post",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7530261965081042944/",
        kind: "linkedin",
      },
    ],
  },
  {
    id: "sarge-expo",
    category: "hw",
    periodTr: "Tamamlandı",
    periodEn: "Completed",
    badgeTr: "Yönetim Kurulu • Savunma Sanayi Fuarı",
    badgeEn: "Board Member • Defense Industry Summit",
    titleTr: "KTÜ SARGE EXPO 2026",
    titleEn: "KTÜ SARGE EXPO 2026",
    descTr:
      "ASELSAN, HAVELSAN HTR, TÜBİTAK SAGE, SAHA İstanbul ve TİSAŞ gibi öncü savunma kuruluşlarının katılımıyla düzenlenen teknik zirve ve fuar organizasyonu.",
    descEn:
      "Organized university-wide defense technology summit hosting engineering sessions with ASELSAN, HAVELSAN HTR, TÜBİTAK SAGE, and SAHA İstanbul.",
    image: "/projects/sarge-expo.jpg",
    tags: ["Savunma Sanayii", "Teknik Zirve", "Organizasyon", "KTÜ SARGE"],
    links: [
      {
        labelTr: "LinkedIn Gönderisi",
        labelEn: "LinkedIn Post",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7462056809550458880/",
        kind: "linkedin",
      },
    ],
  },
  {
    id: "pricetaker",
    category: "software",
    periodTr: "Tamamlandı",
    periodEn: "Completed",
    badgeTr: "Veri Otomasyonu & Masaüstü Yazılım",
    badgeEn: "Data Automation & Desktop App",
    titleTr: "Price-Taker Pro",
    titleEn: "Price-Taker Pro",
    descTr:
      "E-ticaret fiyat değişimlerini gerçek zamanlı izleyip SQLite veritabanıyla anlık al/sat sinyalleri ve bildirimler üreten çok iş parçacıklı masaüstü yazılımı.",
    descEn:
      "Multi-threaded desktop software monitoring real-time marketplace price shifts with SQLite storage and instant buy/sell alerts.",
    image: "/projects/pricetaker.jpg",
    tags: ["Python", "PyQt5", "SQLite3", "BeautifulSoup4"],
    links: [
      {
        labelTr: "GitHub",
        labelEn: "GitHub",
        href: "https://github.com/Mete-Aksoy/Price-Taker-pro",
        kind: "github",
      },
      {
        labelTr: "LinkedIn Gönderisi",
        labelEn: "LinkedIn Post",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7412134334197006336/",
        kind: "linkedin",
      },
    ],
  },
  {
    id: "kicad-pcb",
    category: "hw",
    periodTr: "Tamamlandı",
    periodEn: "Completed",
    badgeTr: "Elektronik Kart Tasarımı",
    badgeEn: "Circuit & PCB Design",
    titleTr: "KiCad 9 Donanım & PCB Tasarımı",
    titleEn: "KiCad 9 Hardware & PCB Design",
    descTr:
      "Şematik devre çizimi, çift katmanlı PCB bakır yol yerleşimi, DRC/ERC kural doğrulaması ve 3 boyutlu kart modellemesi.",
    descEn:
      "Schematic capture, two-layer PCB layout routing, DRC/ERC verification, and 3D board rendering in KiCad 9.",
    image: "/projects/kicad-pcb.jpg",
    tags: ["KiCad 9", "Schematic", "PCB Layout", "DRC / ERC"],
    links: [
      {
        labelTr: "GitHub",
        labelEn: "GitHub",
        href: "https://github.com/Mete-Aksoy/led-button-test",
        kind: "github",
      },
    ],
  },
  {
    id: "rocket-gcs",
    category: "gcs",
    periodTr: "Tamamlandı",
    periodEn: "Completed",
    badgeTr: "Telemetri & 3B Görselleştirme",
    badgeEn: "Telemetry & 3D Visualization",
    titleTr: "Rocket GCS — Roket Yer Kontrol İstasyonu",
    titleEn: "Rocket GCS — Rocket Ground Station",
    descTr:
      "Canlı sensör grafikleri, OpenGL 3B roket yönelim modeli, Folium GPS haritası ve CRC16 doğrulamalı uçuş aşaması algılayıcı.",
    descEn:
      "Live telemetry plots, OpenGL 3D rocket attitude visualization, Folium GPS map, and CRC16-verified flight stage detection.",
    image: "/projects/rocket-gcs.jpg",
    tags: ["Python", "PyQt5", "OpenGL", "PyQtGraph", "CRC16"],
    links: [
      {
        labelTr: "GitHub",
        labelEn: "GitHub",
        href: "https://github.com/Mete-Aksoy/bir_roket_tak-m-",
        kind: "github",
      },
      {
        labelTr: "LinkedIn Gönderisi",
        labelEn: "LinkedIn Post",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7530252637309579265/",
        kind: "linkedin",
      },
    ],
  },
  {
    id: "dual-gcs",
    category: "gcs",
    periodTr: "Tamamlandı",
    periodEn: "Completed",
    badgeTr: "Komuta Kontrol Arayüzü",
    badgeEn: "Command & Control Interface",
    titleTr: "Dual-UAV Yer Kontrol İstasyonu",
    titleEn: "Dual-UAV Ground Control Station",
    descTr:
      "Sabit ve döner kanat İHA'ları tek ekrandan eşzamanlı yöneten; canlı TCP video akışı, YOLOv8 hedef tespiti ve dinamik görev planlama sunan komuta yazılımı.",
    descEn:
      "Custom GCS controlling fixed-wing and rotary-wing UAVs simultaneously with live TCP video, YOLOv8 detection on Jetson Nano, and mission planning.",
    image: "/projects/dual-gcs.jpg",
    tags: ["Python", "PyQt5", "PyMAVLink", "DroneKit", "YOLOv8"],
    links: [
      {
        labelTr: "GitHub",
        labelEn: "GitHub",
        href: "https://github.com/Mete-Aksoy/gcs-ground-control-station",
        kind: "github",
      },
      {
        labelTr: "LinkedIn Gönderisi",
        labelEn: "LinkedIn Post",
        href: "https://www.linkedin.com/posts/mete-aksoy-73515b369_groundcontrolstation-autonomousdrones-mavlink-activity-7335308943541329938--2K8",
        kind: "linkedin",
      },
    ],
  },
  {
    id: "alkaboru-iha",
    category: "uav",
    periodTr: "Tamamlandı",
    periodEn: "Completed",
    badgeTr: "TEKNOFEST Türkiye 6.'lığı",
    badgeEn: "TEKNOFEST 6th Place in Türkiye",
    titleTr: "Alkabörü Serbest Görev İHA",
    titleEn: "Alkabörü Free-Mission UAV",
    descTr:
      "TEKNOFEST Uluslararası İHA Yarışması Serbest Görev kategorisinde ~690 takım arasından Türkiye 6.'lığı kazanan İHA; aviyonik, haberleşme ve görüntü işleme.",
    descEn:
      "Ranked 6th among ~690 teams in TEKNOFEST International UAV Competition; contributed to avionics, telemetry topology, and vision.",
    image: "/projects/alkaboru-iha.jpg",
    tags: ["TEKNOFEST", "Aviyonik", "YOLOv8", "Haberleşme"],
    links: [
      {
        labelTr: "LinkedIn Gönderisi",
        labelEn: "LinkedIn Post",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7412284812889092096/",
        kind: "linkedin",
      },
      {
        labelTr: "KTÜ Haber",
        labelEn: "KTU News",
        href: "https://ktu.edu.tr/makina/haber/bolumumuz-sarge-toplulugu-teknofestte-buyuk-bir-basariya-imza-atti-R",
        kind: "web",
      },
    ],
  },
  {
    id: "unity-games",
    category: "software",
    periodTr: "Tamamlandı",
    periodEn: "Completed",
    badgeTr: "3B Simülasyon & Oyun Geliştirme",
    badgeEn: "3D Simulation & Game Dev",
    titleTr: "Unity 3D & Blender Oyun Prototipleri",
    titleEn: "Unity 3D & Blender Game Prototypes",
    descTr:
      "C# durum makinesi, ekonomi sistemi ve mobil kontroller içeren Survival & Trade oyunu ile Blender özel pistli 3B F1 yarış prototipi.",
    descEn:
      "Survival & Trade game built with C# state machines and economy scripts, alongside a 3D F1 racing prototype on custom Blender tracks.",
    image: "/projects/unity-games.jpg",
    tags: ["Unity 3D", "C#", "Blender", "State Machine"],
    links: [
      {
        labelTr: "LinkedIn Gönderisi",
        labelEn: "LinkedIn Post",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7406750916877512704/",
        kind: "linkedin",
      },
      {
        labelTr: "YouTube Demo",
        labelEn: "YouTube Demo",
        href: "https://youtube.com/playlist?list=PL-ntq9l6_c2crkskT7hxfuZeNUSOl9MnN",
        kind: "youtube",
      },
    ],
  },
];

const COPY = {
  tr: {
    navProjects: "Projeler",
    navExp: "Deneyim & Eğitim",
    navSkills: "Yetkinlikler",
    navContact: "İletişim",
    heroTag: "ELEKTRİK-ELEKTRONİK MÜHENDİSLİĞİ • SAVUNMA & OTONOM SİSTEMLER",
    heroSub:
      "Karadeniz Teknik Üniversitesi Elektrik-Elektronik Mühendisliği (%100 İngilizce) öğrencisi. Elektronik harp donanımları, otonom İHA algoritmaları, yer kontrol istasyonları (GCS) ve uçtan uca yazılım ürünleri geliştiriyorum.",
    heroPrimaryCta: "Projeleri İncele",
    heroSecondaryCta: "İletişime Geç",
    stackLabel: "TEKNOLOJİ EKOSİSTEMİ",
    projectsEyebrow: "KRONOLOJİK PORTFOLYO",
    projectsTitle: "Mühendislik & Yazılım Projeleri",
    projectsDesc: "Güncelden eskiye tüm Ar-Ge, savunma teknolojisi, donanım ve yazılım çalışmalarım.",
    catAll: "Tümü (11)",
    catUav: "İHA & Otonomi",
    catGcs: "Yer Kontrol (GCS)",
    catHw: "Elektronik Harp & Donanım",
    catSw: "Mobil & Yazılım",
    expEyebrow: "AKADEMİK & LİDERLİK GEÇMİŞİ",
    expTitle: "Görevler, Eğitim & Lisanslar",
    leadershipHeading: "Liderlik & Mühendislik Takımları",
    eduHeading: "Eğitim",
    certsHeading: "Resmi Lisanslar & Başarılar",
    skillsEyebrow: "TEKNİK YETKİNLİKLER",
    skillsTitle: "Mühendislik Araçları & Altyapı",
    contactEyebrow: "İLETİŞİM",
    contactTitle: "İletişime Geçin",
    contactDesc: "Staj, Ar-Ge projeleri veya teknik iş birlikleri için doğrudan ulaşabilirsiniz.",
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
    heroTag: "ELECTRICAL & ELECTRONICS ENGINEERING • DEFENSE & AUTONOMOUS SYSTEMS",
    heroSub:
      "Electrical & Electronics Engineering (100% English) student at Karadeniz Technical University. Developing electronic warfare systems, autonomous UAV algorithms, ground control stations (GCS), and full-stack software.",
    heroPrimaryCta: "Explore Projects",
    heroSecondaryCta: "Get in Touch",
    stackLabel: "CORE TECHNOLOGIES",
    projectsEyebrow: "CHRONOLOGICAL PORTFOLIO",
    projectsTitle: "Engineering & Software Projects",
    projectsDesc: "All R&D, defense tech, hardware, and software projects ordered from newest to oldest.",
    catAll: "All (11)",
    catUav: "UAV & Autonomy",
    catGcs: "Ground Control (GCS)",
    catHw: "EW & Hardware",
    catSw: "Mobile & Software",
    expEyebrow: "BACKGROUND & CREDENTIALS",
    expTitle: "Leadership, Education & Licenses",
    leadershipHeading: "Leadership & Engineering Teams",
    eduHeading: "Education",
    certsHeading: "Official Licenses & Achievements",
    skillsEyebrow: "CAPABILITIES",
    skillsTitle: "Engineering Stack & Tools",
    contactEyebrow: "CONTACT",
    contactTitle: "Get in Touch",
    contactDesc: "Reach out directly for engineering internships, R&D collaborations, or software projects.",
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

function LinkIcon({ kind }: { kind?: ProjectLink["kind"] }) {
  if (kind === "github") return <Github className="w-3.5 h-3.5" />;
  if (kind === "linkedin") return <Linkedin className="w-3.5 h-3.5" />;
  if (kind === "youtube") return <Youtube className="w-3.5 h-3.5" />;
  if (kind === "play") return <Smartphone className="w-3.5 h-3.5" />;
  return <ArrowUpRight className="w-3.5 h-3.5" />;
}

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
    const onScroll = () => setScrolled(window.scrollY > 32);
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
    <div className="min-h-screen bg-[#DBF2FC] text-[#072D59]">
      {/* ======================== NAVIGATION ======================== */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#DBF2FC]/85 backdrop-blur-xl border-b border-[#072D59]/10 py-3 shadow-sm"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 md:px-8 flex items-center justify-between">
          <a
            href="#top"
            className="text-base md:text-lg font-extrabold tracking-tight text-[#072D59]"
          >
            Muhammet Mete Aksoy
          </a>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-[#072D59]/80">
            {[
              { href: "#projects", label: t.navProjects },
              { href: "#experience", label: t.navExp },
              { href: "#skills", label: t.navSkills },
              { href: "#contact", label: t.navContact },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#FD6E88] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            <a
              href="https://github.com/Mete-Aksoy"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-full border border-[#072D59]/15 text-[#072D59] hover:bg-[#072D59] hover:text-white transition"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/mete-aksoy-ktu-sarge"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-full border border-[#072D59]/15 text-[#072D59] hover:bg-[#072D59] hover:text-white transition"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <button
              onClick={() => setLang(isTr ? "en" : "tr")}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-bold border border-[#072D59]/18 text-[#072D59] hover:bg-[#072D59]/8 transition cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" />
              {lang.toUpperCase()}
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-[#FD6E88] text-white shadow-md shadow-[#FD6E88]/35 hover:brightness-105 transition"
            >
              {t.navContact}
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
            className="md:hidden p-2 rounded-lg text-[#072D59]"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="md:hidden bg-[#DBF2FC]/95 backdrop-blur-xl border-b border-[#072D59]/12 px-5 pt-3 pb-5 space-y-3"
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
                  className="block py-1.5 text-sm font-semibold text-[#072D59]"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-2 flex items-center gap-3">
                <button
                  onClick={() => setLang(isTr ? "en" : "tr")}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border border-[#072D59]/20 text-[#072D59]"
                >
                  <Globe className="w-3.5 h-3.5" />
                  {lang.toUpperCase()}
                </button>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-[#FD6E88] text-white"
                >
                  {t.navContact}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ======================== HERO (SEAL BLUE + NAVY + CRIMSON + SEAMLESS PORTRAIT) ======================== */}
      <section
        id="top"
        className="relative pt-28 md:pt-32 pb-0 overflow-hidden"
        style={{
          background:
            "radial-gradient(circle at 78% 36%, rgba(253, 110, 136, 0.22) 0%, transparent 42%), radial-gradient(circle at 72% 58%, rgba(7, 45, 89, 0.16) 0%, transparent 48%), linear-gradient(180deg, #E8F7FE 0%, #DBF2FC 64%, #CBEBFA 100%)",
        }}
      >
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            {/* Left Editorial Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7 pb-10 lg:pb-16 z-10"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/65 backdrop-blur-md border border-[#072D59]/12 text-[#072D59] text-[11px] font-bold tracking-wider uppercase shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#FD6E88]" />
                {t.heroTag}
              </div>

              <h1 className="mt-5 text-4xl sm:text-5xl md:text-[62px] leading-[1.06] tracking-tight text-[#072D59]">
                <span className="block font-light">Muhammet</span>
                <span
                  className="block font-bold italic mt-1"
                  style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                >
                  Mete Aksoy
                </span>
              </h1>

              <p className="mt-5 text-base md:text-lg text-[#072D59]/80 max-w-xl leading-relaxed">
                {t.heroSub}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FD6E88] text-white font-bold text-sm shadow-lg shadow-[#FD6E88]/35 hover:translate-y-[-1px] hover:brightness-105 transition"
                >
                  {t.heroPrimaryCta}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#072D59] text-[#DBF2FC] font-bold text-sm shadow-lg shadow-[#072D59]/20 hover:bg-[#0B3C75] transition"
                >
                  {t.heroSecondaryCta}
                </a>
              </div>
            </motion.div>

            {/* Right Seamless Integrated Portrait Composition */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="lg:col-span-5 relative flex items-end justify-center h-[390px] sm:h-[450px] lg:h-[480px]"
            >
              {/* Soft Atmospheric Halo Behind Subject (Navy + Crimson + Seal Glow) */}
              <div
                className="absolute bottom-6 w-72 h-72 sm:w-84 sm:h-84 rounded-full pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at 38% 35%, #FD6E88 0%, #3E82BE 48%, #072D59 95%)",
                  opacity: 0.85,
                  filter: "blur(2px)",
                  boxShadow: "0 24px 70px rgba(7, 45, 89, 0.28)",
                }}
              />

              {/* Subtle Architectural Fluted Glass Accent Behind Left Shoulder */}
              <div className="fluted-glass-panel absolute left-6 sm:left-10 top-10 bottom-10 w-24 sm:w-28 rounded-2xl pointer-events-none opacity-80" />

              {/* Seamless Alpha-Blended Cutout Portrait */}
              <img
                src="/projects/mete-hero.png"
                alt="Muhammet Mete Aksoy"
                className="portrait-seamless-mask relative z-10 h-[96%] w-auto object-contain object-bottom select-none pointer-events-none drop-shadow-[0_18px_36px_rgba(7,45,89,0.28)]"
              />

              {/* Subtle Crimson Rim Glow Overlay */}
              <div
                className="absolute inset-x-0 bottom-0 h-20 z-20 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to top, #CBEBFA 0%, rgba(203, 235, 250, 0) 100%)",
                }}
              />
            </motion.div>
          </div>
        </div>

        {/* Navy Blue Core Stack Strip Anchoring the Hero */}
        <div className="relative z-30 bg-[#072D59] text-[#DBF2FC] py-5 border-y border-[#072D59]">
          <div className="max-w-6xl mx-auto px-5 md:px-8 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#FD6E88] shrink-0">
              {t.stackLabel}
            </span>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5 text-xs sm:text-sm font-semibold text-[#DBF2FC]/95">
              <span>GNU Radio & EW</span>
              <span className="text-[#FD6E88]">•</span>
              <span>PX4 & ArduPilot</span>
              <span className="text-[#FD6E88]">•</span>
              <span>ROS2 & Gazebo</span>
              <span className="text-[#FD6E88]">•</span>
              <span>YOLOv8 & TensorRT</span>
              <span className="text-[#FD6E88]">•</span>
              <span>PyQt5 & OpenGL</span>
              <span className="text-[#FD6E88]">•</span>
              <span>KiCad 9 PCB</span>
              <span className="text-[#FD6E88]">•</span>
              <span>Flutter & Next.js</span>
            </div>
          </div>
        </div>
      </section>

      {/* ======================== PROJECTS (SEAL BLUE ATMOSPHERE + CRISP FROSTED NAVY/CRIMSON CARDS) ======================== */}
      <section
        id="projects"
        className="scroll-mt-20 py-20 md:py-24 relative"
        style={{
          background:
            "radial-gradient(circle at 12% 18%, rgba(253, 110, 136, 0.10) 0%, transparent 35%), radial-gradient(circle at 88% 65%, rgba(7, 45, 89, 0.08) 0%, transparent 40%), linear-gradient(180deg, #E4F5FD 0%, #DBF2FC 50%, #E9F7FE 100%)",
        }}
      >
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="text-xs font-extrabold tracking-[0.18em] uppercase text-[#FD6E88]">
                {t.projectsEyebrow}
              </div>
              <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-[#072D59] tracking-tight">
                {t.projectsTitle}
              </h2>
              <p className="mt-2 text-sm md:text-base text-[#072D59]/70 max-w-xl">
                {t.projectsDesc}
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "all", label: t.catAll },
                  { id: "hw", label: t.catHw },
                  { id: "uav", label: t.catUav },
                  { id: "gcs", label: t.catGcs },
                  { id: "software", label: t.catSw },
                ] as { id: Category; label: string }[]
              ).map((cat) => {
                const active = activeCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCat(cat.id)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition cursor-pointer ${
                      active
                        ? "bg-[#072D59] text-[#DBF2FC] shadow-md shadow-[#072D59]/20"
                        : "bg-white/70 text-[#072D59]/80 border border-[#072D59]/12 hover:bg-white"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Chronological Side-by-Side Visual Project Cards */}
          <div className="space-y-6">
            {filteredProjects.map((proj, idx) => {
              const title = isTr ? proj.titleTr : proj.titleEn;
              const desc = isTr ? proj.descTr : proj.descEn;
              const badge = isTr ? proj.badgeTr : proj.badgeEn;
              const period = isTr ? proj.periodTr : proj.periodEn;

              return (
                <motion.article
                  key={proj.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.4, delay: Math.min(idx * 0.03, 0.18) }}
                  className="group grid md:grid-cols-12 gap-6 items-center rounded-3xl bg-white/72 backdrop-blur-xl border border-white/90 p-4 sm:p-6 shadow-[0_14px_40px_rgba(7,45,89,0.07)] hover:shadow-[0_20px_50px_rgba(7,45,89,0.13)] hover:border-[#FD6E88]/40 transition"
                >
                  {/* Project Image */}
                  <div className="md:col-span-5 relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#072D59] border border-[#072D59]/10 shadow-inner">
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
                      className="absolute bottom-3 right-3 p-2 rounded-xl bg-[#072D59]/85 backdrop-blur-md text-[#DBF2FC] opacity-0 group-hover:opacity-100 transition cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Project Info & Direct Links */}
                  <div className="md:col-span-7 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-extrabold tracking-wider uppercase text-[#FD6E88]">
                          {badge}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold ${
                            proj.ongoing
                              ? "bg-[#FD6E88]/15 text-[#D9385A] border border-[#FD6E88]/35"
                              : "bg-[#072D59]/8 text-[#072D59]/75 border border-[#072D59]/12"
                          }`}
                        >
                          {proj.ongoing && (
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FD6E88] animate-pulse" />
                          )}
                          {period}
                        </span>
                      </div>

                      <h3 className="mt-2 text-xl sm:text-2xl font-extrabold text-[#072D59] tracking-tight">
                        {title}
                      </h3>

                      <p className="mt-2.5 text-sm sm:text-[15px] text-[#072D59]/78 leading-relaxed">
                        {desc}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {proj.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#DBF2FC]/85 text-[#072D59] border border-[#072D59]/10"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2.5">
                      {proj.links.map((lk, lIdx) => (
                        <a
                          key={lk.href}
                          href={lk.href}
                          target="_blank"
                          rel="noreferrer"
                          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition ${
                            lIdx === 0
                              ? "bg-[#072D59] text-white hover:bg-[#0B3E78] shadow-sm"
                              : "bg-[#FD6E88] text-white hover:brightness-105 shadow-sm shadow-[#FD6E88]/25"
                          }`}
                        >
                          <LinkIcon kind={lk.kind} />
                          {isTr ? lk.labelTr : lk.labelEn}
                        </a>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======================== EXPERIENCE, EDUCATION & LICENSES (NAVY BLUE CONTRAST SECTION) ======================== */}
      <section
        id="experience"
        className="scroll-mt-20 py-20 md:py-24 bg-[#072D59] text-[#DBF2FC] relative overflow-hidden"
      >
        <div
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full pointer-events-none opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, #FD6E88 0%, transparent 70%)" }}
        />

        <div className="max-w-6xl mx-auto px-5 md:px-8 relative z-10">
          <div className="mb-12">
            <div className="text-xs font-extrabold tracking-[0.18em] uppercase text-[#FD6E88]">
              {t.expEyebrow}
            </div>
            <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              {t.expTitle}
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 rounded-3xl bg-white/7 backdrop-blur-md border border-[#DBF2FC]/15 p-6 sm:p-8">
              <h3 className="text-lg font-bold text-white mb-6">{t.leadershipHeading}</h3>
              <div className="space-y-6 border-l-2 border-[#FD6E88]/60 pl-5">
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
                      : "Technical team coordination and organizing the SARGE EXPO defense industry summit.",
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
                      <h4 className="font-bold text-white text-base">{item.role}</h4>
                      <span className="text-xs font-semibold text-[#DBF2FC]/70">{item.date}</span>
                    </div>
                    <div className="text-xs font-semibold text-[#FD6E88] mt-0.5">{item.org}</div>
                    <p className="text-xs sm:text-sm text-[#DBF2FC]/80 mt-1">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl bg-[#DBF2FC] text-[#072D59] p-6 sm:p-7 shadow-lg">
                <h3 className="text-lg font-extrabold mb-3">{t.eduHeading}</h3>
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="font-bold text-base">Karadeniz Teknik Üniversitesi</h4>
                  <span className="text-xs font-bold text-[#072D59]/70">2024 – 2029</span>
                </div>
                <p className="text-sm font-medium text-[#072D59]/85 mt-1">
                  {isTr
                    ? "Elektrik-Elektronik Mühendisliği (%100 İngilizce), Lisans"
                    : "B.Sc. in Electrical & Electronics Engineering (100% English)"}
                </p>
              </div>

              <div className="rounded-3xl bg-white/7 backdrop-blur-md border border-[#DBF2FC]/15 p-6 sm:p-7">
                <h3 className="text-lg font-bold text-white mb-4">{t.certsHeading}</h3>
                <ul className="space-y-3 text-sm text-[#DBF2FC]/90">
                  <li className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#FD6E88] mt-1.5 shrink-0" />
                    <span>
                      {isTr
                        ? "TEKNOFEST Uluslararası İHA Yarışması — Türkiye 6.'lığı"
                        : "TEKNOFEST International UAV Competition — 6th Place in Türkiye"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#FD6E88] mt-1.5 shrink-0" />
                    <span>
                      {isTr
                        ? "SHGM İHA-1 Ticari Pilot Lisansı"
                        : "SHGM UAV-1 Commercial Pilot License"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#FD6E88] mt-1.5 shrink-0" />
                    <span>
                      {isTr
                        ? "Türk Hava Kurumu Radyo Kontrollü Model Uçak (B) Sertifikası"
                        : "THK Radio Controlled Model Aircraft (B) Certificate"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#FD6E88] mt-1.5 shrink-0" />
                    <span>
                      {isTr
                        ? "TÜBİTAK Millî Teknoloji Kulüpler Birliği Akademisi"
                        : "TÜBİTAK National Technology Clubs Academy"}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================== CAPABILITIES / SKILLS (SEAL BLUE HARMONY) ======================== */}
      <section
        id="skills"
        className="scroll-mt-20 py-20 bg-[#DBF2FC]"
      >
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="mb-10">
            <div className="text-xs font-extrabold tracking-[0.18em] uppercase text-[#FD6E88]">
              {t.skillsEyebrow}
            </div>
            <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-[#072D59] tracking-tight">
              {t.skillsTitle}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: isTr ? "Elektronik Harp & Donanım" : "EW & Hardware",
                items: [
                  "GNU Radio & RF Yön Bulma",
                  "KiCad 9 (Şematik & PCB)",
                  "Aviyonik Sistem Entegrasyonu",
                  "Mikrodenetleyiciler & C/C++",
                  "Linux (Ubuntu)",
                ],
              },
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
                className="rounded-3xl bg-white/75 backdrop-blur-lg border border-white p-6 shadow-[0_10px_30px_rgba(7,45,89,0.06)]"
              >
                <h3 className="text-base font-extrabold text-[#072D59] pb-3 border-b border-[#072D59]/10">
                  {group.title}
                </h3>
                <ul className="mt-3.5 space-y-2.5 text-sm font-medium text-[#072D59]/80">
                  {group.items.map((skill) => (
                    <li key={skill} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FD6E88] shrink-0" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================== CONTACT (SEAL BLUE + NAVY CARD) ======================== */}
      <section
        id="contact"
        className="scroll-mt-20 py-20 bg-[#E6F5FD] border-t border-[#072D59]/8"
      >
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <div className="text-xs font-extrabold tracking-[0.18em] uppercase text-[#FD6E88]">
                {t.contactEyebrow}
              </div>
              <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-[#072D59] tracking-tight">
                {t.contactTitle}
              </h2>
              <p className="mt-3 text-sm md:text-base text-[#072D59]/75 leading-relaxed">
                {t.contactDesc}
              </p>

              <div className="mt-7 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-2 p-3.5 rounded-2xl bg-white/80 border border-[#072D59]/10 shadow-sm">
                  <a
                    href="mailto:muhammetmeteaksoy@gmail.com"
                    className="flex items-center gap-2.5 font-semibold text-[#072D59] hover:text-[#FD6E88] truncate transition"
                  >
                    <Mail className="w-4 h-4 text-[#FD6E88] shrink-0" />
                    <span className="truncate">muhammetmeteaksoy@gmail.com</span>
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-[#072D59] text-white hover:bg-[#0B3E78] transition shrink-0 cursor-pointer"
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
                  className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-white/80 border border-[#072D59]/10 font-semibold text-[#072D59] hover:border-[#FD6E88] transition shadow-sm"
                >
                  <Phone className="w-4 h-4 text-[#FD6E88]" />
                  <span>+90 551 688 42 40</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/mete-aksoy-ktu-sarge"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-white/80 border border-[#072D59]/10 font-semibold text-[#072D59] hover:border-[#FD6E88] transition shadow-sm"
                >
                  <span className="flex items-center gap-2.5">
                    <Linkedin className="w-4 h-4 text-[#FD6E88]" />
                    linkedin.com/in/mete-aksoy-ktu-sarge
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#072D59]/50" />
                </a>

                <a
                  href="https://github.com/Mete-Aksoy"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-white/80 border border-[#072D59]/10 font-semibold text-[#072D59] hover:border-[#FD6E88] transition shadow-sm"
                >
                  <span className="flex items-center gap-2.5">
                    <Github className="w-4 h-4 text-[#FD6E88]" />
                    github.com/Mete-Aksoy
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#072D59]/50" />
                </a>

                <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-white/55 border border-[#072D59]/8 font-medium text-[#072D59]/75">
                  <MapPin className="w-4 h-4 text-[#FD6E88]" />
                  <span>Trabzon, Türkiye</span>
                </div>
              </div>
            </div>

            {/* Navy Blue Contact Card */}
            <div className="lg:col-span-7 rounded-3xl bg-[#072D59] text-[#DBF2FC] p-6 sm:p-8 shadow-xl shadow-[#072D59]/15">
              <form onSubmit={handleFormSubmit} className="space-y-4" noValidate>
                <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" />
                <input type="hidden" name="_subject" value="Muhammet Mete Aksoy — Portfolyo Mesajı" />

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#DBF2FC]/85 mb-1.5">
                      {t.formName}
                    </label>
                    <input
                      name="name"
                      required
                      placeholder={t.formName}
                      className="w-full rounded-xl bg-white/8 border border-[#DBF2FC]/20 px-4 py-3 text-sm text-white placeholder-[#DBF2FC]/45 focus:outline-none focus:border-[#FD6E88]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#DBF2FC]/85 mb-1.5">
                      {t.formEmail}
                    </label>
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="ornek@kurum.com"
                      className="w-full rounded-xl bg-white/8 border border-[#DBF2FC]/20 px-4 py-3 text-sm text-white placeholder-[#DBF2FC]/45 focus:outline-none focus:border-[#FD6E88]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#DBF2FC]/85 mb-1.5">
                    {isTr ? "Mesaj" : "Message"}
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    placeholder={t.formMsg}
                    className="w-full rounded-xl bg-white/8 border border-[#DBF2FC]/20 px-4 py-3 text-sm text-white placeholder-[#DBF2FC]/45 focus:outline-none focus:border-[#FD6E88]"
                  />
                </div>

                {formStatus === "ok" && (
                  <div className="rounded-xl bg-emerald-500/20 border border-emerald-400/35 text-emerald-200 px-4 py-2.5 text-sm">
                    {t.formOk}
                  </div>
                )}
                {formStatus === "err" && (
                  <div className="rounded-xl bg-[#FD6E88]/20 border border-[#FD6E88]/40 text-[#FD6E88] px-4 py-2.5 text-sm">
                    {t.formErr}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={formStatus === "sending"}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#FD6E88] text-white font-bold text-sm shadow-lg shadow-[#FD6E88]/30 hover:brightness-105 disabled:opacity-60 transition cursor-pointer"
                >
                  {formStatus === "sending" ? t.formSending : t.formSend}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ======================== FOOTER ======================== */}
      <footer className="py-8 bg-[#072D59] text-[#DBF2FC]">
        <div className="max-w-6xl mx-auto px-5 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#DBF2FC]/75">
          <div>
            © {new Date().getFullYear()}{" "}
            <strong className="text-white font-bold">Muhammet Mete Aksoy</strong>. {t.rights}
          </div>
          <div className="flex items-center gap-5 font-semibold">
            <a href="https://github.com/Mete-Aksoy" target="_blank" rel="noreferrer" className="hover:text-[#FD6E88] transition">
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/mete-aksoy-ktu-sarge"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#FD6E88] transition"
            >
              LinkedIn
            </a>
            <a href="mailto:muhammetmeteaksoy@gmail.com" className="hover:text-[#FD6E88] transition">
              E-posta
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
            className="fixed inset-0 z-[60] bg-[#072D59]/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-2xl overflow-hidden bg-white border border-[#DBF2FC] shadow-2xl"
            >
              <div className="flex items-center justify-between px-4 py-3 bg-[#072D59] text-white">
                <span className="text-sm font-bold">{lightbox.title}</span>
                <button
                  onClick={() => setLightbox(null)}
                  className="p-1.5 rounded-lg text-[#DBF2FC] hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="w-full max-h-[78vh] object-contain bg-[#041B38]"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
