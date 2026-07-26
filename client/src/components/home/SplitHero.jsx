import { useState } from "react";
import { Link } from "react-router";

import styles from "./SplitHero.module.css";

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
      className={styles.hero}
      aria-label="MARINEF ürün sistemleri"
      onMouseLeave={() => setActivePanel(null)}
    >
      {heroPanels.map((panel) => {
        const isActive = activePanel === panel.id;
        const isInactive =
          activePanel !== null && activePanel !== panel.id;

        const panelClasses = [
          styles.panel,
          panel.id === "medical"
            ? styles.medicalPanel
            : styles.marinePanel,
          isActive ? styles.panelActive : "",
          isInactive ? styles.panelInactive : "",
        ]
          .filter(Boolean)
          .join(" ");

        return (
          <Link
            key={panel.id}
            className={panelClasses}
            to={panel.to}
            aria-labelledby={`${panel.id}-hero-title`}
            onMouseEnter={() => setActivePanel(panel.id)}
            onFocus={() => setActivePanel(panel.id)}
            onBlur={() => setActivePanel(null)}
            style={{
              "--panel-image": `url("${panel.image}")`,
            }}
          >
            <span className={styles.background} aria-hidden="true" />
            <span className={styles.overlay} aria-hidden="true" />

            <span className={styles.content}>
              <span className={styles.eyebrow}>{panel.eyebrow}</span>

              <span
                id={`${panel.id}-hero-title`}
                className={styles.title}
              >
                {panel.title}
              </span>

              <span className={styles.description}>
                {panel.description}
              </span>

              <span className={styles.categories}>
                {panel.categories}
              </span>

              <span className={styles.cta}>
                <span>{panel.cta}</span>
                <span className={styles.ctaArrow} aria-hidden="true">
                  →
                </span>
              </span>
            </span>
          </Link>
        );
      })}

      <span className={styles.centerMarker} aria-hidden="true">
        <span>Medical</span>
        <span>Marine</span>
      </span>
    </section>
  );
}

export default SplitHero;