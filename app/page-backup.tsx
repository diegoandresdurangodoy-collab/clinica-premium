"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock3,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Phone,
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
  return (
    <main className="min-h-screen overflow-hidden bg-porcelain text-graphite">
      <header className="fixed left-1/2 top-3 z-50 w-[calc(100%-24px)] max-w-6xl -translate-x-1/2 rounded-[22px] border border-white/70 bg-white/75 px-3 py-3 shadow-soft backdrop-blur-2xl md:top-5 md:px-5">
        <nav className="flex items-center justify-between gap-3">
          <a href="#inicio" className="flex min-w-0 items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-graphite text-sm font-semibold text-white">
              DR
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold md:text-base">
                Clínica Dental Rendic
              </span>
              <span className="block text-xs text-slate-500">Antofagasta</span>
            </span>
          </a>

          <div className="hidden items-center gap-7 text-sm font-medium text-slate-600 lg:flex">
            <a href="#servicios" className="transition hover:text-graphite">
              Servicios
            </a>
            <a href="#experiencia" className="transition hover:text-graphite">
              Experiencia
            </a>
            <a href="#resenas" className="transition hover:text-graphite">
              Reseñas
            </a>
            <a href="#contacto" className="transition hover:text-graphite">
              Contacto
            </a>
          </div>

          <a
            href={whatsappHref}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-graphite px-4 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 transition hover:-translate-y-0.5 md:px-5"
            aria-label="Agendar por WhatsApp"
          >
            <MessageCircle className="h-4 w-4" />
            <span className="hidden sm:inline">Agendar</span>
          </a>
        </nav>
      </header>

      <section
        id="inicio"
        className="relative flex min-h-[100svh] items-end bg-graphite px-4 pb-8 pt-28 text-white sm:px-6 lg:px-8"
      >
        <Image
          src="/assets/clinic-hero.png"
          alt="Interior moderno de una clinica dental"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,16,24,0.92),rgba(6,16,24,0.72)_42%,rgba(6,16,24,0.12)),linear-gradient(0deg,rgba(6,16,24,0.74),rgba(6,16,24,0)_52%)]" />

        <div className="relative mx-auto grid w-full max-w-6xl items-end gap-8 lg:grid-cols-[1fr_360px]">
          <motion.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white/85 backdrop-blur-xl">
              <Star className="h-4 w-4 fill-champagne text-champagne" />
              4,9 en Google con 48 reseñas
            </div>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[0.95] sm:text-6xl lg:text-8xl">
              Tu sonrisa merece una atención extraordinaria.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/78 sm:text-xl">
              Atención dental premium en Antofagasta, pensada para personas que
              quieren sentirse escuchadas, entender su tratamiento y salir con
              confianza desde la primera visita.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappHref} className="button-primary">
                Reservar por WhatsApp
                <ArrowRight className="h-5 w-5" />
              </a>
              <a href={phoneHref} className="button-glass">
                <Phone className="h-5 w-5" />
                {phoneDisplay}
              </a>
            </div>
          </motion.div>

          <motion.aside
            initial={false}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="rounded-[28px] border border-white/20 bg-white/16 p-5 shadow-2xl shadow-black/20 backdrop-blur-2xl sm:p-6"
          >
            <div className="grid gap-4">
              <InfoRow
                icon={Clock3}
                label="Horario"
                value="Abierto, cierra a las 8 p. m."
              />
              <InfoRow
                icon={MapPin}
                label="Dirección"
                value="Av. Antonio Rendic 3718"
              />
              <InfoRow
                icon={CalendarCheck}
                label="Agenda rápida"
                value="Respuesta por telefono o WhatsApp"
              />
            </div>
          </motion.aside>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-10 grid w-[calc(100%-32px)] max-w-6xl gap-px overflow-hidden rounded-[28px] bg-slate-200 shadow-glow sm:grid-cols-3">
        {[
          ["48", "reseñas de pacientes"],
          ["4,9", "calificación promedio"],
          ["+ humano", "trato claro, amable y rápido"]
        ].map(([value, label]) => (
          <div key={label} className="bg-white p-6 md:p-8">
            <strong className="block text-3xl font-semibold">
              {value}
            </strong>
            <span className="mt-2 block text-sm leading-6 text-slate-500">
              {label}
            </span>
          </div>
        ))}
      </section>

      <AnimatedSection
        id="servicios"
        className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-28"
      >
        <div>
          <p className="section-kicker">Odontología con sentido</p>
          <h2 className="section-title">
            Menos incertidumbre. Más tranquilidad en cada decisión.
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Una experiencia dental debe sentirse segura antes, durante y
            después del tratamiento. Por eso la conversión empieza con
            confianza: claridad, cercania y una agenda facil.
          </p>
        </div>

        <div className="grid gap-4">
          {services.map((service) => (
            <article
              key={service.title}
              className="group rounded-[28px] border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-glow"
            >
              <service.icon className="h-8 w-8 text-ocean" />
              <h3 className="mt-5 text-2xl font-semibold">
                {service.title}
              </h3>
              <p className="mt-3 leading-7 text-slate-600">{service.text}</p>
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
              src="/assets/clinic-hero.png"
              alt="Clínica dental moderna en Antofagasta"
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
        className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
      >
        <div className="max-w-3xl">
          <p className="section-kicker">Prueba social</p>
          <h2 className="section-title">
            La confianza se siente antes de entrar al box.
          </h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {reviews.map((review) => (
            <article
              key={review.name}
              className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-soft"
            >
              <div className="flex gap-1 text-champagne">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-5 min-h-24 text-lg leading-8 text-slate-700">
                “{review.text}”
              </p>
              <strong className="mt-6 block text-sm text-slate-500">
                {review.name}
              </strong>
            </article>
          ))}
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
