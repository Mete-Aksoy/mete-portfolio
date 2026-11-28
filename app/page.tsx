"use client";
import React, { useCallback, useEffect, useState, createContext, useContext } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Github,
  Mail,
  Linkedin,
  ExternalLink,
  Cpu,
  Bot,
  Rocket,
  Shield,
  CheckCircle,
  Phone,
  Globe,
  Radio,
  Plane,
  Smartphone,
  Gamepad2,
  Award,
  type LucideIcon,
} from "lucide-react";
import type { Engine } from "tsparticles-engine";
import { loadSlim } from "tsparticles-slim";

// Particles sadece client-side render
const Particles = dynamic(() => import("react-tsparticles"), { ssr: false });

export type Lang = "tr" | "en";

interface Translations {
  navProjects: string;
  navAbout: string;
  navContact: string;
  ctaContact: string;
  ctaQuote: string;
  heroTitle2: string;
  heroRole: string;
  heroDesc: string;
  seeWork: string;
  askQuote: string;
  featuredTitle: string;
  featuredSubtitle: string;
  servicesTitle: string;
  servicesSubtitle: string;
  s1Title: string;
  s1: string[];
  s2Title: string;
  s2: string[];
  s3Title: string;
  s3: string[];
  aboutTitle: string;
  aboutSubtitle: string;
  aboutBio: string;
  certsTitle: string;
  certs: string[];
  status: string;
  openToWork: string;
  contactTitle: string;
  contactSubtitle: string;
  shortForm: string;
  direct: string;
  quickStart: string;
  quickStartText: string;
  send: string;
  sending: string;
  submitOk: string;
  submitFail: string;
  footerAllRights: (y: number) => string;
}

