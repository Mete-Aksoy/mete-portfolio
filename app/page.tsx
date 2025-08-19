"use client";
import React, { useCallback, useEffect, useState, createContext, useContext } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, Github, Mail, Linkedin, ExternalLink, Cpu, Bot, Rocket, Shield, CheckCircle, Phone, Globe, type LucideIcon } from "lucide-react";
import type { Engine } from "tsparticles-engine";
import { loadSlim } from "tsparticles-slim";

// Particles sadece client-side render
const Particles = dynamic(() => import("react-tsparticles"), { ssr: false });

/**
 * Mete.dev – tek dosya React portföy (Formspree entegrasyonlu)
 * - İletişim formu Formspree'ye fetch() ile gönderilir
 * - Başarı/Hata mesajı gösterimi ve honeypot eklendi
 * - UI/animasyon ve i18n korunur
 */

// -------- i18n tipleri ve sözlük --------
export type Lang = "tr" | "en";
interface Translations {
  navProjects: string;
  navAbout: string;
  navContact: string;
  ctaContact: string;
  ctaQuote: string;
  heroTitle1: string;
  heroTitle2: string;
  heroDesc: string;
  seeWork: string;
  askQuote: string;
  featuredTitle: string;
  servicesTitle: string;
  servicesSubtitle: string;
  s1: string[];
  s2: string[];
  s3: string[];
  aboutTitle: string;
  aboutSubtitle: string;
  aboutBio: string;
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
    ctaQuote: "Teklif Al",
    heroTitle1: "Ben Kimim?",
    heroTitle2: "Mete Aksoy",
    heroDesc: "Ben Mete Aksoy, 1. sınıf elektrik-elektronik mühendisiyim.",
    seeWork: "Çalışmalarımı Gör",
    askQuote: "Teklif İste",
    featuredTitle: "Öne Çıkan Proje",
    servicesTitle: "Hizmetler",
    servicesSubtitle: "İhtiyaca özel hızlı teslim çözümler",
    s1: ["Web scraping & veri akışı", "E-ticaret fiyat & stok izleme", "Raporlama ve e-posta otomasyonu", "Queue & hata kurtarma"],
    s2: ["PyQt5 UI", "Harita & telemetri entegrasyonu", "GStreamer video", "MAVLink araçları"],
    s3: ["Refactor & optimizasyon", "Güncelleme ve monitöring", "Güvenlik sertleştirme", "Dokümantasyon"],
    aboutTitle: "Hakkımda",
    aboutSubtitle: "Kısa özgeçmiş",
    aboutBio: "Ben Mete Aksoy, elektrik-elektronik mühendisiyim. ArduPilot ekosisteminde İHA yer kontrol yazılımları, gerçek zamanlı telemetri ve görüntü işleme üzerine çalışıyorum. Kod yazarken bakım maliyeti ve ölçeklenebilirliği önceliklerimdir.",
    status: "Durum",
    openToWork: "İşe Açık",
    contactTitle: "İletişim",
    contactSubtitle: "Projenizi 48 saat içinde başlatalım",
    shortForm: "Kısa Form",
    direct: "Doğrudan",
    quickStart: "Hızlı Başlangıç:",
    quickStartText: "Kısa bir brieften sonra 48 saat içinde ilk çalışan demo.",
    send: "Gönder",
    sending: "Gönderiliyor...",
    submitOk: "Teşekkürler! Mesajın alındı, en kısa sürede dönüş yapacağım.",
    submitFail: "Gönderim başarısız oldu. Lütfen e-postanı kontrol edip tekrar dene.",
    footerAllRights: (y: number) => `© ${y} Mete Aksoy. Tüm hakları saklıdır.`,
  },
  en: {
    navProjects: "Projects",
    navAbout: "About",
    navContact: "Contact",
    ctaContact: "Contact",
    ctaQuote: "Get a Quote",
    heroTitle1: "Who am I?",
    heroTitle2: "Mete Aksoy",
    heroDesc: "I'm Mete Aksoy, a first-year Electrical & Electronics Engineering student.",
    seeWork: "See My Work",
    askQuote: "Request Quote",
    featuredTitle: "Featured Project",
    servicesTitle: "Services",
    servicesSubtitle: "Fast, tailored solutions",
    s1: ["Web scraping & data flow", "E-commerce price/stock tracking", "Reporting & mail automation", "Queues & failure recovery"],
    s2: ["PyQt5 UI", "Map & telemetry integration", "GStreamer video", "MAVLink tools"],
    s3: ["Refactor & optimization", "Updates & monitoring", "Security hardening", "Docs"],
    aboutTitle: "About",
    aboutSubtitle: "Short bio",
    aboutBio: "I build ArduPilot-based GCS software, real-time telemetry and CV pipelines with a focus on maintainability and scalability.",
    status: "Status",
    openToWork: "Open to Work",
    contactTitle: "Contact",
    contactSubtitle: "Kick off your project in 48 hours",
    shortForm: "Short Form",
    direct: "Direct",
    quickStart: "Quick Start:",
    quickStartText: "First working demo within 48 hours after a brief.",
    send: "Send",
    sending: "Sending...",
    submitOk: "Thanks! I received your message and will reply soon.",
    submitFail: "Submission failed. Please check your email and try again.",
    footerAllRights: (y: number) => `© ${y} Mete Aksoy. All rights reserved.`,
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
      <path fill="currentColor" d="M4 18V6l4.5 6L13 4v16l-4.5-6L4 18z"/>
    </svg>
    <span className={`font-semibold text-white tracking-tight ${compact ? "text-sm" : "text-base"}`}>mete<span className="text-teal-300">.dev</span></span>
  </div>
);

