import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";

import {
  aboutNavigation,
  productNavigation,
} from "../../data/navigationData";
import DropdownMenu from "./DropdownMenu";
import styles from "./Navbar.module.css";

const mobileMenus = [...productNavigation, aboutNavigation];

function Navbar() {
  const location = useLocation();

  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeMobileSection, setActiveMobileSection] = useState(null);

  useEffect(() => {
    setActiveDropdown(null);
    setIsMobileOpen(false);
    setActiveMobileSection(null);
  }, [location.pathname, location.hash]);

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

  return (
    <header className={styles.header}>
      <nav className={styles.navbar} aria-label="Ana navigasyon">
        <Link className={styles.logo} to="/" aria-label="MARINEF ana sayfa">
          MARINEF
        </Link>

        <div className={styles.leftNavigation}>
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

        <div className={styles.navigationSpacer} />

        <div className={styles.rightNavigation}>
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

          <Link className={styles.contactLink} to="/#iletisim">
            İletişim
          </Link>
        </div>

        <button
          type="button"
          className={`${styles.mobileToggle} ${
            isMobileOpen ? styles.mobileToggleOpen : ""
          }`}
          aria-label={
            isMobileOpen ? "Mobil menüyü kapat" : "Mobil menüyü aç"
          }
          aria-expanded={isMobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMobileOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {isMobileOpen && (
        <div
          id="mobile-navigation"
          className={styles.mobilePanel}
        >
          <div className={styles.mobileMenuList}>
            {mobileMenus.map((menu) => {
              const isSectionOpen =
                activeMobileSection === menu.id;

              return (
                <div
                  key={menu.id}
                  className={styles.mobileMenuGroup}
                >
                  <button
                    type="button"
                    className={styles.mobileMenuTrigger}
                    aria-expanded={isSectionOpen}
                    onClick={() => toggleMobileSection(menu.id)}
                  >
                    <span>{menu.label}</span>
                    <span
                      className={`${styles.mobileChevron} ${
                        isSectionOpen
                          ? styles.mobileChevronOpen
                          : ""
                      }`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>

                  {isSectionOpen && (
                    <div className={styles.mobileSubmenu}>
                      {menu.items.map((item) => (
                        <Link
                          key={item.label}
                          className={styles.mobileSubmenuLink}
                          to={item.to}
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
              className={styles.mobileContactLink}
              to="/#iletisim"
            >
              İletişim
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;