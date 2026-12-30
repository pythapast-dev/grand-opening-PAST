import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useSpring, useInView, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  Scale, Building2, Gavel, MessageSquare, Briefcase, FileCheck2, Users,
  TrendingUp, Landmark, HeartHandshake, GraduationCap, Award, BadgeCheck,
  MapPin, Zap, Phone, Mail, Clock, ArrowRight, Menu, X, ChevronDown,
  Star, MessageCircle, ArrowUp, Sparkles, Play, Send, Calendar, User2, Scissors,
} from "lucide-react";
import {
  services, gallery, locations, nav,
} from "@/data/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Grand Opening PAST" },
      { name: "description", content: "Grand Opening in Jakarta. Premium tax attorney, corporate tax, litigation, audit and management consulting across 9 offices in Indonesia." },
      { property: "og:title", content: "Undangan Grand Opening PT Pusat Andalan Sukses Terpadu" },
      { property: "og:description", content: "Jumat, 8 Januari 2027, pukul 13.00 WIB" },
      { property: "og:url", content: "https://grand-opening-past.vercel.app/" },
      { property: "og:image", content: "https://grand-opening-past.vercel.app/Galeri/preview-wa.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "675" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=family=Lora:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" },
      { rel: "canonical", href: "https://grand-opening-past.vercel.app/" },
      { rel: "icon", type: "image/png", href: "/Galeri/Logo.png" },
    ],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LegalService",
        name: "Grand Tax Attorney",
        legalName: "PT Pusat Andalan Sukses Terpadu",
        address: { "@type": "PostalAddress", streetAddress: "Jl. Cemara Boulevard Utara No.94", addressLocality: "Medan", addressCountry: "ID" },
      }),
    }],
  }),
  component: LandingPage,
});

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Scale, Building2, Gavel, MessageSquare, Briefcase, FileCheck2, Users,
  TrendingUp, Landmark, HeartHandshake, GraduationCap, Award, BadgeCheck, MapPin, Zap,
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1600;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.floor(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#0E1A33]/95 py-3" : "py-5"}`}>
      <div className="mx-auto max-w-7xl px-5 md:px-8 flex items-center justify-between gap-6">
        <a href="#home" className="flex items-center gap-2.5 shrink-0">
          <div className="h-9 w-9 rounded-xl bg-[#2447D8] text-white grid place-items-center font-black text-[15px]">G</div>
          <div className="leading-tight">
            <div className="text-white font-bold tracking-tight text-[15px]">GRAND TAX</div>
            <div className="text-[#2447D8] text-[10px] font-semibold tracking-[0.2em]">ATTORNEY</div>
          </div>
        </a>
        <nav className="hidden lg:flex items-center gap-8">
          {nav.map((n) => (
            <a key={n.label} href={n.href} className="text-white/80 hover:text-[#2447D8] text-sm font-medium transition-colors">
              {n.label}
            </a>
          ))}
        </nav>
        <a href="#attendance" className="hidden lg:inline-flex bg-[#2447D8] text-white hover:brightness-110 px-5 py-2.5 rounded-full text-sm font-semibold">
          Book Consultation
        </a>
        <button className="lg:hidden text-white p-2" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="lg:hidden mx-5 mt-3 bg-[#0E1A33]/95 rounded-2xl p-5"
          >
            <div className="flex flex-col gap-3">
              {nav.map((n) => (
                <a key={n.label} href={n.href} onClick={() => setOpen(false)}
                  className="text-white/85 hover:text-[#2447D8] text-sm font-medium py-1.5">{n.label}</a>
              ))}
              <a href="#attendance" onClick={() => setOpen(false)} className="bg-[#2447D8] text-white text-center px-5 py-2.5 rounded-full text-sm font-semibold mt-2">
                Book Consultation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function RibbonHalf() {
  return (
    <svg viewBox="0 0 200 130" className="block w-full">
      <defs>
        <linearGradient id="satin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7D0D1F" />
          <stop offset="0.35" stopColor="#BE1830" />
          <stop offset="1" stopColor="#640A19" />
        </linearGradient>
      </defs>
      <rect y="38" width="200" height="30" fill="url(#satin)" />
      {/* ekor pita */}
      <path d="M198 54 L176 54 L158 116 L170 109 L181 119 Z" fill="#7D0D1F" />
      {/* roset lipit */}
      <circle cx="200" cy="54" r="32" fill="#7D0D1F" />
      <circle cx="200" cy="54" r="26" fill="none" stroke="#B3192F" strokeWidth="11" strokeDasharray="5 5" />
      <circle cx="200" cy="54" r="19" fill="#9B1228" stroke="white" strokeWidth="1.5" />
    </svg>
  );
}

function Hero() {
  const address = "Latinos Business District, Jl. Raya Rawa Buntu Blk. D11 No.3, Serpong, Tangerang Selatan, Banten 15318";
  const cut = { delay: 1.4, duration: 1 };

  return (
    <section id="home" className="min-h-svh bg-[radial-gradient(ellipse_at_top,#24407A,#0E1A33_55%,#070D1C)] text-white flex items-center justify-center px-3 py-5 md:py-12">
      {/* Bingkai lengkung seperti pintu kantor yang dibuka */}
      <motion.div
        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
        className="relative w-full max-w-lg overflow-hidden rounded-t-[220px] rounded-b-2xl border border-[#E3C07A]/70 bg-[linear-gradient(#1A2D57,#0B152B)] px-6 md:px-10 pt-10 pb-8 text-center shadow-2xl shadow-black/50"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-2 rounded-t-[212px] rounded-b-xl border border-[#E3C07A]/30" />

        <div className="mx-auto grid h-28 w-28 place-items-center rounded-full bg-white ring-1 ring-[#E3C07A] ring-offset-4 ring-offset-[#1A2D57]">
          <img src="/Galeri/Logo.png" alt="Logo PAST" className="h-24 w-24 object-contain" />
        </div>

        <p className="mt-7 text-base text-[#C5D0EA]">You’re Invited</p>
        <h1 className="mt-2 font-['Lora',serif] text-6xl md:text-7xl font-semibold leading-none text-[#F1D79C]">Grand<br />Opening</h1>
        <p className="mt-4 text-base font-semibold">PT Pusat Andalan Sukses Terpadu</p>

          {/* Pita yang digunting */}
          <div aria-hidden="true" className="relative -mx-6 md:-mx-10 mt-4 mb-8">
            <div className="flex">
              {[false, true].map((flip) => (
                <div key={String(flip)} className={`w-1/2 ${flip ? "-scale-x-100" : ""}`}>
                  <motion.div className="origin-[0%_40%]" animate={{ rotate: 6, x: -12 }} transition={{ delay: 1.8, type: "spring", stiffness: 60, damping: 8 }}>
                    <RibbonHalf />
                  </motion.div>
                </div>
              ))}
            </div>
            <motion.div
              className="absolute left-1/2 -ml-6 top-1/2 text-[#E3C07A]"
              initial={{ y: 60, opacity: 0, rotate: -90 }}
              animate={{ y: [60, -10, 30], opacity: [0, 1, 0], rotate: -90 }}
              transition={{ delay: 0.8, duration: 1.6, times: [0, 0.6, 1] }}
            >
              <Scissors size={48} />
            </motion.div>
            {Array.from({ length: 24 }, (_, i) => (
              <motion.span
                key={i}
                className="absolute left-1/2 top-1/3 h-3 w-1.5 rounded-sm"
                style={{ background: ["#D7263D", "#E3C07A", "#F59E0B", "#22C55E", "#8B5CF6"][i % 5] }}
                initial={{ opacity: 0 }}
                animate={{ x: ((i * 47) % 300) - 150, y: [0, -40 - ((i * 29) % 70), 90], rotate: i * 67, opacity: [0, 1, 0] }}
                transition={{ delay: 1.8, duration: 1.8 }}
              />
            ))}
          </div>

        <p className="leading-relaxed text-[#C5D0EA]">
          Dengan hormat, kami mengundang Bapak/Ibu untuk hadir pada acara peresmian kantor baru kami.
        </p>

        <div className="mt-8 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          <p className="border-y border-[#E3C07A]/50 py-3 font-semibold">Jumat</p>
          <p className="font-['Lora',serif] text-8xl font-bold leading-none text-[#F1D79C]">8</p>
          <p className="border-y border-[#E3C07A]/50 py-3 font-semibold">Januari 2027</p>
        </div>
        <p className="mt-3 font-semibold">13.00 WIB – selesai</p>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#C5D0EA]">{address}</p>

        <div className="relative mt-7 grid gap-3">
          <a href="#attendance" className="rounded-full bg-[#E3C07A] py-3.5 text-sm font-bold text-[#0E1A33] transition hover:brightness-110">Konfirmasi Kehadiran</a>
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`} target="_blank" rel="noopener noreferrer" className="rounded-full border border-[#E3C07A]/60 py-3.5 text-sm font-semibold transition hover:bg-white/10">Lihat Lokasi</a>
        </div>

        <p className="mt-8 text-sm font-bold leading-relaxed">Adv. Jony, S.E., S.H., M.Si., CA, CPMA, CPHCM, CFrA, CMT, C.Ht.®, C.Med.</p>
        <p className="text-sm text-[#C5D0EA]">Founder & CEO</p>
      </motion.div>
    </section>
  );
}

function QRSection() {
  return (
    <section className="py-20 bg-[linear-gradient(#E4EAF7,#F6F8FD)] text-[#0E1A33]">
      <div className="mx-auto max-w-xl px-5 text-center">
        <Reveal>
          <div className="text-[#2447D8] text-xs font-bold tracking-[0.25em]">DIGITAL COMPANY PROFILE</div>
          <h2 className="mt-2 text-3xl md:text-4xl font-['Lora',serif] font-bold">Scan Here</h2>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
            Scan this QR code to access our complete company profile, services, and offices directory.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-8 inline-block bg-white rounded-2xl p-4 shadow-soft border border-border">
            <div className="rounded-2xl">
              <img
                src="/Galeri/QRCode.png"
                alt="PT PAST QR code"
                className="block w-48 h-48 object-contain mx-auto"
              />
            </div>
            <div className="mt-4 text-sm font-semibold text-foreground"> 🌐 www.pusatandalan.com</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-28 bg-[#0E1A33] text-white relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] hidden blur-[160px] rounded-full" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <div className="text-[#E3C07A] text-xs font-bold tracking-[0.25em]">WHAT WE DO</div>
            <h2 className="mt-3 text-4xl md:text-5xl font-['Lora',serif] font-bold">Our Professional <span className="text-[#E3C07A]">Services</span></h2>
          </div>
        </Reveal>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => {
            return (
              <Reveal key={s.title} delay={i * 0.05}>
                <div className="group relative h-full rounded-3xl p-7 bg-white/5 border border-white/10 overflow-hidden hover:-translate-y-1 transition-transform duration-300">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-white/10 via-transparent to-transparent" />
                  <div className="absolute -top-px left-6 right-6 h-px bg-gradient-to-r from-transparent via-[#E3C07A] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative">

                    {/* Logo + Judul */}
                    <div className="flex items-center gap-5">

                      <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center overflow-hidden shrink-0">
                        <img
                          src={s.image}
                          alt={s.title}
                          className="w-14 h-14 object-contain"
                        />
                      </div>

                      <div>
                        <h3 className="text-xl font-bold text-white">
                          {s.title}
                        </h3>

                        <p className="mt-1 text-[#E3C07A] font-semibold uppercase tracking-wide text-sm">
                          {s.subtitle}
                        </p>
                      </div>

                    </div>

                    {/* Deskripsi */}
                    <p className="mt-6 text-sm text-white/65 leading-relaxed">
                      {s.desc}
                    </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    );
  }



function VideoSection() {
  return (
    <section id="video" className="py-28 bg-[#0E1A33] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[#0E1A33] opacity-60" />
      <div className="relative mx-auto max-w-4xl px-4 md:px-7 text-center">
        <Reveal>
          <div className="text-[#E3C07A] text-xs font-bold tracking-[0.25em]">WATCH</div>
          <h2 className="mt-3 text-4xl md:text-5xl font-['Lora',serif] font-bold"> Indonesia Trauma Tax Center</h2>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-12 relative rounded-3xl overflow-hidden border-2 border-[#2447D8] shadow-lg">
            <video
              controls
              className="w-full aspect-video bg-black"
            >
              <source src="/Galeri/Video/ittc.mp4" type="video/mp4" />
            </video>
            <div className="pointer-events-none absolute inset-0 grid place-items-center opacity-90 mix-blend-screen">
              <div className="h-20 w-20 rounded-full bg-[#2447D8] text-white grid place-items-center opacity-0"><Play /></div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function AboutUs() {
  return (
    <section className="py-24 bg-[#E4EAF7] text-[#0E1A33]">
      <div className="mx-auto max-w-6xl px-5 md:px-8">

        <Reveal>
          <div className="text-center">
            <h2 className="text-4xl font-['Lora',serif] font-bold">
              About Us & Our Locations
            </h2>

            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Learn more about PT Pusat Andalan Sukses Terpadu and our professional tax and
              management consulting offices across Indonesia.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 rounded-3xl bg-white shadow-xl border border-border p-10">

            {/* Logo */}
            <div className="flex flex-col items-center">

              <img
                src="/Galeri/Logo.png"
                className="w-36"
              />

              <h3 className="mt-6 text-4xl font-['Lora',serif] font-bold text-center">
                PT Pusat Andalan Sukses Terpadu
              </h3>

              <p className="mt-2 text-center text-base md:text-xl text-[#2447D8] font-semibold">
                Layanan Profesional Terpadu
              </p>

            </div>

            {/* Description */}

              <div className="mt-10 grid sm:grid-cols-2 gap-x-10 text-center">

              <h4 className="border-b border-slate-200 py-3 text-base font-medium">
                Alpha Sonic Law Firm - Advokat Hukum, Pajak & Bea Cukai
              </h4>

              <h4 className="border-b border-slate-200 py-3 text-base font-medium">
                Kurator Kepailitan & Pengurus PKPU
              </h4>

              <h4 className="border-b border-slate-200 py-3 text-base font-medium">
                Auditor Forensik Berlisensi
              </h4>

              <h4 className="border-b border-slate-200 py-3 text-base font-medium">
                Akuntan Registrasi Negara ( CA )
              </h4>

              <h4 className="border-b border-slate-200 py-3 text-base font-medium">
                Konsultan Manajemen & Pajak
              </h4>

              <h4 className="border-b border-slate-200 py-3 text-base font-medium">
                Hipnoterapi Berlisensi
              </h4>

              <h4 className="border-b border-slate-200 py-3 text-base font-medium">
                Indonesia Tax Trauma Center
              </h4>

              <h4 className="border-b border-slate-200 py-3 text-base font-medium">
                Mindfulme - Platform Online PPA
              </h4>

              <h4 className="border-b border-slate-200 py-3 text-base font-medium">
                Talent Psychology Insight
              </h4>

               <h4 className="border-b border-slate-200 py-3 text-base font-medium">
                Mediator (MA)
              </h4>

            </div>

            {/* Founder */}

            <div className="mt-8 text-center">

              <p className="text-[#2447D8] font-semibold text-lg">
               Adv. Jony, S.E., S.H., M.Si., CA, CPMA, CPHCM, CFrA, CMT, C.Ht.®, C.Med.
              </p>

              <div className="mt-3 flex justify-center gap-8 text-muted-foreground flex-wrap">

                <span>
                    📞 HP : 0811619780
                </span>

                <span>
                    ✉ pasncorp.umum@gmail.com
                </span>

              </div>

            </div>

            {/* Divider */}

            <div className="border-t my-10"></div>

            {/* Partner */}

            <h4 className="text-2xl font-bold mb-8">
              Unit Layanan Kami :
            </h4>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-8 text-center items-center">

              <div>
                <img
                  src="/Galeri/Service2.png"
                  className="h-24 mx-auto object-contain"
                />

                <p className="mt-4 text-sm">
                  Hypno Lawyer
                </p>
              </div>

              <div>
                <img
                  src="/Galeri/ASLF.png"
                  className="h-24 mx-auto object-contain"
                />

                <p className="mt-4 text-sm">
                  Alpha Sonic Law Firm
                </p>
              </div>
              <div>
                <img
                  src="/Galeri/Service4.png"
                  className="h-24 mx-auto object-contain"
                />

                <p className="mt-4 text-sm">
                  Grand Tax Attorney
                </p>
              </div>

              <div>
                <img
                  src="/Galeri/Service5.png"
                  className="h-24 mx-auto object-contain"
                />

                <p className="mt-4 text-sm">
                  Psikolog
                </p>
              </div>

              <div>
                <img
                  src="/Galeri/TraumaCenter.png"
                  className="h-24 mx-auto object-contain"
                />

                <p className="mt-4 text-sm">
                  Indonesia Tax Trauma Center
                </p>
              </div>
              <div>
                <img
                  src="/Galeri/ASLF.png"
                  className="h-24 mx-auto object-contain"
                />

                <p className="mt-4 text-sm">
                  Kurator
                </p>
              </div>
              <div>
                <img
                  src="/Galeri/Mindfulme.png"
                  className="h-24 mx-auto object-contain"
                />

                <p className="mt-4 text-sm">
                  Mindfulme
                </p>
              </div>

            </div>

          </div>
        </Reveal>

      </div>
    </section>
  );
}

function Locations() {
  return (
    <section id="locations" className="py-28 bg-[#F3F5F9]">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="mt-3 text-4xl md:text-5xl font-['Lora',serif] font-bold">Our Office <span className="text-[#2447D8]">Locations</span></h2>
            <p className="mt-4 text-muted-foreground">Visit us at any of our branches across Indonesia for expert tax and management consulting.</p>
          </div>
        </Reveal>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {locations.map((l, i) => (
            <Reveal key={l.city} delay={(i % 3) * 0.05}>
              <div className="group h-full rounded-3xl bg-white p-6 shadow-soft hover:-translate-y-1 hover:shadow-lg transition-all duration-300 border border-transparent hover:border-[#2447D8]/40">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-[#2447D8] text-xs font-bold tracking-[0.2em]">INDONESIA</div>
                    <h3 className="mt-1 text-2xl font-bold">{l.city}</h3>
                  </div>
                  <div className="h-11 w-11 rounded-xl bg-[#F3F5F9] grid place-items-center text-[#2447D8] group-hover:bg-[#2447D8] group-hover:text-white transition">
                    <MapPin size={18} />
                  </div>
                </div>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{l.address}</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.address)}`}
                  target="_blank" rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-[#2447D8] transition"
                >
                  Open in Google Maps <ArrowRight size={14} />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Attendance() {
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<null | { type: "success" | "info" | "error"; msg: string }>(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    const form = e.currentTarget;
    const formData = new FormData(form);

    const data = {
      nama: formData.get("nama"),
      instansi: formData.get("instansi"),
      whatsapp: formData.get("wa"),
      status: formData.get("status"),
    };

    const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwlX7I9GNmd7GptQ9AEWOaeKNoJdMMMYQjtlCQmx_-IDKcBHhJmCSIA6jFGPO_3L5CL/exec";

    setSubmitting(true);
    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify(data),
      });

      if (data.status === "hadir") {
        setToast({ type: "success", msg: "✅ Terima kasih! Kehadiran Anda sudah terkonfirmasi." });
      } else {
        setToast({ type: "info", msg: "Terima kasih atas konfirmasinya. Semoga bisa bertemu di lain kesempatan." });
      }
      form.reset();
    } catch (err) {
      setToast({ type: "error", msg: "Terjadi kesalahan. Silakan coba kembali." });
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="attendance" className="py-24 bg-[radial-gradient(ellipse_at_top,#24407A,#0E1A33_70%)]">
      <div className="mx-auto max-w-2xl px-4">
        <div className="rounded-3xl border-t-4 border-[#E3C07A] bg-white px-5 py-10 md:px-10 text-[#0E1A33]">
        <Reveal>
          <div className="text-center">
            <div className="text-[#2447D8] text-xs font-bold tracking-[0.25em]">GRAND OPENING</div>
            <h2 className="mt-3 text-4xl md:text-5xl font-['Lora',serif] font-bold">
              Daftar <span className="text-[#2447D8]">Hadir Tamu</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Mohon melengkapi data berikut sebagai konfirmasi kehadiran
              pada acara Grand Opening PT Pusat Andalan Sukses Terpadu.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-10 grid gap-5">
            <input required name="nama" placeholder="Nama Lengkap" className="rounded-2xl border border-border px-5 py-3.5" />
            <input required name="instansi" placeholder="Instansi / Perusahaan" className="rounded-2xl border border-border px-5 py-3.5" />
            <input required name="wa" placeholder="Nomor WhatsApp" className="rounded-2xl border border-border px-5 py-3.5" />
            <select required name="status" className="rounded-2xl border border-border px-5 py-3.5">
              <option value="">Pilih Kehadiran</option>
              <option value="hadir">✅ Hadir</option>
              <option value="tidak">❌ Tidak Hadir</option>
            </select>
            <button
              type="submit"
              disabled={submitting}
              className="bg-[#2447D8] text-white rounded-full py-4 font-semibold disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? "Mengirim..." : "Konfirmasi Kehadiran"}
            </button>
          </form>
        </Reveal>
        </div>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[90] max-w-[90vw] rounded-2xl px-6 py-4 text-sm font-medium shadow-soft text-white ${
              toast.type === "success" ? "bg-emerald-600"
              : toast.type === "error" ? "bg-red-600"
              : "bg-[#0E1A33]"
            }`}
          >
            {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}



function Footer() {
  return (
    <footer className="bg-[#0E1A33] text-white border-t border-white/10 py-10 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[220px] hidden blur-[120px] rounded-full" />

      <div className="relative mx-auto max-w-7xl px-5 flex flex-col items-center text-center">

        {/* Logo */}
        <div className="mb-3">
          <div
            className="
              w-16 h-16
              rounded-full
              bg-white
              flex items-center justify-center
              shadow-[0_0_25px_rgba(36,71,216,.35)]
            "
          >
            <div
              className="
                w-11 h-11
                rounded-full
                bg-white
                flex items-center justify-center
              "
            >
              <img
                src="/Galeri/Logo.png"
                alt="Logo"
                className="w-8 h-8 object-contain"
              />
            </div>
          </div>
        </div>

        <h3 className="text-base md:text-lg font-bold tracking-wide">
          PT PUSAT ANDALAN SUKSES TERPADU
        </h3>

        <p className="mt-2 text-xs md:text-sm text-white/60">
          © 2026 PT Pusat Andalan Sukses Terpadu — All rights reserved.
        </p>

      </div>
    </footer>
  );
}
function FloatingUI() {
  const [show, setShow] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 22 });
  useEffect(() => {
    const on = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <>
      <motion.div style={{ scaleX }} className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#2447D8] to-[#2447D8] origin-left z-[60]" />
      {/* <a
        href="https://wa.me/628" target="_blank" rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 left-6 z-50 h-14 w-14 rounded-full bg-[#25D366] text-white grid place-items-center shadow-soft hover:scale-110 transition"
      >
        <MessageCircle size={26} />
      </a> */}
      <AnimatePresence>
        {show && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-[#2447D8] text-white grid place-items-center shadow-lg"
          >
            <ArrowUp size={22} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

function LandingPage() {
  return (
    <main className="font-['Plus_Jakarta_Sans',sans-serif] bg-[#0E1A33] text-foreground overflow-x-hidden">
      {/* <Navbar /> */}
      <Hero />
      <QRSection />
      <Services />
      <VideoSection />
      <AboutUs />
      <Locations />
      <Attendance />
      <Footer />
      <FloatingUI />
    </main>
  );
}