const Nav = () => {
  const [compact, setCompact] = useState(false);
  const t = useT();
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 28);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] md:w-[80%] transition-all`}>
      <div className={`flex items-center justify-between ${glass} rounded-2xl px-4 md:px-6 ${compact ? "py-2" : "py-3"}`}>
        <a href="#home" className="inline-flex items-center"><Logo compact={compact}/></a>
        <div className="hidden md:flex items-center gap-6">
          <a href="#work" className="text-white/80 hover:text-white transition">{t.navProjects}</a>
          <a href="#about" className="text-white/80 hover:text-white transition">{t.navAbout}</a>
          <a href="#contact" className="text-white/80 hover:text-white transition">{t.navContact}</a>
        </div>
        <div className="flex items-center gap-2">
          <a href="mailto:muhammetmeteaksoy@gmail.com" className={`${pill} hidden md:inline-flex items-center gap-2`}>
            <Mail className="w-4 h-4"/> {t.ctaContact}
          </a>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-400 to-cyan-400 text-slate-900 font-semibold px-3 py-2 hover:opacity-90 transition">
            {t.ctaQuote} <ArrowRight className="w-4 h-4"/>
          </a>
          <LangToggle/>
        </div>
      </div>
    </nav>
  );
};

const LangToggle = () => {
  const { lang, setLang } = useContext(LangCtx);
  return (
    <button onClick={() => setLang(lang === "tr" ? "en" : "tr")} className={`inline-flex items-center gap-2 ${pill}`}>
      <Globe className="w-4 h-4"/>{lang.toUpperCase()}
    </button>
  );
};

const BgParticles = () => {
  const particlesInit = useCallback(async (engine: Engine) => {
    // hafif paket: slim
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
          links: { enable: true, color: "#ffffff", opacity: 0.08, distance: 130 }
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
      <BgParticles/>
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-[38rem] h-[38rem] rounded-full opacity-30 blur-3xl bg-gradient-to-tr from-teal-400 via-cyan-500 to-blue-600"/>
        <div className="absolute -bottom-16 -right-16 w-[32rem] h-[32rem] rounded-full opacity-25 blur-3xl bg-gradient-to-tr from-fuchsia-500 via-violet-600 to-indigo-600"/>
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto w-[90%] h-64 bg-gradient-to-r from-white/10 to-transparent rounded-3xl blur-2xl"/>
      </div>
      <div className="max-w-6xl mx-auto px-4">
        <motion.div initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true, amount:0.3}} transition={{duration:0.6}} className={`rounded-3xl p-6 md:p-10 ${glass}`}>
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="flex-1">
              {/* Rozetler kaldırıldı */}
              <h1 className="text-4xl md:text-6xl font-black leading-tight text-white">
                {t.heroTitle1} <span className="text-teal-300">{t.heroTitle2}</span>
              </h1>
              <p className="text-white/80 mt-5 max-w-xl">{t.heroDesc}</p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a href="#work" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-400 to-cyan-400 text-slate-900 font-semibold px-5 py-3 hover:opacity-90">
                  {t.seeWork} <ExternalLink className="w-5 h-5"/>
                </a>
                <a href="#contact" className={`inline-flex items-center gap-2 rounded-xl ${glass} px-5 py-3 text-white hover:bg-white/20 transition`}>
                  {t.askQuote} <ArrowRight className="w-5 h-5"/>
                </a>
              </div>
            </div>
            <motion.div initial={{opacity:0, scale:0.95}} whileInView={{opacity:1, scale:1}} viewport={{once:true}} transition={{duration:0.6, delay:0.1}} className="flex-1 w-full">
              <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden border border-white/15 bg-gradient-to-tr from-slate-900/40 to-slate-800/40">
                <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-2 p-2">
                  {[Cpu, Bot, Rocket, Shield].map((Icon, i) => (
                    <div key={i} className="flex items-center justify-center rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
                      <Icon className="w-10 h-10 text-white/80"/>
                    </div>
                  ))}
                  {Array.from({length:5}).map((_, i) => (
                    <div key={`f-${i}`} className="rounded-2xl bg-white/5"/>
                  ))}
                </div>
                <div className="absolute bottom-3 right-3 text-[10px] uppercase tracking-widest text-white/60">LIVE PREVIEW</div>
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
  <motion.div whileHover={{ y: -4 }} className={`block ${glass} rounded-2xl p-5 hover:bg-white/15 transition`}>
    <div className="flex items-start justify-between">
      <h3 className="text-lg font-semibold text-white/95">{title}</h3>
    </div>
    <p className="text-white/70 mt-2 text-sm">{desc}</p>
    <div className="mt-3 flex flex-wrap gap-2">
      {tags.map((t) => (
        <span key={t} className={pill}>{t}</span>
      ))}
    </div>
    <div className="mt-4 flex flex-wrap gap-2">
      {links.map(({ href, label, Icon }) => (
        <a key={href} href={href} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-2 ${glass} px-3 py-2 rounded-xl hover:bg-white/20 transition`}>
          {Icon ? <Icon className="w-4 h-4"/> : null}{label}
        </a>
      ))}
    </div>
  </motion.div>
);

