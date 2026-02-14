import { useEffect, useRef } from "react";
import { Phone, Download, Scale, Users, FileText, MapPin, MessageCircle, Siren } from "lucide-react";
import headshot from "@/assets/headshot.jpg";
import bgVideo from "@/assets/bg-video.mp4";
import ServiceCard from "@/components/ServiceCard";
import ContactButton from "@/components/ContactButton";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const handleSaveContact = () => {
  const vcard = `BEGIN:VCARD
VERSION:3.0
FN:Dr. Valente
ORG:Valente Advocacia
TEL;TYPE=CELL:+5511999999999
EMAIL:contato@valenteadvocacia.com.br
URL:https://valenteadvocacia.com.br
NOTE:Advogado Criminalista & Família | OAB/SP 123.456
END:VCARD`;

  const blob = new Blob([vcard], { type: "text/vcard" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Dr_Valente.vcf";
  a.click();
  URL.revokeObjectURL(url);
};

const practiceAreas = [
  { icon: Scale, title: "Defesa Criminal", desc: "Atuação em todas as fases do processo penal" },
  { icon: Users, title: "Direito de Família", desc: "Divórcio, guarda, pensão e inventário" },
  { icon: FileText, title: "Consultoria Jurídica", desc: "Orientação preventiva e estratégica" },
];

function ScrollReveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useScrollReveal();
  const delayClass = delay === 1 ? "scroll-reveal-delay-1" : delay === 2 ? "scroll-reveal-delay-2" : delay === 3 ? "scroll-reveal-delay-3" : "";
  return (
    <div ref={ref} className={`scroll-reveal ${delayClass} ${className}`}>
      {children}
    </div>
  );
}

const Index = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (videoRef.current) {
        // Reduced parallax effect for better performance
        const parallaxY = window.scrollY * 0.2;
        videoRef.current.style.transform = `translateY(-${parallaxY}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-black overflow-hidden font-sans text-white">
      {/* Background Video with Mobile Correction (100svh) */}
      <div className="fixed inset-0 h-[100svh] w-full overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="h-[120%] w-full object-cover opacity-40"
          style={{ transform: 'translateY(0px)', willChange: 'transform' }}
        >
          <source src={bgVideo} type="video/mp4" />
        </video>
        {/* Cinematic Overlay - Gradient for Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/90" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 mx-auto max-w-md px-6 py-12 md:py-16">

        {/* Header Profile */}
        <ScrollReveal>
          <header className="flex flex-col items-center text-center">
            <div className="relative mb-6">
              <div className="h-32 w-32 overflow-hidden rounded-full border-[3px] border-gold/40 shadow-2xl shadow-gold/10">
                <img
                  src={headshot}
                  alt="Dr. Valente - Advogado"
                  className="h-full w-full object-cover"
                />
              </div>
              {/* Status Indicator */}
              <div className="absolute bottom-1 right-1 h-5 w-5 rounded-full bg-green-500 border-2 border-black" title="Online" />
            </div>

            <div className="flex items-center justify-center gap-3 mb-1">
              <h1 className="font-serif text-3xl font-bold tracking-tight text-white drop-shadow-md">
                Dr. Valente
              </h1>
              <button
                onClick={handleSaveContact}
                className="group rounded-full bg-white/10 p-2 transition-all hover:bg-gold hover:text-black"
                title="Salvar Contato na Agenda"
                aria-label="Salvar Contato"
              >
                <Download className="h-4 w-4" />
              </button>
            </div>

            <p className="text-sm font-bold text-[#FFF5E1] tracking-widest uppercase drop-shadow-[0_0_15px_rgba(255,165,0,0.8)]">
              Advogado Criminalista & Família
            </p>
            <p className="mt-1 text-xs text-gray-400 font-light">OAB/SP 123.456</p>

            <div className="mt-6 h-px w-24 bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
          </header>
        </ScrollReveal>

        {/* Emergency Call Action */}
        <ScrollReveal className="mt-8">
          <a
            href="tel:+5511999999999"
            className="group relative flex items-center gap-4 overflow-hidden rounded-xl border border-red-500/30 bg-red-950/40 px-5 py-4 backdrop-blur-sm transition-all duration-300 hover:border-red-500/60 hover:bg-red-900/40 hover:shadow-[0_0_30px_-10px_rgba(239,68,68,0.4)]"
            aria-label="Ligar para Plantão Urgente 24 horas"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-red-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-red-500/10 border border-red-500/20 group-hover:bg-red-500 group-hover:text-white transition-colors">
              <Siren className="h-6 w-6 text-red-500 group-hover:text-white" />
            </div>

            <div className="relative flex-1">
              <p className="font-sans text-sm font-bold uppercase tracking-widest text-red-400 group-hover:text-red-300">
                Plantão Urgente 24H
              </p>
              <p className="mt-0.5 text-xs text-gray-300">
                Atendimento imediato — Ligue agora
              </p>
            </div>
            <Phone className="relative h-5 w-5 text-red-500 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" />
          </a>
        </ScrollReveal>

        {/* Social Links Row */}
        <ScrollReveal className="mt-6">
          <div className="flex gap-3">
            <ContactButton
              href="https://wa.me/5511999999999"
              icon={MessageCircle}
              label="WhatsApp"
            />
            <ContactButton
              href="https://maps.google.com"
              icon={MapPin}
              label="Escritório"
            />
          </div>
        </ScrollReveal>

        {/* Practice Areas */}
        <section className="mt-12">
          <ScrollReveal>
            <h2 className="mb-6 flex items-center gap-3 font-serif text-lg font-bold text-white/90">
              <span className="h-px w-8 bg-gold/50"></span>
              Áreas de Atuação
              <span className="h-px flex-1 bg-white/10"></span>
            </h2>
          </ScrollReveal>

          <div className="space-y-4">
            {practiceAreas.map((area, i) => (
              <ScrollReveal key={area.title} delay={i + 1}>
                <ServiceCard
                  icon={area.icon}
                  title={area.title}
                  desc={area.desc}
                />
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Footer Address Card */}
        <ScrollReveal className="mt-16">
          <div className="flex flex-col items-center gap-6">
            <div className="rounded-xl border border-white/10 bg-[#10375C]/90 px-6 py-5 shadow-lg shadow-black/30 backdrop-blur-xl">
              <div className="flex flex-col items-center gap-2 text-center">
                <span className="font-serif text-sm font-bold text-[#F3C623]">Escritório em São Paulo</span>
                <div className="flex items-center justify-center gap-2 text-xs text-[#F4F6FF]/80">
                  <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                  Av. Paulista, 1.000 — Bela Vista, SP
                </div>
              </div>
            </div>

            <footer className="text-center">
              <p className="font-serif text-[10px] text-[#F4F6FF]/50 uppercase tracking-widest">
                © 2026 Valente Advocacia
              </p>
            </footer>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default Index;
