import {
  HomeIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  ClipboardDocumentCheckIcon,
  TrophyIcon,
} from "@heroicons/react/24/outline";
import logo from "../assets/logo.svg";
import { useState } from "react";
import { BrainCircuit, PanelLeftClose, PanelRightClose } from "lucide-react";

function NavBar() {
  const pages = [
    { name: "Home", href: "/", icon: HomeIcon },
    { name: "Dashboard", href: "/Dashboard", icon: ChartBarIcon },
    { name: "Metas", href: "/Metas", icon: TrophyIcon },
    { name: "Finnance AI", href: "/Finnance-AI", icon: BrainCircuit },
    { name: "Planner", href: "/Planner", icon: ClipboardDocumentCheckIcon },
    { name: "Settings", href: "/Settings", icon: Cog6ToothIcon },
  ];

  const [isExpanded, setIsExpanded] = useState(true);

  function toggleSidebar() {
    setIsExpanded((prevIsExpanded) => !prevIsExpanded);
  }

  return (
    <aside
      className={`bg-linear-to-r from-blue-600 to-slate-900 text-white p-4 min-h-screen flex flex-col gap-10 ${isExpanded ? "w-60" : "w-24"}`}
    >
      <div className="p-2">
        <a className="flex items-center gap-3 mt-2 ml-3" id="logo" href="/">
          <img src={logo} alt="Logo" className="h-10 w-9" />
          <span className={`text-2xl mt-1 ${isExpanded ? "block" : "hidden"}`}>
            Finnance
          </span>
        </a>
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
                className="flex bg-white/5 hover:bg-white/15 p-3 rounded-2xl border-2 border-white/5 shadow-xl"
              >
                <page.icon className="h-6 w-5" />
                <span className={`ml-3 ${isExpanded ? "block" : "hidden"}`}>
                  {page.name}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <button
        onClick={toggleSidebar}
        className="flex size-15 items-center justify-center rounded-2xl border-2 border-white/5 bg-white/10 shadow-xl transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white/70 mt-auto"
      >
        {isExpanded ? (
          <PanelLeftClose className="h-6 w-80" />
        ) : (
          <PanelRightClose className="h-6 w-5" />
        )}
      </button>
    </aside>
  );
}

export default NavBar;
