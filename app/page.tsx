"use client";
import { useState, useRef } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Check,
  Copy,
  X,
  Menu,
  Maximize2,
  Youtube,
  Smartphone,
  Globe,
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
    navExp: "Deneyim",
    navContact: "İletişim",
    heroPrimaryCta: "Projeleri İncele",
    heroSecondaryCta: "İletişime Geç",
    catAll: "Tümü",
    catUav: "İHA & Otonomi",
    catGcs: "Yer Kontrol (GCS)",
    catHw: "Donanım",
    catSw: "Mobil & Yazılım",
    leadershipHeading: "Liderlik & Mühendislik Takımları",
    eduHeading: "Eğitim",
    certsHeading: "Resmi Lisanslar & Başarılar",
    contactTitle: "İletişime Geçin",
    contactDesc:
      "Staj, Ar-Ge projeleri veya teknik iş birlikleri için doğrudan ulaşabilirsiniz.",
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
    navExp: "Experience",
    navContact: "Contact",
    heroPrimaryCta: "Explore Projects",
    heroSecondaryCta: "Get in Touch",
    catAll: "All",
    catUav: "UAV & Autonomy",
    catGcs: "Ground Control (GCS)",
    catHw: "EW & Hardware",
    catSw: "Mobile & Software",
    leadershipHeading: "Leadership & Engineering Teams",
    eduHeading: "Education",
    certsHeading: "Official Licenses & Achievements",
    contactTitle: "Get in Touch",
    contactDesc:
      "Reach out directly for engineering internships, R&D collaborations, or software projects.",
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
  if (kind === "github") return <Github size={16} />;
  if (kind === "linkedin") return <Linkedin size={16} />;
  if (kind === "youtube") return <Youtube size={16} />;
  if (kind === "play") return <Smartphone size={16} />;
  return <Globe size={16} />;
}

