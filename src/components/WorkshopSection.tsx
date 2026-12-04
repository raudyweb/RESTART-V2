import type React from "react";
import { Clock, Phone, Users } from "lucide-react";
import latteImg from "@/assets/v2/taller-latte.webp";
import latteArtImg from "@/assets/v2/taller-barista.webp";
import marzoccoImg from "@/assets/v2/taller-marzocco.webp";
import marzoccoLogoImg from "@/assets/v2/taller-marzocco-logo.webp";
import { Brush, HandHeart, KeepLast, Sparks, tornClip } from "@/components/paper/Paper";
import {
  CupDoodle,
  CurvedArrow,
  EspressoMachineDoodle,
  LatteDoodle,
  MilkJugDoodle,
} from "@/components/paper/Sketches";
import { usePick } from "@/i18n";

// Collage: el barista en grande a la izquierda y tres fotos apaisadas apiladas a la derecha
// (latte art de antes, la La Marzocco y su logo). Los alts van en el mismo orden.
const PHOTOS = [
  { src: latteImg, seed: 811, tilt: "-rotate-1", pos: "object-[60%_50%]", cls: "row-span-3" },
  { src: latteArtImg, seed: 817, tilt: "rotate-2", pos: "object-[50%_60%]", cls: "" },
  { src: marzoccoImg, seed: 823, tilt: "-rotate-1", pos: "object-[50%_48%]", cls: "" },
  { src: marzoccoLogoImg, seed: 829, tilt: "rotate-1", pos: "object-[55%_50%]", cls: "" },
];

const T = {
  es: {
    alts: [
      "Barista de Re-Start vertiendo leche en una taza para hacer latte art",
      "Barista de Re-Start vertiendo leche y dibujando una hoja de latte art",
      "Cafetera La Marzocco de dos grupos con tazas apiladas encima, en la barra de Re-Start",
      "Detalle del logotipo rojo de La Marzocco en la cafetera",
    ],
    title: "Taller barista",
    text: "Disfruta del mejor taller barista para que puedas iniciarte en este fabuloso mundo y sorprender a tus invitados con técnicas aprendidas durante el taller.",
    duration: ["Duración", "1 h 30 min"],
    minimum: ["Mínimo", "2 personas"],
    items: [
      "Pasa detrás de la barra y ponte en la piel de un barista.",
      "Realizarás cafés clásicos como un auténtico profesional.",
      "Aprende a calentar y texturizar la leche para crear la espuma perfecta.",
    ],
    share: "Una experiencia diferente para compartir",
    gift: "Un súper regalo para disfrutar con quien quieras",
    cta: "Reserva tu taller",
  },
  ca: {
    alts: [
      "Barista de Re-Start abocant llet en una tassa per fer latte art",
      "Barista de Re-Start abocant llet i dibuixant una fulla de latte art",
      "Cafetera La Marzocco de dos grups amb tasses apilades a sobre, a la barra de Re-Start",
      "Detall del logotip vermell de La Marzocco a la cafetera",
    ],
    title: "Taller barista",
    text: "Gaudeix del millor taller barista per iniciar-te en aquest món fascinant i sorprendre els teus convidats amb les tècniques que hauràs après.",
    duration: ["Durada", "1 h 30 min"],
    minimum: ["Mínim", "2 persones"],
    items: [
      "Passa darrere la barra i posa't a la pell d'un barista.",
      "Prepararàs cafès clàssics com un autèntic professional.",
      "Aprèn a escalfar i texturitzar la llet per crear l'escuma perfecta.",
    ],
    share: "Una experiència diferent per compartir",
    gift: "Un súper regal per gaudir amb qui vulguis",
    cta: "Reserva el teu taller",
  },
  en: {
    alts: [
      "Re-Start barista pouring milk into a cup to make latte art",
      "Re-Start barista pouring milk to draw a latte art leaf",
      "Two-group La Marzocco espresso machine with cups stacked on top, at the Re-Start counter",
      "Close-up of the red La Marzocco logo on the espresso machine",
    ],
    title: "Barista workshop",
    text: "Enjoy the best barista workshop to get started in this fascinating world and impress your guests with the techniques you'll learn.",
    duration: ["Duration", "1 h 30 min"],
    minimum: ["Minimum", "2 people"],
    items: [
      "Step behind the counter and become a barista for the day.",
      "Make classic coffees like a true professional.",
      "Learn to steam and texture milk to create the perfect foam.",
    ],
    share: "A different experience to share",
    gift: "A great gift to enjoy with anyone you like",
    cta: "Book your workshop",
  },
  fr: {
    alts: [
      "Barista de Re-Start versant du lait dans une tasse pour faire du latte art",
      "Barista de Re-Start versant du lait pour dessiner une feuille en latte art",
      "Machine à espresso La Marzocco deux groupes avec des tasses empilées, au comptoir de Re-Start",
      "Gros plan sur le logo rouge La Marzocco de la machine",
    ],
    title: "Atelier barista",
    text: "Profitez du meilleur atelier barista pour vous initier à cet univers fascinant et épater vos invités avec les techniques apprises pendant l'atelier.",
    duration: ["Durée", "1 h 30"],
    minimum: ["Minimum", "2 personnes"],
    items: [
      "Passez derrière le comptoir et glissez-vous dans la peau d'un barista.",
      "Préparez des cafés classiques comme un vrai professionnel.",
      "Apprenez à chauffer et texturer le lait pour obtenir la mousse parfaite.",
    ],
    share: "Une expérience différente à partager",
    gift: "Un super cadeau à partager avec qui vous voulez",
    cta: "Réservez votre atelier",
  },
};

