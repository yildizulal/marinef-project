import { Link } from "react-router";

import styles from "./DropdownMenu.module.css";

function DropdownMenu({
  menu,
  isOpen,
  align = "left",
  onOpen,
  onClose,
  onToggle,
}) {
  const panelClasses = [
    styles.panelPosition,
    isOpen ? styles.panelPositionOpen : "",
    align === "right" ? styles.alignRight : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={styles.dropdown}
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
    >
      <button
        type="button"
        className={styles.trigger}
        aria-expanded={isOpen}
        aria-controls={`${menu.id}-dropdown`}
        onClick={onToggle}
        onFocus={onOpen}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            onOpen();
          }

          if (event.key === "Escape") {
            onClose();
          }
        }}
      >
        <span>{menu.label}</span>

        <svg
          className={`${styles.chevron} ${
            isOpen ? styles.chevronOpen : ""
          }`}
          width="12"
          height="12"
          viewBox="0 0 12 12"
          aria-hidden="true"
        >
          <path
            d="M2.5 4.5 6 8l3.5-3.5"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div
        id={`${menu.id}-dropdown`}
        className={panelClasses}
        aria-hidden={!isOpen}
      >
        <div className={styles.panel}>
          {menu.items.map((item) => (
            <Link
              key={item.label}
              className={styles.link}
              to={item.to}
              tabIndex={isOpen ? 0 : -1}
              onClick={onClose}
            >
              <span>{item.label}</span>
              <span className={styles.linkArrow} aria-hidden="true">
                →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DropdownMenu;