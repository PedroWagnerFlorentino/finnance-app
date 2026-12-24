import {
  HomeIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  ClipboardDocumentCheckIcon,
  TrophyIcon,
} from "@heroicons/react/24/outline";
import logo from "../assets/logo.svg";
import { useState } from "react";
import {
  BrainCircuit,
  PanelLeftClose,
  PanelRightClose,
  List,
  Ellipsis,
  X,
} from "lucide-react";

const pages = [
  { name: "Home", href: "/", icon: HomeIcon, primary: true },
  { name: "Extrato", href: "/extract", icon: List, primary: true },
  { name: "Dashboard", href: "/Dashboard", icon: ChartBarIcon, primary: true },
  { name: "Metas", href: "/Metas", icon: TrophyIcon },
  { name: "Finnance AI", href: "/Finnance-AI", icon: BrainCircuit },
  { name: "Planner", href: "/Planner", icon: ClipboardDocumentCheckIcon },
  { name: "Settings", href: "/Settings", icon: Cog6ToothIcon },
];
const primaryPages = pages.filter((page) => page.primary);

function NavBar() {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false); // mobile: sidebar shown as a drawer

  const currentPath = window.location.pathname; // later: React Router

  function toggleSidebar() {
    setIsExpanded((prevIsExpanded) => !prevIsExpanded);
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <>
      <div
        aria-hidden
        onClick={closeMenu}
        className={`fixed inset-0 z-40 bg-ink/30 backdrop-blur-sm transition-opacity duration-300 motion-reduce:transition-none md:hidden ${
          isMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[calc(100%-3.5rem)] max-w-sm flex-col gap-10 overflow-y-auto
                  bg-linear-to-r from-primary to-ink p-4 text-ink-foreground min-h-screen
                  transition-[translate,visibility] duration-300 ease-out motion-reduce:transition-none
                  ${isMenuOpen ? "visible translate-x-0" : "invisible -translate-x-full"}
                  md:static md:visible md:max-w-none md:translate-x-0 md:transition-[width]
                  ${isExpanded ? "md:w-60" : "md:w-24"}`}
      >
        <div className="flex items-center justify-between p-2">
          <a className="flex items-center gap-3 mt-2 ml-3" id="logo" href="/">
            <img src={logo} alt="Logo" className="h-10 w-9" />
            <span
              className={`font-display text-xl font-semibold ${isExpanded ? "" : "md:hidden"}`}
            >
              Finnance
            </span>
          </a>
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Fechar menu"
            className="grid size-10 place-items-center rounded-full text-ink-muted transition-colors hover:bg-white/10 hover:text-ink-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden"
          >
            <X className="size-6" aria-hidden />
          </button>
        </div>

        <nav
          aria-label="Main Navigation"
          className="flex flex-col gap-3 p-2 mt-8"
        >
          <ul className="flex flex-col gap-5">
            {pages.map((page) => (
              <li key={page.href}>
                <a
                  href={page.href}
                  onClick={closeMenu}
                  className="flex items-center gap-3 rounded-control p-3 text-ink-foreground/80 bg-white/5 transition-colors hover:bg-white/15 hover:text-ink-foreground
                    focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent border-2 border-white/5"
                >
                  <page.icon className="size-6" />
                  <span className={`ml-3 ${isExpanded ? "" : "md:hidden"}`}>
                    {page.name}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={toggleSidebar}
          aria-label={isExpanded ? "Recolher menu" : "Expandir menu"}
          aria-expanded={isExpanded}
          className="hidden md:flex size-15 items-center justify-center rounded-control text-ink-foreground/80 bg-white/10 transition-colors hover:bg-white/15 hover:text-ink-foreground
            focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent border-2 border-white/5 mt-auto"
        >
          {isExpanded ? (
            <PanelLeftClose className="size-6" />
          ) : (
            <PanelRightClose className="size-6" />
          )}
        </button>
      </aside>

      {/* mobile bottom bar */}
      <nav
        aria-label="Navegação rápida"
        className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      >
        <ul className="grid grid-cols-4">
          {primaryPages.map((page) => (
            <li key={page.href}>
              <a
                href={page.href}
                aria-current={page.href === currentPath ? "page" : undefined}
                className="group flex w-full flex-col items-center gap-1 py-2 text-xs font-medium text-muted transition-colors aria-[current=page]:text-primary
                  focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
              >
                <span className="grid h-8 w-14 place-items-center rounded-full transition-[background-color,scale] group-active:scale-90 group-hover:bg-tint/60 group-aria-[current=page]:bg-tint">
                  <page.icon className="size-5" aria-hidden />
                </span>
                {page.name}
              </a>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-expanded={isMenuOpen}
              className="group flex w-full flex-col items-center gap-1 py-2 text-xs font-medium text-muted transition-colors
                focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
            >
              <span className="grid h-8 w-14 place-items-center rounded-full transition-[background-color,scale] group-active:scale-90 group-hover:bg-tint/60">
                <Ellipsis className="size-5" aria-hidden />
              </span>
              Mais
            </button>
          </li>
        </ul>
      </nav>
    </>
  );
}

export default NavBar;