const ICONS = [EspressoMachineDoodle, LatteDoodle, MilkJugDoodle];

const WorkshopSection = () => {
  const t = usePick()(T);
  return (
    <section id="taller" aria-labelledby="taller-titulo" className="scroll-mt-20 bg-paper py-14 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 md:grid-cols-2 md:gap-16 md:px-10">
        <div data-reveal="" className="grid aspect-[5/4] grid-cols-[3fr_2fr] grid-rows-3 gap-3 sm:gap-4">
          {PHOTOS.map((p, i) => (
            <div key={p.seed} className={`min-h-0 ${p.cls} ${p.tilt} drop-shadow-[0_10px_18px_rgba(40,30,20,0.2)]`}>
              <div className="h-full overflow-hidden" style={tornClip(p.seed, undefined, 1.8, 2)}>
                <img
                  src={p.src}
                  alt={t.alts[i]}
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full object-cover ${p.pos}`}
                />
              </div>
            </div>
          ))}
        </div>

        <div
          data-reveal=""
          style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
          className="flex flex-col items-center text-center"
        >
          <Sparks className="h-10 text-macu">
            <CupDoodle className="h-10 w-10" />
          </Sparks>
          <h2 id="taller-titulo" className="hand mt-3 text-[2.6rem] leading-none md:text-[3rem]">
            {t.title}
          </h2>
          <span aria-hidden="true" className="mt-3 block h-[2px] w-40 rounded bg-macu" />
          <p className="font-prose mt-6 max-w-md text-[15px] leading-[1.85] text-ink/85">{t.text}</p>

          {/* Duración y mínimo */}
          <dl className="mt-8 flex w-full max-w-md items-stretch justify-center">
            {[
              { icon: Clock, v: t.duration },
              { icon: Users, v: t.minimum },
            ].map(({ icon: Icon, v }, i) => (
              <div
                key={v[0]}
                className={`flex flex-1 items-center justify-center gap-3 px-3 ${i ? "border-l border-ink/25" : ""}`}
              >
                <Icon size={30} strokeWidth={1.5} className="shrink-0 text-macu" aria-hidden="true" />
                <div className="text-left">
                  <dt className="label-type text-[12px] font-bold">{v[0]}:</dt>
                  <dd className="label-type text-[12px] font-bold">{v[1]}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Qué harás */}
      <ul className="mx-auto mt-10 grid max-w-md gap-5 px-5 sm:mt-14 sm:max-w-5xl sm:grid-cols-3 sm:gap-0 md:px-10">
        {t.items.map((item, i) => {
          const Icon = ICONS[i];
          return (
            <li
              key={item}
              data-reveal=""
              style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties}
              className={`flex items-center gap-4 text-left sm:flex-col sm:gap-0 sm:px-6 sm:text-center ${i ? "sm:border-l sm:border-ink/20" : ""}`}
            >
              <Sparks className="h-12 shrink-0 px-5 sm:h-14 sm:px-6">
                <Icon className="h-11 w-11 sm:h-14 sm:w-14" />
              </Sparks>
              <p className="font-prose text-[14px] leading-[1.6] text-ink/85 sm:mt-4 sm:max-w-[15rem] sm:leading-[1.7]">{item}</p>
            </li>
          );
        })}
      </ul>

      {/* Notas manuscritas y reserva */}
      <div className="mx-auto mt-10 flex max-w-5xl flex-col items-center gap-5 px-5 sm:mt-14 sm:gap-8 md:flex-row md:justify-between md:px-10">
        <p className="hand -rotate-3 text-center text-[1.35rem] normal-case leading-tight sm:text-[1.55rem] md:text-left md:text-[1.8rem]">
          <Brush>
            {t.share} <HandHeart className="h-[0.8em] w-[0.85em] -translate-y-1" />
          </Brush>
        </p>
        <div className="flex items-end gap-2">
          <CurvedArrow className="hidden h-10 w-14 text-ink/70 md:block" />
          <p className="hand max-w-[17rem] rotate-[-4deg] text-center text-[1.15rem] normal-case leading-snug sm:max-w-[15rem] sm:rotate-[-6deg] sm:text-[1.25rem]">
            <KeepLast text={t.gift}>
              {" "}
              <HandHeart className="h-[0.8em] w-[0.85em] -translate-y-0.5" />
            </KeepLast>
          </p>
        </div>
      </div>

      <div className="mt-8 flex justify-center px-5 sm:mt-10">
        <a href="tel:+34621306720" className="btn-paper bg-macu text-paper-light">
          <Phone size={16} /> {t.cta}
        </a>
      </div>
    </section>
  );
};

export default WorkshopSection;