const dict: Record<Lang, Translations> = {
  tr: {
    navProjects: "Projeler",
    navAbout: "Hakkımda",
    navContact: "İletişim",
    ctaContact: "İletişime Geç",
    ctaQuote: "İletişim",
    heroTitle2: "Muhammet Mete Aksoy",
    heroRole: "Elektrik-Elektronik Mühendisliği (%100 İngilizce) | KTÜ SARGE Yönetim Kurulu Üyesi & Elektronik Harp Takım Kaptanı",
    heroDesc:
      "Karadeniz Teknik Üniversitesi Elektrik-Elektronik Mühendisliği (%100 İngilizce) 2. sınıf öğrencisiyim. Sabit kanat (Savaşan İHA) ve döner kanat insansız hava araçları, otonom hedef takip/kilitlenme algoritmaları, PX4-ROS2-Gazebo simülasyon ortamları, çift İHA/roket yer kontrol istasyonları (GCS) ve elektronik harp sistemleri geliştiriyorum.",
    seeWork: "Projelerimi İncele",
    askQuote: "İletişime Geç",
    featuredTitle: "Projeler & Mühendislik Çalışmaları",
    featuredSubtitle: "Savunma teknolojileri, İHA/roket sistemleri, donanım/PCB tasarımı, mobil uygulama ve veri otomasyonu",
    servicesTitle: "Uzmanlık Alanları",
    servicesSubtitle: "Uçtan uca mühendislik ve yazılım geliştirme yetkinlikleri",
    s1Title: "İHA, Otonomi & Simülasyon",
    s1: [
      "Sabit & döner kanat aviyonik entegrasyonu",
      "IBVS, MPC & yörünge/kuyruk takip algoritmaları",
      "PX4, ArduPilot, ROS2 & Gazebo simülasyonu",
      "YOLOv8 & TensorRT (Jetson Nano) görüntü işleme",
    ],
    s2Title: "Yer Kontrol & Elektronik Harp",
    s2: [
      "PyQt5, PyMAVLink & DroneKit Dual-UAV GCS",
      "OpenGL 3B roket yönelim & Folium GPS harita",
      "GNU Radio, yön bulma & RF haberleşme",
      "KiCad 9.0.2 şematik, PCB layout & DRC/ERC",
    ],
    s3Title: "Mobil, Web & Veri Otomasyonu",
    s3: [
      "Dart/Flutter mobil uygulama (Google Play)",
      "Next.js, TypeScript & Tailwind CSS web",
      "Python, SQLite3 & BeautifulSoup4 veri akışı",
      "Unity 3D, C# State Machine & Blender",
    ],
    aboutTitle: "Hakkımda",
    aboutSubtitle: "Eğitim, liderlik ve sertifikalar",
    aboutBio:
      "KTÜ Elektrik-Elektronik Mühendisliği (%100 İngilizce) 2. sınıf öğrencisiyim. KTÜ Savunma ve Ar-Ge Topluluğu'nda (SARGE) Yönetim Kurulu Üyesi, Elektronik Harp Takım Kaptanı ve Alaca Savaşan İHA Takım Kaptanı olarak görev almaktayım. TEKNOFEST Uluslararası İHA Yarışması'nda Alkabörü İHA Takımı ile ~690 takım arasından Türkiye 6.'lığı elde ettik.",
    certsTitle: "Lisanslar & Sertifikalar",
    certs: [
      "SHGM İHA-1 Ticari Pilot Lisansı",
      "THK Radyo Kontrollü Model Uçak Başlangıç (B)",
      "TÜBİTAK Millî Teknoloji Kulüpler Birliği Akademisi",
    ],
    status: "Durum",
    openToWork: "Staj & Projelere Açık",
    contactTitle: "İletişim",
    contactSubtitle: "Staj, iş birliği veya projeler için doğrudan ulaşabilirsiniz",
    shortForm: "Kısa Form",
    direct: "Doğrudan Bağlantılar",
    quickStart: "Hızlı İletişim:",
    quickStartText: "GitHub, LinkedIn ve e-posta üzerinden tüm proje detaylarına ulaşabilirsiniz.",
    send: "Gönder",
    sending: "Gönderiliyor...",
    submitOk: "Teşekkürler! Mesajın alındı, en kısa sürede dönüş yapacağım.",
    submitFail: "Gönderim başarısız oldu. Lütfen e-postanı kontrol edip tekrar dene.",
    footerAllRights: (y: number) => `© ${y} Muhammet Mete Aksoy. Tüm hakları saklıdır.`,
  },
  en: {
    navProjects: "Projects",
    navAbout: "About",
    navContact: "Contact",
    ctaContact: "Contact",
    ctaQuote: "Contact",
    heroTitle2: "Muhammet Mete Aksoy",
    heroRole: "Electrical & Electronics Engineering (100% English) | KTÜ SARGE Board Member & Electronic Warfare Team Leader",
    heroDesc:
      "I am a 2nd-year Electrical & Electronics Engineering student at Karadeniz Technical University. I develop fixed-wing (Fighter UAV) and rotary-wing UAV systems, autonomous pursuit/lock-on algorithms, PX4-ROS2-Gazebo simulation environments, Dual-UAV/Rocket Ground Control Stations (GCS), and electronic warfare hardware.",
    seeWork: "Explore Projects",
    askQuote: "Get in Touch",
    featuredTitle: "Projects & Engineering Work",
    featuredSubtitle: "Defense tech, UAV/rocket systems, PCB design, mobile apps, and data automation",
    servicesTitle: "Core Competencies",
    servicesSubtitle: "End-to-end engineering and software development",
    s1Title: "UAV, Autonomy & Simulation",
    s1: [
      "Fixed-wing & rotary-wing avionics integration",
      "IBVS, MPC & orbit/tail pursuit algorithms",
      "PX4, ArduPilot, ROS2 & Gazebo simulation",
      "YOLOv8 & TensorRT (Jetson Nano) vision",
    ],
    s2Title: "GCS & Electronic Warfare",
    s2: [
      "PyQt5, PyMAVLink & DroneKit Dual-UAV GCS",
      "OpenGL 3D rocket attitude & Folium GPS map",
      "GNU Radio, direction finding & RF comms",
      "KiCad 9.0.2 schematic, PCB layout & DRC/ERC",
    ],
    s3Title: "Mobile, Web & Automation",
    s3: [
      "Dart/Flutter mobile apps (Google Play)",
      "Next.js, TypeScript & Tailwind CSS web",
      "Python, SQLite3 & BeautifulSoup4 pipelines",
      "Unity 3D, C# State Machine & Blender",
    ],
    aboutTitle: "About",
    aboutSubtitle: "Education, leadership & certifications",
    aboutBio:
      "I am a 2nd-year Electrical & Electronics Engineering student (100% English) at KTU. I serve as a Board Member, Electronic Warfare Team Leader, and Alaca Fighter UAV Team Leader at KTU Defense & R&D Society (SARGE). With Alkabörü UAV Team, we ranked 6th among ~690 teams in TEKNOFEST International UAV Competition.",
    certsTitle: "Licenses & Certifications",
    certs: [
      "SHGM UAV-1 Commercial Pilot License",
      "THK Radio Controlled Model Aircraft (B)",
      "TÜBİTAK National Technology Clubs Academy",
    ],
    status: "Status",
    openToWork: "Open to Internships & Projects",
    contactTitle: "Contact",
    contactSubtitle: "Reach out directly for internships or collaborations",
    shortForm: "Short Form",
    direct: "Direct Links",
    quickStart: "Quick Contact:",
    quickStartText: "Explore all repositories and project archives via GitHub and LinkedIn.",
    send: "Send",
    sending: "Sending...",
    submitOk: "Thanks! I received your message and will reply soon.",
    submitFail: "Submission failed. Please check your email and try again.",
    footerAllRights: (y: number) => `© ${y} Muhammet Mete Aksoy. All rights reserved.`,
  },
};