const Work = () => {
  const { lang } = useContext(LangCtx);
  const t = useT();
  return (
    <section id="work" className="py-16 md:py-24">
      {sectionTitle(t.featuredTitle, null /* üst açıklama kaldırıldı */)}
      <div className="max-w-4xl mx-auto px-4 grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
        <ProjectCard
          title={lang === "tr" ? "Yer Kontrol İstasyonu (GCS)" : "Ground Control Station (GCS)"}
          desc={lang === "tr" ?
            "ArduPilot tabanlı İHA’lar için geliştirilmiş modern bir yer kontrol yazılımı. PyQt5 ile tasarlandı; canlı telemetri, harita entegrasyonu ve nesne tanıma desteği sunuyor." :
            "A modern ground control software for ArduPilot-based UAVs. Built with PyQt5; provides live telemetry, map integration and object detection support."}
          tags={["Python", "PyQt5", "ArduPilot", "MAVLink", "GStreamer", "YOLOv8"]}
          links={[
            { href: "https://github.com/Mete-Aksoy/gcs-ground-control-station", label: "GitHub", Icon: Github },
            { href: "https://www.linkedin.com/posts/mete-aksoy-73515b369_groundcontrolstation-autonomousdrones-mavlink-activity-7335308943541329938--2K8?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFtTP1kBXh2OcsuVvuxqhJxIYtsBiNfK64U", label: "LinkedIn", Icon: Linkedin },
          ]}
        />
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
        <div className="flex items-center gap-3"><div className="p-2 rounded-xl bg-white/10 border border-white/10"><Bot className="w-5 h-5 text-teal-300"/></div><h3 className="text-white font-semibold">Bot & Otomasyon</h3></div>
        <ul className="mt-3 space-y-2 text-white/75 text-sm">
          {t.s1.map((it)=> (
            <li key={it} className="flex items-start gap-2"><CheckCircle className="w-4 h-4 mt-0.5 text-teal-300"/><span>{it}</span></li>
          ))}
        </ul>
      </div>
      <div className={`rounded-2xl p-6 ${glass}`}>
        <div className="flex items-center gap-3"><div className="p-2 rounded-xl bg-white/10 border border-white/10"><Cpu className="w-5 h-5 text-teal-300"/></div><h3 className="text-white font-semibold">Yer Kontrol Araçları</h3></div>
        <ul className="mt-3 space-y-2 text-white/75 text-sm">
          {t.s2.map((it)=> (
            <li key={it} className="flex items-start gap-2"><CheckCircle className="w-4 h-4 mt-0.5 text-teal-300"/><span>{it}</span></li>
          ))}
        </ul>
      </div>
      <div className={`rounded-2xl p-6 ${glass}`}>
        <div className="flex items-center gap-3"><div className="p-2 rounded-xl bg-white/10 border border-white/10"><Shield className="w-5 h-5 text-teal-300"/></div><h3 className="text-white font-semibold">Bakım & Destek</h3></div>
        <ul className="mt-3 space-y-2 text-white/75 text-sm">
          {t.s3.map((it)=> (
            <li key={it} className="flex items-start gap-2"><CheckCircle className="w-4 h-4 mt-0.5 text-teal-300"/><span>{it}</span></li>
          ))}
        </ul>
      </div>
    </div>
  </section>
)};

