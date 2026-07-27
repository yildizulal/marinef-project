import { Link } from "react-router";

function DropdownMenu({
  menu,
  isOpen,
  align = "left",
  onOpen,
  onClose,
  onToggle,
}) {
  const panelPosition = align === "right" ? "right-0" : "left-0";
  const panelVisibility = isOpen
    ? "visible pointer-events-auto translate-y-0 opacity-100"
    : "invisible pointer-events-none -translate-y-2 opacity-0";

  return (
    <div
      className="relative flex h-full items-center"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
    >
      <button
        type="button"
        className="inline-flex min-h-10.5 cursor-pointer items-center gap-2 whitespace-nowrap rounded-[10px] bg-transparent px-3 text-left text-[0.7rem] font-bold tracking-[0.06em] text-white/[0.78] uppercase transition-colors duration-200 hover:bg-white/[0.06] hover:text-white focus-visible:bg-white/[0.06] focus-visible:text-white focus-visible:outline-none aria-expanded:bg-white/[0.06] aria-expanded:text-white"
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
          className={`shrink-0 text-[var(--color-turquoise)] transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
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
        className={`absolute top-full ${panelPosition} min-w-70 pt-3 transition-[opacity,transform,visibility] duration-200 ${panelVisibility}`}
        aria-hidden={!isOpen}
      >
        <div className="overflow-hidden rounded-[18px] border border-white/10 bg-[#061321]/96 p-2.5 shadow-[0_22px_60px_rgb(0_0_0/28%)] backdrop-blur-[18px]">
          {menu.items.map((item) => (
            <Link
              key={item.label}
              className="group/link flex min-h-11.5 items-center justify-between gap-4.5 rounded-[10px] px-3.5 text-[0.7rem] font-bold tracking-[0.06em] text-white/[0.78] uppercase transition-[color,background-color,padding] duration-200 hover:bg-[rgb(50_184_177/9%)] hover:pl-4.5 hover:text-white focus-visible:bg-[rgb(50_184_177/9%)] focus-visible:pl-4.5 focus-visible:text-white focus-visible:outline-none"
              to={item.to}
              tabIndex={isOpen ? 0 : -1}
              onClick={onClose}
            >
              <span>{item.label}</span>
              <span
                className="-translate-x-1 translate-y-1 text-[var(--color-turquoise)] opacity-0 transition-[opacity,transform] duration-200 group-hover/link:translate-x-0 group-hover/link:translate-y-0 group-hover/link:opacity-100 group-focus-visible/link:translate-x-0 group-focus-visible/link:translate-y-0 group-focus-visible/link:opacity-100"
                aria-hidden="true"
              >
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