const LangCtx = createContext<{ lang: Lang; setLang: React.Dispatch<React.SetStateAction<Lang>> }>({
  lang: "tr",
  setLang: () => {},
});

const useT = (): Translations => {
  const { lang } = useContext(LangCtx);
  return dict[lang];
};

const glass = "backdrop-blur-xl bg-white/10 border border-white/15 shadow-[0_8px_30px_rgb(2,6,23,0.45)]";
const pill = "px-3 py-1 rounded-full text-xs font-medium border border-white/20 bg-white/10 text-white/90";

const sectionTitle = (title: string, subtitle?: string | null) => (
  <div className="max-w-5xl mx-auto text-center mb-10">
    <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white/95 drop-shadow-sm">{title}</h2>
    {subtitle ? <p className="text-white/70 mt-3 max-w-2xl mx-auto">{subtitle}</p> : null}
  </div>
);

const Logo = ({ compact }: { compact?: boolean }) => (
  <div className="flex items-center gap-2">
    <svg width={compact ? 20 : 24} height={compact ? 20 : 24} viewBox="0 0 24 24" className="text-teal-300">
      <path fill="currentColor" d="M4 18V6l4.5 6L13 4v16l-4.5-6L4 18z" />
    </svg>
    <span className={`font-semibold text-white tracking-tight ${compact ? "text-sm" : "text-base"}`}>
      mete<span className="text-teal-300">.dev</span>
    </span>
  </div>
);

const LangToggle = () => {
  const { lang, setLang } = useContext(LangCtx);
  return (
    <button onClick={() => setLang(lang === "tr" ? "en" : "tr")} className={`inline-flex items-center gap-2 ${pill}`}>
      <Globe className="w-4 h-4" />
      {lang.toUpperCase()}
    </button>
  );
};

const Nav = () => {
  const [compact, setCompact] = useState(false);
  const t = useT();
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 28);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] md:w-[80%] transition-all">
      <div className={`flex items-center justify-between ${glass} rounded-2xl px-4 md:px-6 ${compact ? "py-2" : "py-3"}`}>
        <a href="#home" className="inline-flex items-center">
          <Logo compact={compact} />
        </a>
        <div className="hidden md:flex items-center gap-6">
          <a href="#work" className="text-white/80 hover:text-white transition">
            {t.navProjects}
          </a>
          <a href="#about" className="text-white/80 hover:text-white transition">
            {t.navAbout}
          </a>
          <a href="#contact" className="text-white/80 hover:text-white transition">
            {t.navContact}
          </a>
        </div>
        <div className="flex items-center gap-2">
          <a href="mailto:muhammetmeteaksoy@gmail.com" className={`${pill} hidden md:inline-flex items-center gap-2`}>
            <Mail className="w-4 h-4" /> {t.ctaContact}
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-400 to-cyan-400 text-slate-900 font-semibold px-3 py-2 hover:opacity-90 transition"
          >
            {t.ctaQuote} <ArrowRight className="w-4 h-4" />
          </a>
          <LangToggle />
        </div>
      </div>
    </nav>
  );
};

