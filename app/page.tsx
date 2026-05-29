"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  ShieldCheck,
  Sparkles,
  Star
} from "lucide-react";

const phoneDisplay = "+56 9 9485 9918";
const phoneHref = "tel:+56994859918";
const whatsappHref =
  "https://wa.me/56994859918?text=Hola%2C%20quiero%20agendar%20una%20hora%20en%20la%20clinica%20dental.";
const mapsHref =
  "https://www.google.com/maps/search/?api=1&query=Av.%20Antonio%20Rendic%203718%2C%20Antofagasta";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 }
};

const services = [
  {
    icon: ShieldCheck,
    title: "Evaluación clara",
    text: "Diagnóstico explicado paso a paso para que sepas qué ocurre, qué opciones tienes y cuánto avanzar."
  },
  {
    icon: HeartHandshake,
    title: "Odontología familiar",
    text: "Atención amable para adultos y niños, con un ritmo tranquilo y sin presiones innecesarias."
  },
  {
    icon: Sparkles,
    title: "Sonrisa y bienestar",
    text: "Tratamientos restauradores y preventivos enfocados en función, estética y confianza diaria."
  }
];

const reviews = [
  {
    name: "Maria Angelica Galvez",
    text: "Excelente atención, muy amables y muy buen servicio."
  },
  {
    name: "Sebastian Camilo Moya",
    text: "Muy buen servicio, todo claro y rápido."
  },
  {
    name: "Jeannie Lopez",
    text: "Excelente atención, muy conforme con todo."
  }
];