const About = () => {
  const t = useT();
  return (
  <section id="about" className="py-16 md:py-24">
    {sectionTitle(t.aboutTitle, t.aboutSubtitle)}
    <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-3 gap-6 items-stretch">
      <div className={`md:col-span-2 p-6 rounded-2xl ${glass}`}>
        <p className="text-white/80 leading-relaxed">{t.aboutBio}</p>
        {/* Odak rozetleri kaldırıldı */}
      </div>
      <div className={`p-6 rounded-2xl ${glass} flex flex-col justify-center`}>
        <div className="text-white/90 font-semibold">{t.status}</div>
        <div className="text-white/70 text-sm mt-1">{t.openToWork}</div>
        <div className="mt-4 flex gap-2">
          <a href="https://github.com/Mete-Aksoy" target="_blank" rel="noreferrer" className={`inline-flex items-center gap-2 ${glass} px-3 py-2 rounded-xl hover:bg-white/20 transition`}><Github className="w-4 h-4"/>GitHub</a>
          <a href="https://www.linkedin.com/in/mete-aksoy-73515b369/" target="_blank" rel="noreferrer" className={`inline-flex items-center gap-2 ${glass} px-3 py-2 rounded-xl hover:bg-white/20 transition`}><Linkedin className="w-4 h-4"/>LinkedIn</a>
        </div>
      </div>
    </div>
  </section>
)};

