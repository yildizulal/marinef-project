import { useEffect, useState } from "react";
import { Link } from "react-router";

import {
  aboutNavigation,
  productNavigation,
} from "../../data/navigationData";
import DropdownMenu from "./DropdownMenu";

const mobileMenus = [...productNavigation, aboutNavigation];

function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeMobileSection, setActiveMobileSection] = useState(null);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") {
        setActiveDropdown(null);
        setIsMobileOpen(false);
        setActiveMobileSection(null);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    if (!isMobileOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileOpen]);

  function toggleDesktopDropdown(menuId) {
    setActiveDropdown((current) =>
      current === menuId ? null : menuId
    );
  }

  function toggleMobileSection(menuId) {
    setActiveMobileSection((current) =>
      current === menuId ? null : menuId
    );
  }

  function closeMobileNavigation() {
    setIsMobileOpen(false);
    setActiveMobileSection(null);
  }

  return (
    <header className="marinef-header pointer-events-none fixed top-5 left-0 z-200 w-full max-[1180px]:top-3">
      <nav
        className="marinef-navbar pointer-events-auto mx-auto flex h-19 w-[min(calc(100%-96px),1720px)] items-center rounded-3xl border border-white/10 bg-[#061321]/88 px-6 shadow-[0_16px_45px_rgb(0_0_0/18%)] backdrop-blur-[18px] [font-family:var(--font-primary)] max-[1180px]:h-16 max-[1180px]:w-[calc(100%-24px)] max-[1180px]:rounded-[20px] max-[1180px]:px-4.5"
        aria-label="Ana navigasyon"
      >
        <Link
          className="shrink-0 text-[1.42rem] leading-none font-extrabold tracking-[-0.045em] text-white max-[480px]:text-xl"
          to="/"
          aria-label="MARINEF ana sayfa"
          onClick={closeMobileNavigation}
        >
          MARINEF
        </Link>

        <div className="marinef-desktop-nav ml-7 flex h-full items-center gap-0.5 max-[1180px]:hidden">
          {productNavigation.map((menu) => (
            <DropdownMenu
              key={menu.id}
              menu={menu}
              isOpen={activeDropdown === menu.id}
              onOpen={() => setActiveDropdown(menu.id)}
              onClose={() => setActiveDropdown(null)}
              onToggle={() => toggleDesktopDropdown(menu.id)}
            />
          ))}
        </div>

        <div className="marinef-desktop-nav flex-1 max-[1180px]:hidden" />

        <div className="marinef-desktop-nav flex h-full items-center gap-3.5 max-[1180px]:hidden">
          <DropdownMenu
            menu={aboutNavigation}
            align="right"
            isOpen={activeDropdown === aboutNavigation.id}
            onOpen={() => setActiveDropdown(aboutNavigation.id)}
            onClose={() => setActiveDropdown(null)}
            onToggle={() =>
              toggleDesktopDropdown(aboutNavigation.id)
            }
          />

          <Link
            className="group/contact relative inline-flex min-h-10.5 items-center px-2 text-[0.7rem] font-bold tracking-[0.06em] text-white/[0.78] uppercase transition-colors duration-200 hover:text-white focus-visible:text-white focus-visible:outline-none"
            to="/#iletisim"
          >
            İletişim
            <span
              className="absolute right-2 bottom-[7px] left-2 h-px origin-right scale-x-0 bg-[var(--color-turquoise)] transition-transform duration-200 group-hover/contact:origin-left group-hover/contact:scale-x-100 group-focus-visible/contact:origin-left group-focus-visible/contact:scale-x-100"
              aria-hidden="true"
            />
          </Link>
        </div>

        <button
          type="button"
          className="marinef-mobile-toggle ml-auto hidden h-11 w-11 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-[10px] bg-transparent max-[1180px]:flex"
          aria-label={
            isMobileOpen ? "Mobil menüyü kapat" : "Mobil menüyü aç"
          }
          aria-expanded={isMobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMobileOpen((current) => !current)}
        >
          <span
            className={`block h-px w-5.5 bg-white transition-[transform,opacity] duration-200 ${
              isMobileOpen ? "translate-y-1.5 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-px w-5.5 bg-white transition-[transform,opacity] duration-200 ${
              isMobileOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-px w-5.5 bg-white transition-[transform,opacity] duration-200 ${
              isMobileOpen ? "-translate-y-1.5 -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {isMobileOpen && (
        <div
          id="mobile-navigation"
          className="pointer-events-auto mx-auto mt-2.5 max-h-[calc(100dvh-112px)] w-[min(calc(100%-24px),680px)] animate-[mobile-panel-in_250ms_ease_forwards] overflow-y-auto rounded-[22px] border border-white/10 bg-[#061321]/97 p-3 shadow-[0_24px_70px_rgb(0_0_0/35%)] backdrop-blur-[20px] [font-family:var(--font-primary)]"
        >
          <div className="grid">
            {mobileMenus.map((menu) => {
              const isSectionOpen =
                activeMobileSection === menu.id;

              return (
                <div
                  key={menu.id}
                  className="border-b border-white/[0.08]"
                >
                  <button
                    type="button"
                    className="flex min-h-14.5 w-full cursor-pointer items-center justify-between bg-transparent px-3 text-left text-[0.83rem] font-bold tracking-[0.04em] text-white uppercase"
                    aria-expanded={isSectionOpen}
                    onClick={() => toggleMobileSection(menu.id)}
                  >
                    <span>{menu.label}</span>
                    <span
                      className={`text-xl font-normal text-[var(--color-turquoise)] transition-transform duration-200 ${
                        isSectionOpen ? "rotate-45" : ""
                      }`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>

                  {isSectionOpen && (
                    <div className="grid animate-[mobile-submenu-in_200ms_ease_forwards] gap-0.5 px-2 pb-3">
                      {menu.items.map((item) => (
                        <Link
                          key={item.label}
                          className="flex min-h-11 items-center rounded-[9px] px-3 text-[0.82rem] leading-[1.35] text-white/65 hover:bg-[rgb(50_184_177/9%)] hover:text-white focus-visible:bg-[rgb(50_184_177/9%)] focus-visible:text-white focus-visible:outline-none"
                          to={item.to}
                          onClick={closeMobileNavigation}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <Link
              className="mt-2.5 flex min-h-14 items-center justify-between rounded-xl border border-[rgb(50_184_177/38%)] px-3.5 text-[0.82rem] font-bold tracking-[0.06em] text-white uppercase"
              to="/#iletisim"
              onClick={closeMobileNavigation}
            >
              İletişim
              <span
                className="text-[var(--color-turquoise)]"
                aria-hidden="true"
              >
                →
              </span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