const BgParticles = () => {
  const particlesInit = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      className="absolute inset-0 -z-10"
      init={particlesInit}
      options={{
        fullScreen: false,
        background: { color: { value: "transparent" } },
        fpsLimit: 60,
        particles: {
          number: { value: 70, density: { enable: true, area: 900 } },
          color: { value: ["#2dd4bf", "#22d3ee", "#a78bfa"] },
          opacity: { value: 0.28 },
          size: { value: { min: 1, max: 3 } },
          move: { enable: true, speed: 0.7 },
          links: { enable: true, color: "#ffffff", opacity: 0.08, distance: 130 },
        },
        detectRetina: true,
      }}
    />
  );
};

const Hero = () => {
  const t = useT();
  return (
    <section id="home" className="relative pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden">
      <BgParticles />
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-[38rem] h-[38rem] rounded-full opacity-30 blur-3xl bg-gradient-to-tr from-teal-400 via-cyan-500 to-blue-600" />
        <div className="absolute -bottom-16 -right-16 w-[32rem] h-[32rem] rounded-full opacity-25 blur-3xl bg-gradient-to-tr from-fuchsia-500 via-violet-600 to-indigo-600" />
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto w-[90%] h-64 bg-gradient-to-r from-white/10 to-transparent rounded-3xl blur-2xl" />
      </div>
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className={`rounded-3xl p-6 md:p-10 ${glass}`}
        >
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="flex-1">
              <h1 className="text-4xl md:text-5xl font-black leading-tight text-teal-300">{t.heroTitle2}</h1>
              <p className="text-sm md:text-base font-medium text-cyan-200/90 mt-2">{t.heroRole}</p>
              <p className="text-white/80 mt-4 max-w-xl leading-relaxed">{t.heroDesc}</p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-400 to-cyan-400 text-slate-900 font-semibold px-5 py-3 hover:opacity-90"
                >
                  {t.seeWork} <ExternalLink className="w-5 h-5" />
                </a>
                <a
                  href="#contact"
                  className={`inline-flex items-center gap-2 rounded-xl ${glass} px-5 py-3 text-white hover:bg-white/20 transition`}
                >
                  {t.askQuote} <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex-1 w-full"
            >
              <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden border border-white/15 bg-gradient-to-tr from-slate-900/40 to-slate-800/40">
                <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-2 p-2">
                  {[Plane, Cpu, Rocket, Radio, Bot, Shield, Smartphone, Gamepad2, Award].map((Icon, i) => (
                    <div key={i} className="flex items-center justify-center rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
                      <Icon className="w-9 h-9 text-white/80" />
                    </div>
                  ))}
                </div>
                <div className="absolute bottom-3 right-3 text-[10px] uppercase tracking-widest text-white/60">KTÜ SARGE • ENGINEERING</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

type ProjectCardProps = {
  title: string;
  desc: string;
  tags: string[];
  links: { href: string; label: string; Icon?: LucideIcon }[];
};

const ProjectCard = ({ title, desc, tags, links }: ProjectCardProps) => (
  <motion.div whileHover={{ y: -4 }} className={`flex flex-col justify-between ${glass} rounded-2xl p-5 hover:bg-white/15 transition`}>
    <div>
      <h3 className="text-lg font-semibold text-white/95">{title}</h3>
      <p className="text-white/70 mt-2 text-sm leading-relaxed">{desc}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {tags.map((t) => (
          <span key={t} className={pill}>
            {t}
          </span>
        ))}
      </div>
    </div>
    {links.length > 0 && (
      <div className="mt-4 flex flex-wrap gap-2">
        {links.map(({ href, label, Icon }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex items-center gap-2 ${glass} px-3 py-1.5 rounded-xl text-xs hover:bg-white/20 transition`}
          >
            {Icon ? <Icon className="w-3.5 h-3.5" /> : null}
            {label}
          </a>
        ))}
      </div>
    )}
  </motion.div>
);

const Work = () => {
  const { lang } = useContext(LangCtx);
  const t = useT();
  const isTr = lang === "tr";

  const projects: ProjectCardProps[] = [
    {
      title: isTr ? "Alaca Savaşan İHA (Sabit Kanat — Göktuğ P1 & P2)" : "Alaca Fighter UAV (Fixed-Wing — Göktuğ P1 & P2)",
      desc: isTr
        ? "Takım Kaptanı olarak sabit kanatlı İHA için IBVS, MPC, yörünge/kuyruk takip (goktug_pursuit_*), otonom kamikaze, TensorRT QR tespit, PX4-ROS2-Gazebo simülasyon ve yarışma sunucusu sistemlerini yönettim."
        : "As Team Leader, led fixed-wing UAV avionics, IBVS/MPC/orbit pursuit algorithms, autonomous kamikaze, TensorRT QR detection, PX4-ROS2-Gazebo simulation, and competition server integration.",
      tags: ["Python", "PX4", "ROS2", "Gazebo", "YOLOv8", "TensorRT", "IBVS / MPC"],
      links: [
        { href: "https://drive.google.com/drive/folders/1s7e_2SsF0p82TXY0rj4RI_ChHv_tzSeh?usp=drive_link", label: "Savaşan İHA Drive", Icon: ExternalLink },
        { href: "https://drive.google.com/drive/u/0/folders/1NRYiUUpKRv_Ti12EfHXnZJlxFLEwQdU7", label: "Algoritma & Simülasyon", Icon: ExternalLink },
      ],
    },
    {
      title: isTr ? "Alkabörü İHA (Döner Kanat & Serbest Görev — Türkiye 6.'lığı)" : "Alkabörü UAV (Rotary-Wing — 6th Place in Türkiye)",
      desc: isTr
        ? "TEKNOFEST Uluslararası İHA Yarışması Serbest Görev kategorisinde ~690 takım arasından PSR aşamasında Türkiye 6.'lığı elde ettik. Aviyonik entegrasyon, YOLO görüntü işleme ve yer kontrol haberleşmesinde görev aldım."
        : "Ranked 6th among ~690 teams in TEKNOFEST International UAV Competition (Free Mission PSR). Contributed to avionics integration, YOLO vision, and ground control communications.",
      tags: ["TEKNOFEST", "Aviyonik", "YOLOv8", "Haberleşme", "Mekanik Montaj"],
      links: [{ href: "https://www.linkedin.com/in/mete-aksoy-ktu-sarge", label: "LinkedIn", Icon: Linkedin }],
    },
    {
      title: isTr ? "Çift İHA Destekli Özel Yer Kontrol İstasyonu (Dual-UAV GCS)" : "Custom Dual-UAV Ground Control Station (GCS)",
      desc: isTr
        ? "PyQt5, PyMAVLink ve DroneKit ile geliştirilmiş, aynı anda hem Döner Kanat (Copter) hem Sabit Kanat (Plane) İHA'ları yöneten; TCP canlı video, YOLOv8 tespit, hedef imha ve QWebChannel harita planlama sunan GCS."
        : "Built with PyQt5, PyMAVLink, and DroneKit to control both Copter and Plane UAVs simultaneously, featuring TCP live video, YOLOv8 detection, target lock/destroy, and interactive mission planning.",
      tags: ["Python", "PyQt5", "PyMAVLink", "DroneKit", "YOLOv8", "Jetson Nano"],
      links: [{ href: "https://github.com/Mete-Aksoy/gcs-ground-control-station", label: "GitHub", Icon: Github }],
    },
    {
      title: isTr ? "Roket Telemetri & 3B Yer Kontrol İstasyonu (Rocket GCS)" : "Rocket Telemetry & 3D Ground Control Station",
      desc: isTr
        ? "PyQt5, PyQtGraph, OpenGL 3B roket yönelim modeli, Folium canlı GPS haritası, FlightStageDetector (Pad/Liftoff/Apogee/İniş) ve CRC16 doğrulamalı seri port haberleşmesine sahip 6 sürümlü roket yer istasyonu."
        : "6-version rocket GCS featuring PyQtGraph live plots, OpenGL 3D rocket attitude model, Folium live GPS map, automated flight stage detector, and CRC16 serial telemetry.",
      tags: ["Python", "PyQt5", "OpenGL", "PyQtGraph", "Folium", "CRC16"],
      links: [{ href: "https://github.com/Mete-Aksoy/bir_roket_tak-m-", label: "GitHub", Icon: Github }],
    },
    {
      title: isTr ? "Elektronik Harp Takımı & KTÜ SARGE EXPO 2026" : "Electronic Warfare Team & KTÜ SARGE EXPO 2026",
      desc: isTr
        ? "Elektronik Harp Takım Kaptanı olarak yön bulma/konum belirleme, GNU Radio, RF donanım ve anten seçimi süreçlerini; Yönetim Kurulu Üyesi olarak da savunma sanayi fuarı SARGE EXPO 2026 organizasyonunu yürütmekteyim."
        : "Leading the Electronic Warfare team on direction finding, GNU Radio, RF hardware, and antenna selection, while co-organizing the SARGE EXPO 2026 defense industry fair as a Board Member.",
      tags: ["Elektronik Harp", "GNU Radio", "RF / Anten", "Yönetim Kurulu"],
      links: [{ href: "https://www.linkedin.com/in/mete-aksoy-ktu-sarge", label: "LinkedIn", Icon: Linkedin }],
    },
    {
      title: isTr ? "KiCad 9.0.2 Donanım & PCB Tasarımı" : "KiCad 9.0.2 Hardware & PCB Design",
      desc: isTr
        ? "KiCad 9.0.2 kullanılarak devre şeması (.kicad_sch), çift katmanlı PCB bakır yol yerleşimi (.kicad_pcb), DRC/ERC kural doğrulamaları ve 3 boyutlu PCB modelleme çalışmaları."
        : "Schematic capture, two-layer PCB layout, DRC/ERC verification, and 3D board visualization built in KiCad 9.0.2.",
      tags: ["KiCad 9.0.2", "PCB Layout", "Schematic", "DRC / ERC", "3D View"],
      links: [{ href: "https://github.com/Mete-Aksoy/led-button-test", label: "GitHub", Icon: Github }],
    },
    {
      title: isTr ? "DRSSports — Formula 1 Mobil Uygulaması & Otomasyon" : "DRSSports — Formula 1 Mobile App & Automation",
      desc: isTr
        ? "Formula 1 takipçileri için Dart/Flutter, Firebase ve AdMob ile geliştirilip Google Play Store'da yayınlanan mobil uygulama; ayrıca X (Twitter) ve Instagram için veri odaklı içerik botları."
        : "End-to-end Formula 1 mobile app built with Dart/Flutter, Firebase, and AdMob on Google Play Store, paired with automated X and Instagram content bots.",
      tags: ["Dart / Flutter", "Firebase", "Google Play", "API & Bot"],
      links: [
        { href: "http://drssports.com.tr/", label: "Web Sitesi", Icon: Globe },
        { href: "https://play.google.com/store/apps/details?id=com.drssports.drs_sports_app&pcampaignid=web_share", label: "Play Store", Icon: Smartphone },
      ],
    },
    {
      title: isTr ? "Price-Taker Pro & Trendyol E-Ticaret ML Yarışması" : "Price-Taker Pro & Trendyol E-Commerce ML",
      desc: isTr
        ? "Python, PyQt5, SQLite3 ve BeautifulSoup4 ile gerçek zamanlı e-ticaret fiyat takip/arbitraj yazılımı; ek olarak Kaggle üzerinde sayısal tahmin ve makine öğrenmesi modelleri."
        : "Real-time e-commerce price tracking and arbitrage desktop app (PyQt5, SQLite3, BeautifulSoup4), plus Kaggle machine learning models for Trendyol competition.",
      tags: ["Python", "PyQt5", "SQLite3", "BeautifulSoup4", "Kaggle ML"],
      links: [{ href: "https://github.com/Mete-Aksoy/Price-Taker-pro", label: "GitHub", Icon: Github }],
    },
    {
      title: isTr ? "Unity 3D & C# Oyun Prototipleri (Survival & F1 Racing)" : "Unity 3D & C# Game Prototypes (Survival & F1 Racing)",
      desc: isTr
        ? "Unity ve C# ile State Machine, Animation Layers, mağaza/ekonomi sistemi ve mobil joystick içeren Survival & Trade oyunu; Blender ile özel pistli 3B F1 yarış simülasyonu."
        : "Built a Survival & Trade game with C# State Machine, Animation Layers, economy system, and mobile joystick, plus a 3D F1 racing prototype with custom Blender tracks.",
      tags: ["Unity 3D", "C#", "Blender", "State Machine", "3D Modeling"],
      links: [],
    },
  ];

  return (
    <section id="work" className="py-16 md:py-24">
      {sectionTitle(t.featuredTitle, t.featuredSubtitle)}
      <div className="max-w-6xl mx-auto px-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((proj) => (
          <ProjectCard key={proj.title} {...proj} />
        ))}
      </div>
    </section>
  );
};

const Services = () => {
  const t = useT();
  return (
    <section id="services" className="py-16 md:py-24">
      {sectionTitle(t.servicesTitle, t.servicesSubtitle)}
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-6">
        <div className={`rounded-2xl p-6 ${glass}`}>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-white/10 border border-white/10">
              <Plane className="w-5 h-5 text-teal-300" />
            </div>
            <h3 className="text-white font-semibold">{t.s1Title}</h3>
          </div>
          <ul className="mt-3 space-y-2 text-white/75 text-sm">
            {t.s1.map((it) => (
              <li key={it} className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 mt-0.5 text-teal-300 shrink-0" />
                <span>{it}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={`rounded-2xl p-6 ${glass}`}>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-white/10 border border-white/10">
              <Cpu className="w-5 h-5 text-teal-300" />
            </div>
            <h3 className="text-white font-semibold">{t.s2Title}</h3>
          </div>
          <ul className="mt-3 space-y-2 text-white/75 text-sm">
            {t.s2.map((it) => (
              <li key={it} className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 mt-0.5 text-teal-300 shrink-0" />
                <span>{it}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={`rounded-2xl p-6 ${glass}`}>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-white/10 border border-white/10">
              <Bot className="w-5 h-5 text-teal-300" />
            </div>
            <h3 className="text-white font-semibold">{t.s3Title}</h3>
          </div>
          <ul className="mt-3 space-y-2 text-white/75 text-sm">
            {t.s3.map((it) => (
              <li key={it} className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 mt-0.5 text-teal-300 shrink-0" />
                <span>{it}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  const t = useT();
  return (
    <section id="about" className="py-16 md:py-24">
      {sectionTitle(t.aboutTitle, t.aboutSubtitle)}
      <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-3 gap-6">
        <div className={`md:col-span-2 p-6 rounded-2xl ${glass}`}>
          <p className="text-white/80 leading-relaxed">{t.aboutBio}</p>
          <div className="mt-5">
            <h4 className="text-sm font-semibold text-teal-300 mb-2">{t.certsTitle}</h4>
            <ul className="space-y-1.5 text-sm text-white/75">
              {t.certs.map((c) => (
                <li key={c} className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-teal-300 shrink-0" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className={`p-6 rounded-2xl ${glass} flex flex-col justify-between`}>
          <div>
            <div className="text-white/60 text-sm">{t.status}</div>
            <div className="text-xl font-bold text-teal-300 mt-1">{t.openToWork}</div>
            <div className="text-white/70 text-xs mt-2">KTÜ Elektrik-Elektronik Mühendisliği (%100 İngilizce)</div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className={pill}>Python / C++ / C#</span>
            <span className={pill}>PX4 / ROS2 / Gazebo</span>
            <span className={pill}>YOLOv8 / TensorRT</span>
            <span className={pill}>KiCad 9.0.2</span>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const t = useT();
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const res = await fetch("https://formspree.io/f/xzzveknr", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24">
      {sectionTitle(t.contactTitle, t.contactSubtitle)}
      <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-6">
        <div className={`p-6 rounded-2xl ${glass}`}>
          <h3 className="text-white font-semibold">{t.shortForm}</h3>
          <div aria-live="polite" className="mt-3 space-y-2">
            {status === "success" && (
              <div className="rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-200 px-3 py-2">
                {t.submitOk}
              </div>
            )}
            {status === "error" && (
              <div className="rounded-xl border border-rose-400/30 bg-rose-400/10 text-rose-200 px-3 py-2">
                {t.submitFail}
              </div>
            )}
          </div>

          <form className="mt-4 space-y-3" onSubmit={handleSubmit} noValidate>
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" />
            <input type="hidden" name="_subject" value="mete.dev — Yeni iletişim formu" />
            <input
              name="name"
              className="w-full rounded-xl bg-white/10 border border-white/15 px-3 py-2 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-teal-400"
              placeholder="Ad / Şirket"
            />
            <input
              name="email"
              type="email"
              required
              className="w-full rounded-xl bg-white/10 border border-white/15 px-3 py-2 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-teal-400"
              placeholder="E-posta"
            />
            <textarea
              name="message"
              rows={4}
              required
              className="w-full rounded-xl bg-white/10 border border-white/15 px-3 py-2 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-teal-400"
              placeholder="Mesajınızı yazın..."
            />
            <button
              type="submit"
              disabled={status === "sending"}
              aria-busy={status === "sending"}
              className="w-full rounded-xl bg-gradient-to-r from-teal-400 to-cyan-400 text-slate-900 font-semibold px-4 py-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "sending" ? t.sending : t.send}
            </button>
          </form>
        </div>

        <div className={`p-6 rounded-2xl ${glass}`}>
          <h3 className="text-white font-semibold">{t.direct}</h3>
          <div className="mt-3 space-y-2.5 text-white/80 text-sm">
            <a href="mailto:muhammetmeteaksoy@gmail.com" className="flex items-center gap-2 hover:text-white transition">
              <Mail className="w-4 h-4" /> muhammetmeteaksoy@gmail.com
            </a>
            <a href="https://www.linkedin.com/in/mete-aksoy-ktu-sarge" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white transition">
              <Linkedin className="w-4 h-4" /> linkedin.com/in/mete-aksoy-ktu-sarge
            </a>
            <a href="https://github.com/Mete-Aksoy" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white transition">
              <Github className="w-4 h-4" /> github.com/Mete-Aksoy
            </a>
            <a href="tel:+905516884240" className="flex items-center gap-2 hover:text-white transition">
              <Phone className="w-4 h-4" /> +90 551 688 42 40
            </a>
          </div>
          <div className="mt-6 p-4 rounded-xl bg-white/10 border border-white/15">
            <div className="text-white/80 text-sm">
              <b>{t.quickStart}</b> {t.quickStartText}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  const t = useT();
  return (
    <footer className="py-10">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-white/60 text-sm">{t.footerAllRights(new Date().getFullYear())}</div>
        <div className="flex items-center gap-3 text-sm text-white/70">
          <a href="mailto:muhammetmeteaksoy@gmail.com" className={`${glass} px-3 py-2 rounded-xl inline-flex items-center gap-2`}>
            <Mail className="w-4 h-4" /> E-posta
          </a>
          <a href="https://www.linkedin.com/in/mete-aksoy-ktu-sarge" target="_blank" rel="noreferrer" className={`${glass} px-3 py-2 rounded-xl inline-flex items-center gap-2`}>
            <Linkedin className="w-4 h-4" /> LinkedIn
          </a>
          <a href="https://github.com/Mete-Aksoy" target="_blank" rel="noreferrer" className={`${glass} px-3 py-2 rounded-xl inline-flex items-center gap-2`}>
            <Github className="w-4 h-4" /> GitHub
          </a>
        </div>
      </div>
    </footer>
  );
};

export default function Portfolio() {
  const [lang, setLang] = useState<Lang>("tr");
  return (
    <LangCtx.Provider value={{ lang, setLang }}>
      <div className="min-h-screen w-full bg-slate-950 text-white selection:bg-teal-400/30">
        <Nav />
        <main>
          <Hero />
          <Work />
          <Services />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </LangCtx.Provider>
  );
}