// ---------------------- FORM (Formspree) ----------------------
const FORMSPREE_ENDPOINT = "https://formspree.io/f/mldlyejv";

const Contact = () => {
  const t = useT();
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        // Formspree HATA detayını JSON döndürür; email valid değilse 422 gelebilir
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
  <section id="contact" className="py-16 md:py-24">
    {sectionTitle(t.contactTitle, t.contactSubtitle)}
    <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-6 items-start">
      <div className={`p-6 rounded-2xl ${glass}`}>
        <h3 className="text-white font-semibold">{t.shortForm}</h3>

        {/* Durum kutuları */}
        <div aria-live="polite" className="mt-3 space-y-2">
          {status === "success" && (
            <div className="rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-200 px-3 py-2">
              ✅ {t.submitOk}
            </div>
          )}
          {status === "error" && (
            <div className="rounded-xl border border-rose-400/30 bg-rose-400/10 text-rose-200 px-3 py-2">
              ⚠️ {t.submitFail}
            </div>
          )}
        </div>

        <form className="mt-4 space-y-3" onSubmit={handleSubmit} noValidate>
          {/* Honeypot (spam) */}
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" />

          {/* İsteğe bağlı konu satırı */}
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
            placeholder="İhtiyaçlarınızı kısaca yazın..."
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
        <div className="mt-3 space-y-2 text-white/80 text-sm">
          <a href="mailto:muhammetmeteaksoy@gmail.com" className="flex items-center gap-2 hover:text-white transition"><Mail className="w-4 h-4"/> muhammetmeteaksoy@gmail.com</a>
          <a href="https://www.linkedin.com/in/mete-aksoy-73515b369/" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white transition"><Linkedin className="w-4 h-4"/> linkedin.com/in/mete-aksoy-73515b369</a>
          <a href="https://github.com/Mete-Aksoy" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white transition"><Github className="w-4 h-4"/> github.com/Mete-Aksoy</a>
          <a href="tel:+905516884240" className="flex items-center gap-2 hover:text-white transition"><Phone className="w-4 h-4"/> 0551 688 42 40</a>
        </div>
        <div className="mt-6 p-4 rounded-xl bg-white/10 border border-white/15">
          <div className="text-white/80 text-sm">⚡ <b>{t.quickStart}</b> {t.quickStartText}</div>
        </div>
      </div>
    </div>
  </section>
)};

const Footer = () => {
  const t = useT();
  return (
  <footer className="py-10">
    <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="text-white/60 text-sm">{t.footerAllRights(new Date().getFullYear())}</div>
      <div className="flex items-center gap-3 text-sm text-white/70">
        <a href="mailto:muhammetmeteaksoy@gmail.com" className={`${glass} px-3 py-2 rounded-xl inline-flex items-center gap-2`}><Mail className="w-4 h-4"/>E-posta</a>
        <a href="https://www.linkedin.com/in/mete-aksoy-73515b369/" target="_blank" rel="noreferrer" className={`${glass} px-3 py-2 rounded-xl inline-flex items-center gap-2`}><Linkedin className="w-4 h-4"/>LinkedIn</a>
        <a href="https://github.com/Mete-Aksoy" target="_blank" rel="noreferrer" className={`${glass} px-3 py-2 rounded-xl inline-flex items-center gap-2`}><Github className="w-4 h-4"/>GitHub</a>
      </div>
    </div>
  </footer>
)};

export default function Portfolio() {
  const [lang, setLang] = useState<Lang>("tr");
  return (
    <LangCtx.Provider value={{ lang, setLang }}>
      <div className="min-h-screen w-full bg-slate-950 text-white selection:bg-teal-400/30">
        <Nav/>
        <main>
          <Hero/>
          <Work/>
          <Services/>
          <About/>
          <Contact/>
        </main>
        <Footer/>
      </div>
    </LangCtx.Provider>
  );
}
