"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  Mail,
  Lock,
  Ticket,
  Users,
  Languages,
  ShoppingCart,
  Headphones,
  Eye,
  Waves,
} from "lucide-react";


function Button({ className = "", children, ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center font-medium transition ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

function Card({ className = "", children }) {
  return <div className={className}>{children}</div>;
}

function CardContent({ className = "", children }) {
  return <div className={className}>{children}</div>;
}

const GOOGLE_GUESTLIST_FORM = "TU_LINK_GOOGLE_FORM_AQUI";
const MERCADOPAGO_GENERAL = "TU_LINK_MERCADOPAGO_GENERAL";
const MERCADOPAGO_TABLE = "TU_LINK_MERCADOPAGO_MESA";
const MERCADOPAGO_PRIVATE = "TU_LINK_MERCADOPAGO_PRIVADO";

const events = [
  {
    date: "12 FEB 2026",
    title: "GROOVA 001",
    line: "Domus Latros · Vilches · Manuma · Uriz",
    location: "Puerto Escondido, Oaxaca",
    access: "Limited access",
  },
  {
    date: "19 FEB 2026",
    title: "GROOVA 002",
    line: "Scheiker · Josefo · Manuma · Vilches",
    location: "Puerto Escondido, Oaxaca",
    access: "Tables available",
  },
  {
    date: "19 MAR 2026",
    title: "GROOVA 003",
    line: "Tots · Vilches · Manuma · Special Guest",
    location: "Puerto Escondido, Oaxaca",
    access: "Guestlist open",
  },
];

const access = [
  { title: "General Access", detail: "Limited ticket release", price: "$450 MXN" },
  { title: "Private Table", detail: "Reserved zone · bottle service", price: "From $6,500 MXN" },
  { title: "Private Experience", detail: "Curated access for selected guests", price: "On request" },
];

const principles = [
  "Precise sound",
  "Balanced energy",
  "Controlled atmosphere",
  "Natural human flow",
  "Connection between music and space",
];

const musicImages = [
  "/images/groova-music-01.png",
  "/images/groova-music-02.jpg",
  "/images/groova-music-01.png",
];

export default function GroovaFinalWebsite() {
  const [guestType, setGuestType] = useState("Guestlist");
  const [language, setLanguage] = useState("EN");
  const [cursorDown, setCursorDown] = useState(false);
  const [cursorPosition, setCursorPosition] = useState({ x: -100, y: -100 });

  const t = {
    EN: {
      about: "ABOUT",
      music: "MUSIC",
      events: "EVENTS",
      news: "NEWS",
      shop: "SHOP",
      contact: "CONTACT",
      tickets: "BUY TICKETS",
      location: "Puerto Escondido · Oaxaca · México",
      hero: "Conscious underground experiences shaped through sound, atmosphere and human intelligence.",
      heroCopy:
        "Groova is a private laboratory built around atmosphere, sound precision and elevated human connection. Every encounter is designed to create awareness through architecture, groove, movement and spatial energy — transforming nightlife into a controlled cultural experience.",
      enter: "Enter the frequency",
      selected: "Selected encounters",
      aboutLabel: "01 · About",
      aboutTitle: "A private laboratory for atmosphere, sound and human connection.",
      aboutCopy:
        "Groova exists to create with awareness. Every gathering is designed around the invisible architecture of a room: the temperature of the crowd, the direction of the sound, the rhythm of movement, the light, the silence between tracks and the way people inhabit space. Nothing is forced. Nothing is random.",
      aboutSecond:
        "The objective is not to impress. The objective is to make people more present — to make the place feel alive, intelligent and impossible to repeat in the same way twice.",
      musicTitle: "Sound as a state of presence.",
      musicCopy:
        "The musical direction moves through deep minimal house, hypnotic grooves and refined underground textures. Music is selected to hold the room, not dominate it — to create tension, release and continuity without breaking the human flow.",
      musicNote: "Music is not background. It is the nervous system of the experience.",
      atmosphereTitle: "The rules are simple. The execution is not.",
      states: "Groova does not follow trends. It studies energy and designs states of mind.",
      beyondTitle: "Beyond the party, there is memory.",
      beyondCopy:
        "People do not only remember who played. They remember how the room felt, who they met, what changed in their body, what stayed in their mind. Groova is built for that moment — the subtle point where music becomes identity.",
      eventsTitle: "Selected encounters.",
      newsTitle: "Signals from the frequency.",
      newsCopy:
        "Recordings, visual drops, aftermovies, private announcements and cultural notes from the GROOVA universe.",
      shopTitle: "Objects from the atmosphere.",
      shopCopy:
        "Future merchandise, private drops, tickets, table access and curated pieces connected to the community.",
      paymentTitle: "Private access in less than a minute.",
      paymentCopy:
        "A quiet payment flow designed to feel direct, fast and intuitive. Select the experience, complete payment and receive access confirmation.",
      accessTitle: "Access is limited by design.",
      accessCopy:
        "Tickets, private tables and elevated experiences are released in controlled quantities. Guestlist requests are reviewed manually to preserve the atmosphere.",
      guestlistTitle: "Request access to the next frequency.",
      formButton: "Open Guestlist Form",
      guestlistNote: "Every request is automatically organized in a private Google Sheet for admin review.",
      contactTitle: "Contact & Access",
      contactCopy: "For collaborations, tables, artists, press and private access requests.",
      privateCommunity: "Private community",
      privateCommunityCopy: "A selective circle built around sound, taste, presence and mutual respect.",
      qrTickets: "QR tickets",
      qrTicketsCopy: "Digital access and private validation for future releases.",
      join: "Join the frequency",
      joinCopy: "Groova is not an event. It is access to a different state of atmosphere.",
    },
    ES: {
      about: "ABOUT",
      music: "MUSIC",
      events: "EVENTS",
      news: "NEWS",
      shop: "SHOP",
      contact: "CONTACT",
      tickets: "BUY TICKETS",
      location: "Puerto Escondido · Oaxaca · México",
      hero: "Experiencias underground conscientes diseñadas a través del sonido, la atmósfera y la inteligencia humana.",
      heroCopy:
        "Groova es un laboratorio privado construido alrededor de atmósfera, precisión sonora y conexión humana elevada. Cada encuentro está diseñado para crear conciencia a través de arquitectura, groove, movimiento y energía espacial — transformando la vida nocturna en una experiencia cultural controlada.",
      enter: "Entrar a la frecuencia",
      selected: "Encuentros seleccionados",
      aboutLabel: "01 · About",
      aboutTitle: "Un laboratorio privado de atmósfera, sonido y conexión humana.",
      aboutCopy:
        "Groova existe para crear con conciencia. Cada encuentro está diseñado alrededor de la arquitectura invisible de un espacio: la temperatura de la gente, la dirección del sonido, el ritmo del movimiento, la luz, el silencio entre tracks y la manera en que las personas habitan el lugar. Nada es forzado. Nada es aleatorio.",
      aboutSecond:
        "El objetivo no es impresionar. El objetivo es hacer que las personas estén más presentes — que el lugar se sienta vivo, inteligente e imposible de repetir de la misma forma dos veces.",
      musicTitle: "El sonido como estado de presencia.",
      musicCopy:
        "La dirección musical se mueve entre minimal house profundo, grooves hipnóticos y texturas underground refinadas. La música se selecciona para sostener el cuarto, no para dominarlo — para crear tensión, liberación y continuidad sin romper el flujo humano.",
      musicNote: "La música no es fondo. Es el sistema nervioso de la experiencia.",
      atmosphereTitle: "Las reglas son simples. La ejecución no.",
      states: "Groova no sigue tendencias. Estudia la energía y diseña estados de ánimo.",
      beyondTitle: "Más allá de la fiesta, existe la memoria.",
      beyondCopy:
        "Las personas no solo recuerdan quién tocó. Recuerdan cómo se sintió el espacio, a quién conocieron, qué cambió en su cuerpo y qué permaneció en su mente. Groova existe para ese punto sutil donde la música se convierte en identidad.",
      eventsTitle: "Encuentros seleccionados.",
      newsTitle: "Señales desde la frecuencia.",
      newsCopy:
        "Grabaciones, visuales, aftermovies, anuncios privados y notas culturales del universo GROOVA.",
      shopTitle: "Objetos de la atmósfera.",
      shopCopy:
        "Merch futuro, drops privados, tickets, acceso a mesas y piezas curadas conectadas con la comunidad.",
      paymentTitle: "Acceso privado en menos de un minuto.",
      paymentCopy:
        "Un flujo de pago silencioso, directo e intuitivo. Selecciona la experiencia, completa el pago y recibe confirmación de acceso.",
      accessTitle: "El acceso es limitado por diseño.",
      accessCopy:
        "Los tickets, mesas privadas y experiencias elevadas se liberan en cantidades controladas. Las solicitudes de guestlist se revisan manualmente para preservar la atmósfera.",
      guestlistTitle: "Solicita acceso a la próxima frecuencia.",
      formButton: "Abrir formulario Guestlist",
      guestlistNote: "Cada solicitud se ordena automáticamente en un Google Sheet privado para revisión administrativa.",
      contactTitle: "Contacto & Acceso",
      contactCopy: "Colaboraciones, mesas, artistas, prensa y solicitudes privadas.",
      privateCommunity: "Comunidad privada",
      privateCommunityCopy: "Un círculo selectivo construido alrededor del sonido, el gusto, la presencia y el respeto mutuo.",
      qrTickets: "Tickets QR",
      qrTicketsCopy: "Acceso digital y validación privada para futuras ediciones.",
      join: "Únete a la frecuencia",
      joinCopy: "Groova no es un evento. Es acceso a otro estado de atmósfera.",
    },
  }[language];

  const accessCopy = useMemo(() => {
    if (language === "ES") {
      if (guestType === "Guestlist") return "Aprobación manual. No hay entrada automática.";
      if (guestType === "Press") return "Para documentación cultural, media y cobertura visual.";
      return "Para artistas, invitados cercanos y miembros seleccionados.";
    }
    if (guestType === "Guestlist") return "Manual approval. No automatic entry.";
    if (guestType === "Press") return "For cultural documentation, media and visual coverage.";
    return "For artists, close guests and selected members.";
  }, [guestType, language]);

  const scrollToSection = (id) => (event) => {
    event.preventDefault();
    const section = document.querySelector(id);
    section?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const navItems = [
    [t.about, "#about"],
    [t.music, "#music"],
    [t.events, "#events"],
    [t.news, "#news"],
    [t.shop, "#shop"],
    [t.contact, "#contact"],
  ];

  return (
    <div
      className="min-h-screen cursor-none overflow-hidden bg-[#030303] text-neutral-100 selection:bg-[#ff5a00] selection:text-black"
      onMouseMove={(event) => setCursorPosition({ x: event.clientX, y: event.clientY })}
      onMouseDown={() => setCursorDown(true)}
      onMouseUp={() => setCursorDown(false)}
      onMouseLeave={() => setCursorPosition({ x: -100, y: -100 })}
    >
      <motion.div
        className={`pointer-events-none fixed z-[9999] hidden h-7 w-7 rounded-full border border-[#ff5a00] backdrop-blur-sm md:block ${cursorDown ? "bg-[#ff5a00]" : "bg-transparent"}`}
        animate={{
          x: cursorPosition.x - 14,
          y: cursorPosition.y - 14,
          scale: cursorDown ? 0.82 : 1,
        }}
        transition={{ type: "spring", stiffness: 600, damping: 38, mass: 0.3 }}
      />

      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(255,90,0,0.08),transparent_30%),radial-gradient(circle_at_85%_85%,rgba(255,90,0,0.05),transparent_28%)]" />
        <div className="absolute inset-0 opacity-[0.045] bg-[linear-gradient(rgba(255,255,255,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.4)_1px,transparent_1px)] bg-[size:82px_82px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0,rgba(0,0,0,0.88)_72%)]" />
      </div>

      <header className="sticky top-0 z-50 mx-auto flex max-w-7xl items-center justify-between bg-[#030303]/70 px-6 py-5 backdrop-blur-xl md:px-8">
        <a href="#top" onClick={scrollToSection("#top")} className="flex items-center gap-4">
          <div className="relative h-10 w-[72px]">
            <div className="absolute left-0 top-1 h-8 w-8 rounded-full border-[5px] border-[#ff5a00] shadow-[0_0_28px_rgba(255,90,0,0.5)]" />
            <div className="absolute right-0 top-1 h-8 w-8 rounded-full bg-[#ff5a00] shadow-[0_0_34px_rgba(255,90,0,0.55)]" />
          </div>
          <div className="hidden sm:block">
            <p className="text-lg font-medium tracking-[0.38em]">GROOVA</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.28em] text-neutral-600">Private Minimal Experiences</p>
          </div>
        </a>

        <nav className="hidden items-center gap-7 text-[11px] uppercase tracking-[0.22em] text-neutral-500 md:flex">
          {navItems.map(([label, href]) => (
            <a key={href} href={href} onClick={scrollToSection(href)} className="transition hover:text-[#ff5a00]">
              {label}
            </a>
          ))}
          <a href="#access" onClick={scrollToSection("#access")} className="text-neutral-200 transition hover:text-[#ff5a00]">
            {t.tickets}
          </a>
        </nav>

        <div className="flex items-center gap-5">
          <button
            onClick={() => setLanguage(language === "EN" ? "ES" : "EN")}
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-neutral-500 transition hover:text-[#ff5a00]"
          >
            <Languages className="h-3.5 w-3.5" /> ES | EN
          </button>
          <a href="#shop" onClick={scrollToSection("#shop")} aria-label="Open shop" className="text-neutral-400 transition hover:text-[#ff5a00]">
            <ShoppingCart className="h-4 w-4" />
          </a>
        </div>
      </header>

      <main id="top" className="relative z-10">
        <section className="mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-center px-6 py-20 md:px-8">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
            <div className="mb-14 flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-neutral-600">
              <Lock className="h-3 w-3 text-[#ff5a00]" /> {t.location}
            </div>

            <div className="relative mb-16 h-[130px] w-[300px] md:h-[180px] md:w-[420px]">
              <div className="absolute left-0 top-0 h-[130px] w-[130px] rounded-full border-[14px] border-[#ff5a00] shadow-[0_0_90px_rgba(255,90,0,0.42)] md:h-[180px] md:w-[180px] md:border-[18px]" />
              <div className="absolute right-0 top-0 h-[130px] w-[130px] rounded-full bg-[#ff5a00] shadow-[0_0_110px_rgba(255,90,0,0.48)] md:h-[180px] md:w-[180px]" />
            </div>

            <h1 className="max-w-5xl text-5xl font-medium leading-[0.98] tracking-[-0.05em] text-neutral-100 md:text-7xl lg:text-[7.5rem]">
              {t.hero}
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-neutral-500 md:text-lg">
              {t.heroCopy}
            </p>

            <div className="mt-14 flex flex-wrap items-center gap-8">
              <a href="#about" onClick={scrollToSection("#about")} className="group inline-flex items-center gap-3 text-sm uppercase tracking-[0.24em] text-neutral-200">
                {t.enter}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:text-[#ff5a00]" />
              </a>
              <a href="#events" onClick={scrollToSection("#events")} className="text-sm uppercase tracking-[0.24em] text-neutral-600 transition hover:text-[#ff5a00]">
                {t.selected}
              </a>
            </div>
          </motion.div>
        </section>

        <section id="about" className="mx-auto max-w-7xl scroll-mt-28 px-6 py-28 md:px-8">
          <div className="grid gap-16 md:grid-cols-[0.8fr_1.2fr]">
            <div className="text-[11px] uppercase tracking-[0.3em] text-[#ff5a00]">{t.aboutLabel}</div>
            <div>
              <h2 className="max-w-4xl text-4xl font-medium leading-[1.08] tracking-[-0.04em] md:text-6xl">
                {t.aboutTitle}
              </h2>
              <p className="mt-10 max-w-3xl text-lg leading-8 text-neutral-500">{t.aboutCopy}</p>
              <p className="mt-8 max-w-3xl text-lg leading-8 text-neutral-500">{t.aboutSecond}</p>
            </div>
          </div>
        </section>

        <section id="music" className="mx-auto max-w-7xl scroll-mt-28 px-6 py-28 md:px-8">
          <div className="mb-20 grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#ff5a00]">02 · Music</p>
              <h2 className="mt-6 text-4xl font-medium tracking-[-0.04em] md:text-6xl">{t.musicTitle}</h2>
            </div>
            <div>
              <p className="max-w-2xl text-lg leading-8 text-neutral-500">{t.musicCopy}</p>
              <p className="mt-8 max-w-2xl text-2xl leading-10 text-neutral-300 md:text-3xl">{t.musicNote}</p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {musicImages.map((image, index) => (
              <div key={image} className="group relative min-h-[520px] overflow-hidden rounded-[2.2rem] border border-neutral-900 bg-black">
                <img src={image} alt={`Groova music atmosphere ${index + 1}`} className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-105 group-hover:opacity-90" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.05),rgba(0,0,0,0.9))]" />
                <div className="absolute bottom-0 p-8">
                  <p className="text-[11px] uppercase tracking-[0.3em] text-[#ff5a00]">GROOVA SIGNAL 0{index + 1}</p>
                  <p className="mt-4 max-w-xs text-2xl font-medium leading-tight">Groove, atmosphere and human presence moving as one system.</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-28 md:px-8">
          <div className="mb-16 flex items-end justify-between gap-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#ff5a00]">03 · Atmosphere</p>
              <h2 className="mt-6 max-w-3xl text-4xl font-medium tracking-[-0.04em] md:text-6xl">{t.atmosphereTitle}</h2>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-5">
            {principles.map((item, index) => (
              <div key={item} className="min-h-[230px] rounded-[2rem] border border-neutral-900 bg-neutral-950/50 p-6 transition hover:border-[#ff5a00]/40 hover:bg-neutral-950">
                <p className="text-sm text-[#ff5a00]">0{index + 1}</p>
                <p className="mt-24 text-lg text-neutral-300">{item}</p>
              </div>
            ))}
          </div>

          <p className="mt-14 max-w-2xl text-2xl leading-10 text-neutral-300 md:text-3xl">{t.states}</p>
        </section>

        <section className="relative py-32">
          <div className="mx-auto max-w-7xl px-6 md:px-8">
            <div className="overflow-hidden rounded-[2.5rem] border border-neutral-900 bg-black">
              <div className="grid min-h-[680px] md:grid-cols-2">
                <div className="relative overflow-hidden">
                  <img src={musicImages[1]} alt="Groova atmosphere" className="absolute inset-0 h-full w-full object-cover opacity-70 mix-blend-screen" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,90,0,0.45),transparent_34%),linear-gradient(180deg,rgba(0,0,0,0.1),rgba(0,0,0,0.9))]" />
                  <div className="absolute bottom-0 p-8 md:p-12">
                    <p className="text-[11px] uppercase tracking-[0.3em] text-[#ff5a00]">Beyond the party</p>
                    <h2 className="mt-6 max-w-xl text-4xl font-medium tracking-[-0.04em] md:text-6xl">{t.beyondTitle}</h2>
                  </div>
                </div>

                <div className="flex flex-col justify-between p-8 md:p-12">
                  <p className="max-w-xl text-2xl leading-10 text-neutral-300 md:text-3xl">{t.beyondCopy}</p>

                  <div className="mt-16 grid gap-6">
                    <div className="border-t border-neutral-900 pt-6">
                      <p className="text-[11px] uppercase tracking-[0.3em] text-neutral-600">Private</p>
                      <p className="mt-3 text-neutral-300">A limited circle for people who value authentic culture, spatial awareness and clean design.</p>
                    </div>
                    <div className="border-t border-neutral-900 pt-6">
                      <p className="text-[11px] uppercase tracking-[0.3em] text-neutral-600">Conscious</p>
                      <p className="mt-3 text-neutral-300">Every detail responds to sound, flow, light and human energy.</p>
                    </div>
                    <div className="border-t border-neutral-900 pt-6">
                      <p className="text-[11px] uppercase tracking-[0.3em] text-neutral-600">Minimal</p>
                      <p className="mt-3 text-neutral-300">No excess. No performance. Only refined atmosphere, conscious sound and spatial elegance.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="events" className="mx-auto max-w-7xl scroll-mt-28 px-6 py-28 md:px-8">
          <div className="mb-14 flex items-end justify-between gap-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#ff5a00]">04 · Events</p>
              <h2 className="mt-6 text-4xl font-medium tracking-[-0.04em] md:text-6xl">{t.eventsTitle}</h2>
            </div>
            <CalendarDays className="hidden h-8 w-8 text-neutral-700 md:block" />
          </div>

          <div className="divide-y divide-neutral-900 border-y border-neutral-900">
            {events.map((event) => (
              <div key={event.title} className="grid gap-6 py-8 md:grid-cols-[0.7fr_1fr_1.2fr_0.8fr] md:items-center">
                <p className="text-sm uppercase tracking-[0.24em] text-[#ff5a00]">{event.date}</p>
                <h3 className="text-2xl font-medium text-neutral-100">{event.title}</h3>
                <p className="text-neutral-500">{event.line}</p>
                <div>
                  <p className="flex items-center gap-2 text-sm text-neutral-500"><MapPin className="h-4 w-4" /> {event.location}</p>
                  <p className="mt-2 text-sm text-neutral-300">{event.access}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="news" className="mx-auto max-w-7xl scroll-mt-28 px-6 py-20 md:px-8">
          <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#ff5a00]">05 · News</p>
              <h2 className="mt-6 text-4xl font-medium tracking-[-0.04em] md:text-6xl">{t.newsTitle}</h2>
            </div>
            <div>
              <p className="mb-10 max-w-2xl text-lg leading-8 text-neutral-500">{t.newsCopy}</p>
              <div className="divide-y divide-neutral-900 border-y border-neutral-900">
                <article className="py-8">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-neutral-600">Editorial · Coming soon</p>
                  <h3 className="mt-4 text-2xl font-medium">GROOVA recordings, aftermovies and private announcements.</h3>
                </article>
                <article className="py-8">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-neutral-600">Community · Access</p>
                  <h3 className="mt-4 text-2xl font-medium">Selected updates for members, artists and guests.</h3>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section id="shop" className="mx-auto max-w-7xl scroll-mt-28 px-6 py-20 md:px-8">
          <div className="mb-14 grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#ff5a00]">06 · Shop</p>
              <h2 className="mt-6 text-4xl font-medium tracking-[-0.04em] md:text-6xl">{t.shopTitle}</h2>
            </div>
            <div>
              <p className="max-w-2xl text-lg leading-8 text-neutral-500">{t.shopCopy}</p>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2.8rem] border border-neutral-900 bg-[linear-gradient(180deg,#080808,#020202)]">
            <div className="grid gap-12 p-8 md:grid-cols-[1fr_0.9fr] md:p-14">
              <div>
                <p className="text-[11px] uppercase tracking-[0.3em] text-[#ff5a00]">Seamless Payment</p>
                <h2 className="mt-6 max-w-3xl text-4xl font-medium tracking-[-0.04em] md:text-6xl">{t.paymentTitle}</h2>
                <p className="mt-8 max-w-xl text-lg leading-8 text-neutral-500">{t.paymentCopy}</p>

                <div className="mt-14 grid gap-4 md:grid-cols-3">
                  {["Select experience", "Pay with card", "Receive QR access"].map((step, index) => (
                    <div key={step} className="rounded-[2rem] border border-neutral-900 bg-black/40 p-6">
                      <p className="text-sm text-[#ff5a00]">0{index + 1}</p>
                      <p className="mt-10 text-lg text-neutral-200">{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[2.4rem] border border-neutral-900 bg-[#050505] p-8 shadow-[0_0_80px_rgba(255,90,0,0.06)]">
                <div className="flex items-center justify-between border-b border-neutral-900 pb-5">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-neutral-500">Groova Access</p>
                    <p className="mt-2 text-2xl font-medium">Private Table</p>
                  </div>
                  <p className="text-xl text-neutral-300">$6,500</p>
                </div>

                <div className="mt-8 grid gap-4">
                  <input placeholder="Cardholder name" className="rounded-2xl border border-neutral-900 bg-black px-5 py-4 text-sm outline-none transition focus:border-[#ff5a00]/40" />
                  <input placeholder="Card number" className="rounded-2xl border border-neutral-900 bg-black px-5 py-4 text-sm outline-none transition focus:border-[#ff5a00]/40" />
                  <div className="grid grid-cols-2 gap-4">
                    <input placeholder="MM / YY" className="rounded-2xl border border-neutral-900 bg-black px-5 py-4 text-sm outline-none transition focus:border-[#ff5a00]/40" />
                    <input placeholder="CVC" className="rounded-2xl border border-neutral-900 bg-black px-5 py-4 text-sm outline-none transition focus:border-[#ff5a00]/40" />
                  </div>
                  <Button className="mt-4 h-14 rounded-2xl bg-white text-black hover:bg-neutral-200">Complete Private Access</Button>
                </div>
                <p className="mt-6 text-sm leading-7 text-neutral-600">Future integration ready for Mercado Pago, card payments and QR ticket validation.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="access" className="mx-auto max-w-7xl scroll-mt-28 px-6 py-28 md:px-8">
          <div className="grid gap-14 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#ff5a00]">07 · Access</p>
              <h2 className="mt-6 text-4xl font-medium tracking-[-0.04em] md:text-6xl">{t.accessTitle}</h2>
              <p className="mt-8 max-w-xl leading-8 text-neutral-500">{t.accessCopy}</p>
            </div>

            <div className="grid gap-4">
              {access.map((item) => (
                <Card key={item.title} className="rounded-[2rem] border-neutral-900 bg-neutral-950/60">
                  <CardContent className="grid gap-6 p-6 md:grid-cols-[1fr_1fr_auto] md:items-center">
                    <div>
                      <p className="text-xl font-medium text-neutral-100">{item.title}</p>
                      <p className="mt-2 text-sm text-neutral-500">{item.detail}</p>
                    </div>
                    <p className="text-neutral-300">{item.price}</p>
                    <a
                      href={item.title === "General Access" ? MERCADOPAGO_GENERAL : item.title === "Private Table" ? MERCADOPAGO_TABLE : MERCADOPAGO_PRIVATE}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm uppercase tracking-[0.24em] text-[#ff5a00]"
                    >
                      Reserve
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <Card className="mt-12 rounded-[2.5rem] border-neutral-900 bg-black/60">
            <CardContent className="grid gap-10 p-6 md:grid-cols-2 md:p-10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.3em] text-[#ff5a00]">Private Guestlist</p>
                <h3 className="mt-5 text-3xl font-medium tracking-[-0.03em]">{t.guestlistTitle}</h3>
                <div className="mt-8 flex flex-wrap gap-3">
                  {["Guestlist", "Press", "Private"].map((type) => (
                    <button
                      key={type}
                      onClick={() => setGuestType(type)}
                      className={`rounded-full px-4 py-2 text-sm transition ${guestType === type ? "bg-[#ff5a00] text-black" : "bg-neutral-950 text-neutral-500 hover:text-neutral-200"}`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
                <p className="mt-6 text-sm text-neutral-500">{accessCopy}</p>
              </div>

              <div className="grid gap-4">
                <input placeholder="Full name" className="rounded-full border border-neutral-900 bg-neutral-950 px-5 py-4 text-sm outline-none transition focus:border-[#ff5a00]/50" />
                <input placeholder="Email" className="rounded-full border border-neutral-900 bg-neutral-950 px-5 py-4 text-sm outline-none transition focus:border-[#ff5a00]/50" />
                <input placeholder="Instagram / WhatsApp" className="rounded-full border border-neutral-900 bg-neutral-950 px-5 py-4 text-sm outline-none transition focus:border-[#ff5a00]/50" />
                <select value={guestType} onChange={(e) => setGuestType(e.target.value)} className="rounded-full border border-neutral-900 bg-neutral-950 px-5 py-4 text-sm outline-none transition focus:border-[#ff5a00]/50">
                  <option>Guestlist</option>
                  <option>Press</option>
                  <option>Private</option>
                </select>
                <a href={GOOGLE_GUESTLIST_FORM} target="_blank" rel="noopener noreferrer">
                  <Button className="h-12 w-full rounded-full bg-[#ff5a00] text-black hover:bg-[#ff6d1f]">{t.formButton}</Button>
                </a>
                <p className="text-xs leading-6 text-neutral-600">{t.guestlistNote}</p>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-20 pt-12 md:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-[2rem] border border-neutral-900 bg-neutral-950/50 p-8">
              <Users className="h-6 w-6 text-neutral-600" />
              <p className="mt-16 text-3xl font-medium">{t.privateCommunity}</p>
              <p className="mt-4 text-neutral-500">{t.privateCommunityCopy}</p>
            </div>
            <div className="rounded-[2rem] border border-neutral-900 bg-neutral-950/50 p-8">
              <Ticket className="h-6 w-6 text-neutral-600" />
              <p className="mt-16 text-3xl font-medium">{t.qrTickets}</p>
              <p className="mt-4 text-neutral-500">{t.qrTicketsCopy}</p>
            </div>
            <div className="rounded-[2rem] border border-neutral-900 bg-[radial-gradient(circle_at_80%_0%,rgba(255,90,0,0.18),transparent_36%),#050505] p-8">
              <Mail className="h-6 w-6 text-[#ff5a00]" />
              <p className="mt-16 text-3xl font-medium">{t.join}</p>
              <p className="mt-4 text-neutral-500">{t.joinCopy}</p>
              <div className="mt-8 flex gap-3">
                <input placeholder="Email" className="min-w-0 flex-1 rounded-full border border-neutral-900 bg-black/50 px-5 py-3 text-sm outline-none focus:border-[#ff5a00]/50" />
                <Button className="rounded-full bg-white text-black hover:bg-neutral-200">Join</Button>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl scroll-mt-28 px-6 py-20 md:px-8">
          <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#ff5a00]">08 · Contact</p>
              <h2 className="mt-6 text-4xl font-medium tracking-[-0.04em] md:text-6xl">{t.contactTitle}</h2>
            </div>
            <div>
              <p className="max-w-2xl text-lg leading-8 text-neutral-500">{t.contactCopy}</p>
              <div className="mt-12 grid gap-6 md:grid-cols-3">
                <div className="rounded-[2rem] border border-neutral-900 bg-neutral-950/40 p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-neutral-500">Instagram</p>
                  <p className="mt-8 text-xl">@groovalab</p>
                </div>
                <div className="rounded-[2rem] border border-neutral-900 bg-neutral-950/40 p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-neutral-500">Email</p>
                  <p className="mt-8 break-all text-xl">groovalab.contact@gmail.com</p>
                </div>
                <div className="rounded-[2rem] border border-neutral-900 bg-neutral-950/40 p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-neutral-500">WhatsApp</p>
                  <p className="mt-8 text-xl">+52 55 4051 4210</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer className="mx-auto flex max-w-7xl flex-col justify-between gap-8 border-t border-neutral-900 px-6 py-10 text-sm text-neutral-600 md:flex-row md:items-end md:px-8">
          <div>
            <p className="text-xl tracking-[0.36em] text-neutral-300">GROOVA</p>
            <p className="mt-3">Private minimal experiences · Puerto Escondido</p>
          </div>
          <div className="space-y-2 md:text-right">
            <p>Instagram · @groovalab</p>
            <p>groovalab.contact@gmail.com</p>
            <p>+52 55 4051 4210</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