export default function Home() {
  const testimonialsRef = useRef<HTMLDivElement>(null);

  const scrollTestimonials = (direction: number) => {
    testimonialsRef.current?.scrollBy({
      left: direction * 320,
      behavior: "smooth"
    });
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f6f3ee] text-slate-950">
      <header className="fixed left-1/2 top-4 z-50 w-[calc(100%-24px)] max-w-6xl -translate-x-1/2">
        <nav className="flex items-center justify-between gap-3 rounded-[28px] border border-white/20 bg-[#080b10]/82 px-3 py-3 shadow-[0_24px_90px_-34px_rgba(2,6,23,0.95),inset_0_1px_0_rgba(255,255,255,0.18)] ring-1 ring-black/20 backdrop-blur-2xl md:px-4">
          <a href="#inicio" className="flex min-w-0 items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#fffaf5] via-[#f6f0eb] to-[#d6b68c] text-sm font-semibold text-slate-950 shadow-[0_14px_44px_-22px_rgba(255,255,255,0.95)]">
              DR
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold text-white md:text-base">
                Clínica Dental Rendic
              </span>
              <span className="block text-[10px] uppercase text-white/55">Antofagasta</span>
            </span>
          </a>

          <div className="hidden items-center gap-1 text-sm font-medium text-white/65 lg:flex">
            <a
              href="#servicios"
              className="rounded-full px-3 py-2 transition-all duration-200 hover:bg-white/8 hover:text-white"
            >
              Servicios
            </a>
            <a
              href="#experiencia"
              className="rounded-full px-3 py-2 transition-all duration-200 hover:bg-white/8 hover:text-white"
            >
              Agendas
            </a>
            <a
              href="#resenas"
              className="rounded-full px-3 py-2 transition-all duration-200 hover:bg-white/8 hover:text-white"
            >
              Reseñas
            </a>
            <a
              href="#contacto"
              className="rounded-full px-3 py-2 transition-all duration-200 hover:bg-white/8 hover:text-white"
            >
              Contacto
            </a>
          </div>

          <a
            href={whatsappHref}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#fffaf5] via-white to-[#e9d6be] px-4 text-sm font-semibold text-slate-950 shadow-[0_20px_60px_-26px_rgba(255,255,255,0.88)] transition hover:-translate-y-0.5 md:h-11 md:px-5"
            aria-label="Agendar por WhatsApp"
          >
            <MessageCircle className="h-4 w-4" />
            <span className="hidden sm:inline">Agendar</span>
          </a>
        </nav>
      </header>

      <section
        id="inicio"
        className="relative isolate overflow-hidden bg-[#07090d] px-4 pb-16 pt-28 text-white sm:px-6 lg:px-8 lg:pb-24 lg:pt-32"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_18%,rgba(244,226,195,0.18),transparent_26%),radial-gradient(circle_at_82%_12%,rgba(255,255,255,0.12),transparent_24%),linear-gradient(135deg,#07090d_0%,#10151d_48%,#050609_100%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />

        <div className="relative mx-auto max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
            <motion.div
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="max-w-3xl"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#f6cf78]/25 bg-[#f6cf78]/10 px-3 py-2 text-[10px] font-medium uppercase text-[#f8ebdd] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl">
                <Star className="h-3.5 w-3.5 fill-[#f8ebdd] text-[#f8ebdd]" />
                Clínica premium en Antofagasta
              </div>

              <h1 className="mt-7 text-[clamp(3.05rem,7.2vw,5.9rem)] font-semibold leading-[0.92] text-white">
                Sonrisas con la calma de una clínica VIP.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
                Atención dental VIP con estética impecable, comunicación clara y una experiencia humana de primera clase. Cada visita nace con confianza, silencio elegante y cuidado personal.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={whatsappHref} className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#f8f4ef] via-white to-[#e7d4bd] px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_20px_60px_-24px_rgba(255,255,255,0.72)] transition hover:-translate-y-0.5">
                  Reservar por WhatsApp
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a href={phoneHref} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xl transition hover:bg-white/10">
                  <Phone className="h-4 w-4" />
                  {phoneDisplay}
                </a>
              </div>

              <div className="mt-8 hidden gap-3 text-left sm:grid sm:grid-cols-3">
                {[
                  ["48", "reseñas verificadas"],
                  ["4,9/5", "satisfacción promedio"],
                  ["15 min", "respuesta de agenda"]
                ].map(([value, label]) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-white/7 px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl">
                    <p className="text-2xl font-semibold text-white">{value}</p>
                    <p className="mt-1 text-xs uppercase text-white/55">{label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={false}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative"
            >
              <div className="absolute -inset-5 rounded-[44px] bg-gradient-to-br from-white/18 via-[#d7b57b]/16 to-cyan-300/10 blur-2xl" />
              <div className="relative overflow-hidden rounded-[38px] border border-white/18 bg-white/10 p-2 shadow-[0_36px_140px_-42px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.08)] backdrop-blur-2xl">
                <div className="relative h-[420px] overflow-hidden rounded-[30px] bg-slate-900 sm:h-[520px] lg:h-[610px]">
                

                <Image
                  src="/assets/public/hola.png"
                  alt="Interior moderno de una clínica dental"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 52vw"
                  className="object-cover"
                  quality={92}
                />

                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,6,10,0.04),rgba(3,6,10,0.36)),linear-gradient(90deg,rgba(3,6,10,0.16),transparent_45%)]" />
                </div>

                <div className="absolute left-4 right-4 top-4 z-20 flex items-center justify-between rounded-full border border-white/10 bg-black/35 px-3 py-2 backdrop-blur-xl">
                  <div>
                    <p className="text-[10px] uppercase text-[#f6cf78]">VIP clínica</p>
                    <p className="mt-1 text-sm font-semibold text-white">Ambiente curado</p>
                  </div>
                  <span className="rounded-full bg-[#f6cf78]/20 px-2.5 py-1 text-[9px] font-bold uppercase text-[#fff7ef]">
                    Premium
                  </span>
                </div>

                <div className="absolute inset-x-4 bottom-4 z-20 rounded-[26px] border border-white/10 bg-black/42 p-4 backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[10px] uppercase text-white/55">Consulta exclusiva</p>
                      <p className="mt-2 text-xl font-semibold text-white">Agenda premium</p>
                    </div>
                    <span className="rounded-full bg-emerald-400/15 px-2.5 py-1 text-[9px] font-semibold uppercase text-emerald-200">
                      Disponible
                    </span>
                  </div>

                  <div className="mt-4 space-y-2">
                    <InfoRow
                      icon={Clock3}
                      label="Horario"
                      value="Lunes a sábado • 9:00 a 20:00"
                    />
                    <InfoRow
                      icon={MapPin}
                      label="Ubicación"
                      value="Av. Antonio Rendic 3718, Antofagasta"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-10 grid w-[calc(100%-32px)] max-w-6xl gap-px overflow-hidden rounded-[30px] border border-white/10 bg-[#05070a]/90 shadow-[0_24px_120px_-44px_rgba(255,255,255,0.55)] backdrop-blur-xl sm:grid-cols-3">
        {[
          ["48", "reseñas de pacientes"],
          ["4,9", "calificación promedio"],
          ["+ humano", "trato claro, amable y rápido"]
        ].map(([value, label]) => (
          <div key={label} className="bg-[#03060a]/80 p-6 md:p-8">
            <strong className="block text-3xl font-semibold text-white">
              {value}
            </strong>
            <span className="mt-2 block text-sm leading-6 text-white/60">
              {label}
            </span>
          </div>
        ))}
      </section>

      <AnimatedSection
        id="servicios"
        className="luxury-surface mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-28"
      >
        <div>
          <p className="section-kicker">Odontología con sentido</p>
          <h2 className="section-title text-white">
            Menos incertidumbre. Más tranquilidad en cada decisión.
          </h2>
          <p className="mt-5 text-lg leading-8 text-white/70">
            Una experiencia dental debe sentirse segura antes, durante y
            después del tratamiento. Por eso la conversión empieza con
            confianza: claridad, cercania y una agenda facil.
          </p>
        </div>

        <div className="grid gap-4">
          {services.map((service) => (
            <article
              key={service.title}
              className="group rounded-[28px] border border-white/10 bg-[#05070a] p-6 shadow-[0_20px_80px_-40px_rgba(255,255,255,0.65)] transition hover:-translate-y-1 hover:border-[#f6cf78]/40"
            >
              <service.icon className="h-8 w-8 text-[#f6cf78]" />
              <h3 className="mt-5 text-2xl font-semibold text-white">
                {service.title}
              </h3>
              <p className="mt-3 leading-7 text-white/70">{service.text}</p>
            </article>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection
        id="experiencia"
        className="bg-white px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative min-h-[420px] overflow-hidden rounded-[36px] bg-slate-100 shadow-soft">
            <Image
              src="/assets/public/hola.png"
              alt="Interior premium de clínica dental"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            
            <div className="absolute inset-x-5 bottom-5 rounded-[24px] border border-white/50 bg-white/72 p-5 backdrop-blur-2xl">
              <p className="text-sm font-semibold text-slate-500">
                Experiencia del paciente
              </p>
              <p className="mt-1 text-xl font-semibold">
                Un ambiente sereno para preguntar, decidir y avanzar.
              </p>
            </div>
          </div>

          <div>
            <p className="section-kicker">Diseno emocional</p>
            <h2 className="section-title">
              Para quienes postergan el dentista porque quieren sentirse en
              buenas manos.
            </h2>
            <div className="mt-7 grid gap-4">
              {[
                "Explicaciones simples, sin tecnicismos innecesarios.",
                "Atención amable, rápida y muy bien evaluada.",
                "Ubicación clara en Av. Antonio Rendic 3718, Antofagasta."
              ].map((item) => (
                <div key={item} className="flex gap-3 text-slate-700">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-coral" />
                  <span className="leading-7">{item}</span>
                </div>
              ))}
            </div>
            <a href={whatsappHref} className="button-dark mt-8">
              Quiero agendar mi evaluación
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection
        id="resenas"
        className="luxury-surface-soft mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
      >
        <div className="relative overflow-hidden rounded-[34px] border border-white/10 bg-[#04070b]/85 px-5 py-6 shadow-[0_30px_140px_-55px_rgba(255,255,255,0.4)] sm:px-6 lg:px-8 lg:py-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.14),transparent_18%),radial-gradient(circle_at_bottom,rgba(14,116,144,0.16),transparent_28%)]" />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="section-kicker text-champagne">Prueba social</p>
              <h2 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">
                Reseñas con el refinamiento de una clínica boutique.
              </h2>
              <p className="mt-4 text-base leading-7 text-white/60 sm:text-lg">
                Cada experiencia se presenta con un trato cálido, claridad y elegancia, pensado para que la confianza se sienta desde el primer contacto.
              </p>
            </div>

            <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium uppercase text-white/70 backdrop-blur-xl">
              4,9/5 valoración promedio
            </div>
          </div>

          <div className="relative mt-8 flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTestimonials(-1)}
              aria-label="Testimonials anteriores"
              className="hidden rounded-full border border-white/10 bg-white/5 p-2 text-white/80 transition hover:bg-white/10 md:grid"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div
              ref={testimonialsRef}
              className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-3"
            >
              {reviews.map((review, index) => (
                <motion.article
                  key={review.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
                  whileHover={{ y: -8, scale: 1.01 }}
                  className="group relative min-w-[280px] snap-start overflow-hidden rounded-[30px] border border-[#f6cf78]/25 bg-white/7 p-6 shadow-[0_20px_80px_-42px_rgba(255,255,255,0.55)] backdrop-blur-xl transition-all duration-300 hover:border-[#f6cf78]/50 hover:bg-white/12 hover:shadow-[0_30px_120px_-44px_rgba(255,255,255,0.7)] md:min-w-0"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.18),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.08),transparent_42%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="relative z-10">
                    <div className="flex items-start justify-between gap-4">
                      <div className="grid h-10 w-10 place-items-center rounded-full border border-[#f6cf78]/30 bg-[#f6cf78]/10 text-[#f6cf78]">
                        <Quote className="h-5 w-5" />
                      </div>
                      <span className="rounded-full border border-[#f6cf78]/25 bg-[#f6cf78]/10 px-2.5 py-1 text-[9px] font-semibold uppercase text-[#f6cf78]">
                        Premium
                      </span>
                    </div>

                    <div className="mt-5 flex gap-1 text-[#f6cf78]">
                      {Array.from({ length: 5 }).map((_, starIndex) => (
                        <Star key={starIndex} className="h-4 w-4 fill-current" />
                      ))}
                    </div>

                    <p className="mt-5 min-h-24 text-base leading-8 text-white/78 sm:text-lg">
                      “{review.text}”
                    </p>

                    <div className="mt-6 border-t border-white/10 pt-4">
                      <p className="text-sm font-semibold text-white">{review.name}</p>
                      <p className="mt-1 text-xs uppercase text-white/45">
                        Paciente verificado
                      </p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollTestimonials(1)}
              aria-label="Testimonials siguientes"
              className="hidden rounded-full border border-white/10 bg-white/5 p-2 text-white/80 transition hover:bg-white/10 md:grid"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </AnimatedSection>

      <section
        id="contacto"
        className="relative overflow-hidden bg-graphite px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-28"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(229,111,93,0.32),transparent_26%),radial-gradient(circle_at_18%_82%,rgba(14,116,144,0.42),transparent_28%)]" />
        <AnimatedSection className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_420px]">
          <div>
            <p className="section-kicker text-champagne">Agenda hoy</p>
            <h2 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              Tu próxima visita puede partir con un mensaje.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/72">
              Escríbenos por WhatsApp, llama directamente o abre la ruta en
              Google Maps. El objetivo es simple: que llegues con claridad y
              sin vueltas.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappHref} className="button-primary">
                Escribir por WhatsApp
                <MessageCircle className="h-5 w-5" />
              </a>
              <a href={mapsHref} target="_blank" rel="noreferrer" className="button-glass">
                <MapPin className="h-5 w-5" />
                Abrir mapa
              </a>
            </div>
          </div>

          <div className="rounded-[30px] border border-white/12 bg-white/10 p-6 backdrop-blur-2xl">
            <ContactItem label="Dirección" value="Av. Antonio Rendic 3718, 1240000 Antofagasta" />
            <ContactItem label="Teléfono" value={phoneDisplay} href={phoneHref} />
            <ContactItem label="Horario informado" value="Abierto, cierra a las 8 p. m." />
            <ContactItem label="Codigo Plus" value="9J76+2G Antofagasta" />
          </div>
        </AnimatedSection>
      </section>

      <footer className="flex flex-col gap-2 bg-[#070c12] px-4 py-8 text-sm text-white/56 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <span>Clínica Dental Rendic, Antofagasta</span>
        <a href={phoneHref} className="font-medium text-white/80">
          {phoneDisplay}
        </a>
      </footer>

      <a
        href={whatsappHref}
        aria-label="WhatsApp flotante"
        className="fixed bottom-5 right-5 z-50 grid h-16 w-16 place-items-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-emerald-900/30 transition hover:-translate-y-1"
      >
        <MessageCircle className="h-8 w-8" />
      </a>
    </main>
  );
}

function AnimatedSection({
  children,
  className,
  id
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <motion.section
      id={id}
      initial={false}
      whileInView="visible"
      viewport={{ once: true, margin: "-120px" }}
      variants={fadeUp}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value
}: {
  icon: typeof Clock3;
  label: string;
  value: string;
}) {
  return (
    <div className="flex gap-3 rounded-2xl bg-white/12 p-4">
      <Icon className="mt-1 h-5 w-5 shrink-0 text-champagne" />
      <div>
        <span className="text-xs font-semibold uppercase text-white/55">
          {label}
        </span>
        <p className="mt-1 text-sm font-semibold leading-6 text-white">
          {value}
        </p>
      </div>
    </div>
  );
}

function ContactItem({
  label,
  value,
  href
}: {
  label: string;
  value: string;
  href?: string;
}) {
  const content = href ? (
    <a href={href} className="transition hover:text-champagne">
      {value}
    </a>
  ) : (
    value
  );

  return (
    <div className="border-b border-white/10 py-5 first:pt-0 last:border-b-0 last:pb-0">
      <dt className="text-xs font-semibold uppercase text-white/45">{label}</dt>
      <dd className="mt-2 text-lg font-semibold leading-7">{content}</dd>
    </div>
  );
}
