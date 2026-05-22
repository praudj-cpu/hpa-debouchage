import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";

const NAV = [
  { label: "Canalisation", to: "/" },
  { label: "WC", to: "/debouchage-wc/" },
  { label: "Évier", to: "/debouchage-evier/" },
  { label: "Hauts-de-Seine 92", to: "/debouchage-canalisation-92-hauts-de-seine/" },
  { label: "Toutes nos villes", to: "/toutes-nos-villes/" },
  { label: "Contact", to: "/contact/" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur border-b border-ink-100">
      <div className="container-px flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 grid place-items-center text-white font-bold shadow-soft">
            H
          </div>
          <div className="leading-tight">
            <div className="font-display font-bold text-ink-900 text-lg">HPA Débouchage</div>
            <div className="text-[11px] text-ink-500 uppercase tracking-wider">Plombier 24/7</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `px-3 py-2 rounded-full text-sm font-medium transition ${
                  isActive
                    ? "bg-brand-50 text-brand-700"
                    : "text-ink-700 hover:text-ink-900 hover:bg-ink-50"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="tel:+33667282828"
            className="btn-primary hidden md:inline-flex"
            aria-label="Appeler HPA Débouchage"
          >
            <Phone className="h-4 w-4" />
            06.67.28.28.28
          </a>
          <button
            className="lg:hidden p-2 rounded-full hover:bg-ink-50"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-ink-100 bg-white">
          <div className="container-px py-4 flex flex-col gap-1">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl text-sm font-medium ${
                    isActive ? "bg-brand-50 text-brand-700" : "text-ink-700 hover:bg-ink-50"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a href="tel:+33667282828" className="btn-primary mt-2 md:hidden">
              <Phone className="h-4 w-4" />
              06.67.28.28.28
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