export default function PortfolioPage() {
  const [lang, setLang] = useState<Lang>("tr");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeCat, setActiveCat] = useState<Category>("all");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formStatus, setFormStatus] = useState<
    "idle" | "sending" | "ok" | "err"
  >("idle");

  const t = COPY[lang];
  const isTr = lang === "tr";

  const filteredProjects =
    activeCat === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCat);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      window.prompt(t.copyEmail, email);
      return;
    }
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
  const roles = [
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
  ];
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const categories: [Category, string][] = [
    ["all", t.catAll],
    ["uav", t.catUav],
    ["gcs", t.catGcs],
    ["hw", t.catHw],
    ["software", t.catSw],
  ];
  const github = "https://github.com/Mete-Aksoy";
  const linkedin = "https://www.linkedin.com/in/mete-aksoy-ktu-sarge";
  const email = "muhammetmeteaksoy@gmail.com";
  const title = (p: ProjectItem) => (isTr ? p.titleTr : p.titleEn);
  return (
    <div id="top">
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") setMobileOpen(false);
        }}
      >
        <div className="wrap bar">
          <a className="brand" href="#top" onClick={() => setMobileOpen(false)}>
            <svg viewBox="0 0 44 36" width="39" aria-hidden="true">
              <path
                fill="currentColor"
                d="M0 32 16 4h7l-2 15L35 4h7l-6 28h-8l4-15-14 15h-6l2-13-7 13z"
              />
            </svg>
            Mete Aksoy
          </a>
          <nav
            id="links"
            className={mobileOpen ? "open" : ""}
            onClick={() => setMobileOpen(false)}
          >
            <a href="#top">{isTr ? "Ana Sayfa" : "Home"}</a>
            <a href="#projects">{t.navProjects}</a>
            <a href="#experience">{t.navExp}</a>
            <a className="mobile" href="#contact">
              {t.navContact}
            </a>
          </nav>
          <div className="actions">
            <button
              className="language"
              aria-label={isTr ? "EN — Switch to English" : "TR — Türkçeye geç"}
              onClick={() => {
                const next = isTr ? "en" : "tr";
                setLang(next);
                document.documentElement.lang = next;
              }}
            >
              <Globe size={16} />
              {isTr ? "EN" : "TR"}
            </button>
            <a className="btn outline" href="#contact">
              {t.navContact}
              <ArrowUpRight size={17} />
            </a>
            <button
              className="mobile"
              aria-label={isTr ? "Menü" : "Menu"}
              aria-expanded={mobileOpen}
              aria-controls="links"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main onClick={() => setMobileOpen(false)}>
        <section className="hero">
          <div className="wrap intro">
            <div className="bio">
              <Image
                className="portrait"
                src="/mete.webp"
                width={88}
                height={88}
                alt="Muhammet Mete Aksoy"
                unoptimized
                loading="eager"
              />
              <h1>
                Muhammet
                <br />
                Mete Aksoy<span>.</span>
              </h1>
              <p>
                {isTr
                  ? "Merhabalar, ben Mete. Karadeniz Teknik Üniversitesinde Elektrik-Elektronik Mühendisliği öğrencisiyim. Otonom İHA sistemleri, elektronik harp ve yer kontrol yazılımları üzerine çalışıyorum."
                  : "Hi, I am Mete. I study Electrical and Electronics Engineering at Karadeniz Technical University. I work on autonomous UAVs, electronic warfare and ground control software."}
              </p>
              <div className="cta">
                <a className="btn" href="#projects">
                  {t.heroPrimaryCta}
                  <ArrowDown size={18} />
                </a>
                <a className="btn secondary" href="#contact">
                  <Mail size={18} />
                  {t.heroSecondaryCta}
                </a>
              </div>
              <div className="social">
                <a href={github} aria-label="GitHub">
                  <Github />
                </a>
                <a href={linkedin} aria-label="LinkedIn">
                  <Linkedin />
                </a>
                <a href={"mailto:" + email} aria-label="Email">
                  <Mail />
                </a>
                <span />
                <MapPin size={16} />
                Trabzon, Türkiye
              </div>
            </div>
            <Image
              className="flight"
              src="/flight.svg"
              width={640}
              height={600}
              alt=""
              unoptimized
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </section>
        <section id="projects">
          <div className="wrap">
            <div className="heading">
              <h2>
                {t.navProjects}
                <span>.</span>
              </h2>
              <div className="filters">
                {categories.map(([id, label]) => (
                  <button
                    key={id}
                    aria-pressed={activeCat === id}
                    onClick={() => setActiveCat(id)}
                  >
                    {label}
                    {id === "all" && " (" + PROJECTS.length + ")"}
                  </button>
                ))}
              </div>
            </div>
            <div className="projects">
              {filteredProjects.map((p) => (
                <article key={p.id}>
                  <button
                    className="photo"
                    aria-label={[
                      isTr ? p.periodTr : p.periodEn,
                      title(p),
                      isTr ? "Görseli büyüt" : "Enlarge image",
                    ].join(" — ")}
                    onClick={() => {
                      setSelected(p);
                      dialog.current?.showModal();
                    }}
                  >
                    <Image
                      src={p.image}
                      fill
                      alt=""
                      sizes="(max-width:650px) 92vw,(max-width:960px) 44vw,390px"
                    />
                    <span className={p.ongoing ? "status active" : "status"}>
                      {isTr ? p.periodTr : p.periodEn}
                    </span>
                    <Maximize2 size={18} />
                  </button>
                  <div className="info">
                    <small>{isTr ? p.badgeTr : p.badgeEn}</small>
                    <h3>{title(p)}</h3>
                    <p>{isTr ? p.descTr : p.descEn}</p>
                    <div className="tags">
                      {p.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <div className="refs">
                      {p.links.map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <LinkIcon kind={l.kind} />
                          {isTr ? l.labelTr : l.labelEn}
                          <ArrowUpRight size={14} />
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="experience">
          <div className="wrap">
            <h2>
              {isTr ? "Deneyim ve Eğitim" : "Experience & Education"}
              <span>.</span>
            </h2>
            <div className="split">
              <div>
                {roles.map((r) => (
                  <div className="role" key={r.role}>
                    <small>{r.date}</small>
                    <h3>{r.role}</h3>
                    <strong>{r.org}</strong>
                    <p>{r.note}</p>
                  </div>
                ))}
              </div>
              <aside>
                <h3>{t.eduHeading}</h3>
                <strong>Karadeniz Teknik Üniversitesi</strong>
                <p>2024 – 2029</p>
                <p>
                  {isTr
                    ? "Elektrik-Elektronik Mühendisliği (%100 İngilizce), Lisans"
                    : "B.Sc. in Electrical & Electronics Engineering (100% English)"}
                </p>
                <div>
                  <h3>{t.certsHeading}</h3>
                  <ul>
                    <li>
                      <span>
                        {isTr
                          ? "TEKNOFEST Uluslararası İHA Yarışması — Türkiye 6.'lığı"
                          : "TEKNOFEST International UAV Competition — 6th Place in Türkiye"}
                      </span>
                    </li>
                    <li>
                      <span>
                        {isTr
                          ? "SHGM İHA-1 Ticari Pilot Lisansı"
                          : "SHGM UAV-1 Commercial Pilot License"}
                      </span>
                    </li>
                    <li>
                      <span>
                        {isTr
                          ? "Türk Hava Kurumu Radyo Kontrollü Model Uçak (B) Sertifikası"
                          : "THK Radio Controlled Model Aircraft (B) Certificate"}
                      </span>
                    </li>
                    <li>
                      <span>
                        {isTr
                          ? "TÜBİTAK Millî Teknoloji Kulüpler Birliği Akademisi"
                          : "TÜBİTAK National Technology Clubs Academy"}
                      </span>
                    </li>
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </section>
        <section id="contact">
          <div className="wrap split">
            <div>
              <h2>
                {t.contactTitle}
                <span>.</span>
              </h2>
              <p>{t.contactDesc}</p>
              <div className="details">
                <div>
                  <a href={"mailto:" + email}>
                    <Mail />
                    {email}
                  </a>
                  <button aria-label={t.copyEmail} onClick={handleCopyEmail}>
                    {copiedEmail ? <Check /> : <Copy />}
                  </button>
                </div>
                <a href="tel:+905516884240">
                  <Phone />
                  +90 551 688 42 40
                </a>
                <a href={linkedin}>
                  <Linkedin />
                  LinkedIn
                </a>
                <a href={github}>
                  <Github />
                  GitHub
                </a>
              </div>
            </div>
            <form onSubmit={handleFormSubmit}>
              <label>
                {t.formName}
                <input name="name" autoComplete="name" required />
              </label>
              <label>
                {t.formEmail}
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                />
              </label>
              <label>
                {isTr ? "Mesaj" : "Message"}
                <textarea name="message" rows={4} required />
              </label>
              <div role="status">
                {formStatus === "ok"
                  ? t.formOk
                  : formStatus === "err"
                    ? t.formErr
                    : null}
              </div>
              <button className="btn" disabled={formStatus === "sending"}>
                {formStatus === "sending" ? t.formSending : t.formSend}
                <ArrowUpRight size={18} />
              </button>
            </form>
          </div>
        </section>
      </main>
      <footer className="wrap">
        © {new Date().getFullYear()} Muhammet Mete Aksoy. {t.rights}
        <a href="#top" aria-label={isTr ? "Başa dön" : "Back to top"}>
          <ArrowUp />
        </a>
      </footer>
      <dialog
        ref={dialog}
        aria-label={selected ? title(selected) : ""}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        onClose={() => setSelected(null)}
      >
        <button
          aria-label={isTr ? "Kapat" : "Close"}
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        {selected && (
          <Image
            src={selected.image}
            width={1440}
            height={960}
            alt={title(selected)}
            unoptimized
          />
        )}
      </dialog>
    </div>
  );
}
