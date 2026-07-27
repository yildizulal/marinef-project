import { useState } from "react";
import { Link } from "react-router";

const assetBase = import.meta.env.BASE_URL;

const heroPanels = [
  {
    id: "medical",
    eyebrow: "Medical · Wellness · Hyperbaric",
    title: "Medical Systems",
    description:
      "Hiperbarik, wellness, kriyoterapi ve hipoksi uygulamaları için geliştirilen ileri teknoloji sistemleri keşfedin.",
    categories: "HBOT · Wellness · Cryotherapy · Hypobaric",
    cta: "Medical Sistemleri Keşfet",
    to: "/medical-sistemler",
    image: `${assetBase}images/hero/Marinef-wellness-tek-kisilik-hero.jpg`,
  },
  {
    id: "marine",
    eyebrow: "Yacht · Marine · Custom Systems",
    title: "Marine Systems",
    description:
      "Yatlar ve profesyonel deniz araçları için geliştirilen dayanıklı, fonksiyonel ve projeye özel sistemleri keşfedin.",
    categories: "Gangways · Cranes · Tender Systems · Ladders",
    cta: "Marine Sistemlerini Keşfet",
    to: "/marine-sistemler",
    image: `${assetBase}images/hero/marinef-marina.jpg`,
  },
];

function SplitHero() {
  const [activePanel, setActivePanel] = useState(null);

  return (
    <section
      className="marinef-split-hero relative flex min-h-[100svh] overflow-hidden bg-[var(--color-navy-950)] [font-family:var(--font-primary)] max-[760px]:flex-col"
      aria-label="MARINEF ürün sistemleri"
      onMouseLeave={() => setActivePanel(null)}
    >
      {heroPanels.map((panel) => {
        const isActive = activePanel === panel.id;
        const isInactive =
          activePanel !== null && activePanel !== panel.id;

        const isMedical = panel.id === "medical";
        const panelGrowth = isActive
          ? "[flex-grow:1.14]"
          : isInactive
            ? "[flex-grow:0.86]"
            : "";
        const backgroundState = isActive
          ? "scale-[1.02] brightness-[1.02] saturate-[1.04]"
          : isInactive
            ? "scale-[1.005] brightness-[0.78] saturate-[0.85]"
            : "scale-[1.005]";
        const contentState = isInactive
          ? "translate-y-1 opacity-[0.88]"
          : "";
        const backgroundImage = isMedical
          ? `linear-gradient(90deg, rgb(2 15 26 / 78%) 0%, rgb(5 45 60 / 40%) 55%, rgb(7 32 45 / 30%) 100%), url("${panel.image}")`
          : `linear-gradient(270deg, rgb(2 13 23 / 75%) 0%, rgb(5 33 49 / 35%) 55%, rgb(4 22 34 / 25%) 100%), url("${panel.image}")`;

        return (
          <Link
            key={panel.id}
            className={`marinef-hero-panel group relative isolate flex min-h-[100svh] min-w-0 flex-1 items-end overflow-hidden outline-none transition-[flex-grow] duration-[1150ms] ease-[cubic-bezier(0.16,1,0.3,1)] max-[760px]:min-h-[50svh] max-[760px]:basis-1/2 max-[760px]:[flex-grow:1] ${
              isMedical
                ? "after:pointer-events-none after:absolute after:top-0 after:right-0 after:z-4 after:h-full after:w-px after:bg-gradient-to-b after:from-transparent after:via-white/45 after:to-transparent max-[760px]:after:top-auto max-[760px]:after:right-0 max-[760px]:after:bottom-0 max-[760px]:after:h-px max-[760px]:after:w-full max-[760px]:after:bg-gradient-to-r max-[760px]:after:via-white/40"
                : ""
            } ${panelGrowth}`}
            to={panel.to}
            aria-labelledby={`${panel.id}-hero-title`}
            onMouseEnter={() => setActivePanel(panel.id)}
            onFocus={() => setActivePanel(panel.id)}
            onBlur={() => setActivePanel(null)}
            style={{
              "--panel-image": `url("${panel.image}")`,
            }}
          >
            <span
              className={`absolute inset-0 -z-20 block bg-cover bg-center bg-no-repeat transition-[filter,transform] duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${backgroundState}`}
              style={{
                backgroundColor: isMedical ? "#0b4457" : "#123c51",
                backgroundImage,
              }}
              aria-hidden="true"
            />
            <span
              className="absolute inset-0 -z-10 block bg-gradient-to-b from-[rgb(4_15_26/8%)] from-25% to-[rgb(4_15_26/76%)]"
              aria-hidden="true"
            />

            <span
              className={`marinef-hero-content relative z-2 flex w-full max-w-190 flex-col items-start px-[clamp(32px,5vw,88px)] pt-37.5 pb-19 transition-[opacity,transform] duration-800 ease-[cubic-bezier(0.16,1,0.3,1)] max-[760px]:max-w-none max-[760px]:px-6 max-[760px]:pt-25 max-[760px]:pb-6 ${
                isMedical
                  ? ""
                  : "marinef-marine-content ml-auto items-end text-right max-[760px]:m-0 max-[760px]:items-start max-[760px]:pt-7 max-[760px]:pb-7 max-[760px]:text-left"
              } ${contentState}`}
            >
              <span className="mb-4 inline-flex items-center gap-2.5 text-[clamp(0.62rem,0.8vw,0.76rem)] font-bold tracking-[0.19em] text-[var(--color-turquoise)] uppercase transition-transform duration-800 ease-[cubic-bezier(0.16,1,0.3,1)] after:h-px after:w-0 after:bg-current after:opacity-70 after:transition-[width] after:duration-800 group-hover:-translate-y-[3px] group-hover:after:w-8.5 group-focus-visible:-translate-y-[3px] group-focus-visible:after:w-8.5 max-[760px]:mb-2 max-[760px]:text-[0.56rem] max-[760px]:tracking-[0.14em]">
                {panel.eyebrow}
              </span>

              <span
                id={`${panel.id}-hero-title`}
                className="max-w-162.5 text-[clamp(3.4rem,6.4vw,6.8rem)] leading-[0.88] font-bold tracking-[-0.065em] text-white transition-[text-shadow,transform] duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[7px] group-hover:[text-shadow:0_16px_44px_rgb(0_0_0/25%)] group-focus-visible:-translate-y-[7px] group-focus-visible:[text-shadow:0_16px_44px_rgb(0_0_0/25%)] max-[760px]:max-w-80 max-[760px]:text-[clamp(2.5rem,12vw,3.6rem)] max-[760px]:leading-[0.9]"
              >
                {panel.title}
              </span>

              <span className="mt-6 max-w-130 text-[clamp(0.9rem,1.1vw,1.05rem)] leading-[1.65] text-white/76 transition-[opacity,transform] duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[5px] group-hover:opacity-100 group-focus-visible:-translate-y-[5px] group-focus-visible:opacity-100 max-[760px]:mt-3 max-[760px]:max-w-110 max-[760px]:text-[0.78rem] max-[760px]:leading-[1.45]">
                {panel.description}
              </span>

              <span className="marinef-categories mt-4 text-[clamp(0.6rem,0.75vw,0.72rem)] font-semibold tracking-[0.14em] text-white/48 uppercase transition-[opacity,transform] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:opacity-85 group-focus-visible:-translate-y-1 group-focus-visible:opacity-85 max-[760px]:hidden">
                {panel.categories}
              </span>

              <span className="mt-7.5 inline-flex min-h-13 min-w-[min(100%,290px)] items-center justify-between gap-5 border border-white/40 px-5 text-[0.7rem] font-bold tracking-[0.09em] text-white uppercase transition-[border-color,background-color,transform] duration-500 group-hover:-translate-y-[3px] group-hover:border-[var(--color-turquoise)] group-hover:bg-[#061321]/52 group-focus-visible:-translate-y-[3px] group-focus-visible:border-[var(--color-turquoise)] group-focus-visible:bg-[#061321]/52 max-[760px]:mt-4 max-[760px]:min-h-10.5 max-[760px]:min-w-0 max-[760px]:px-3.5 max-[760px]:text-[0.6rem]">
                <span>{panel.cta}</span>
                <span
                  className="-translate-x-[3px] translate-y-[3px] text-base text-[var(--color-turquoise)] transition-transform duration-200 group-hover:translate-x-0 group-hover:translate-y-0 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0"
                  aria-hidden="true"
                >
                  →
                </span>
              </span>
            </span>
          </Link>
        );
      })}

      <span
        className="marinef-center-marker pointer-events-none absolute bottom-6 left-1/2 z-5 flex -translate-x-1/2 gap-3 text-[0.55rem] font-semibold tracking-[0.15em] text-white/38 uppercase [writing-mode:vertical-rl] before:absolute before:bottom-[calc(100%+12px)] before:left-1/2 before:h-9.5 before:w-px before:bg-white/28 max-[760px]:hidden"
        aria-hidden="true"
      >
        <span>Medical</span>
        <span>Marine</span>
      </span>
    </section>
  );
}

export default SplitHero;
