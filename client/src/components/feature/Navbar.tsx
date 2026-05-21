import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";

interface DropdownItem {
  label: string;
  href: string;
}

interface NavItem {
  label: string;
  href?: string;
  children?: DropdownItem[];
}

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "ESG",
    children: [
      { label: "Sustainability", href: "/esg/sustainability" },
      { label: "Social Impact", href: "/esg/social-impact" },
      { label: "Governance", href: "/esg/governance" },
    ],
  },
  {
    label: "Investor",
    children: [
      { label: "Annual Reports", href: "/investor/annual-reports" },
      { label: "Presentations", href: "/investor/presentations" },
      { label: "Stock Information", href: "/investor/stock-information" },
    ],
  },
  {
    label: "Business",
    children: [
      { label: "Modepro", href: "/company/modepro" },
      { label: "RLFC", href: "/company/rlfc" },
      { label: "Extrovis", href: "/company/extrovis" },
    ],
  },
];

function DropdownMenu({
  item,
  isOpen,
  onToggle,
}: {
  item: NavItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        if (isOpen) onToggle();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onToggle]);

  if (!item.children) {
    return (
      <Link
        to={item.href || "#"}
        className={`nav-link text-sm font-medium ${location.pathname === item.href ? "text-accent" : ""}`}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={onToggle}
        className={`nav-link text-sm font-medium flex items-center gap-1.5 outline-none ${
          item.children.some((c) => location.pathname === c.href) ? "text-accent" : ""
        }`}
      >
        {item.label}
        <i
          className={`ri-arrow-down-s-line text-sm transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden z-50">
          {item.children.map((child) => (
            <Link
              key={child.href}
              to={child.href}
              onClick={onToggle}
              className={`block px-5 py-3 text-sm font-medium transition-colors hover:bg-gray-50 ${
                location.pathname === child.href ? "text-accent bg-accent/5" : "text-primary"
              }`}
            >
              {child.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpenDropdown, setMobileOpenDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
    setMobileOpenDropdown(null);
  }, [location.pathname]);

  return (
    <header className={`main-header ${scrolled ? "scrolled" : ""}`}>
      <div className="header-sticky">
        <nav className="navbar py-4">
          <div className="w-full px-4 md:px-6 lg:px-12 flex items-center justify-between">
            <Link to="/" className="navbar-brand">
              <img
                src="https://refexlifesciences.com/assets/RLS_Logo-Cbcp0GA1.png"
                alt="Refex Life Sciences"
                className="h-10"
              />
            </Link>

            <div className="hidden lg:flex items-center gap-10">
              <div className="nav-menu-wrapper flex items-center gap-8">
                {navItems.map((item) => (
                  <DropdownMenu
                    key={item.label}
                    item={item}
                    isOpen={openDropdown === item.label}
                    onToggle={() =>
                      setOpenDropdown(openDropdown === item.label ? null : item.label)
                    }
                  />
                ))}
              </div>
              <Link
                to="/contact"
                className="btn-default btn-highlighted text-xs px-5 py-2.5"
              >
                contact us
              </Link>
            </div>

            <button
              className="lg:hidden flex flex-col gap-1.5 p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              <span className="w-6 h-0.5 bg-[#071629] transition-all" />
              <span className="w-6 h-0.5 bg-[#071629] transition-all" />
              <span className="w-6 h-0.5 bg-[#071629] transition-all" />
            </button>
          </div>
        </nav>
      </div>

      {mobileOpen && (
        <div className="responsive-menu open lg:hidden">
          <div className="flex flex-col items-center gap-6 w-full px-8">
            {navItems.map((item) =>
              !item.children ? (
                <Link
                  key={item.label}
                  to={item.href || "#"}
                  className={`text-lg font-medium transition-colors ${
                    location.pathname === item.href ? "text-accent" : "text-[#071629] hover:text-accent"
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ) : (
                <div key={item.label} className="w-full text-center">
                  <button
                    onClick={() =>
                      setMobileOpenDropdown(
                        mobileOpenDropdown === item.label ? null : item.label
                      )
                    }
                    className={`text-lg font-medium hover:text-accent transition-colors flex items-center justify-center gap-2 w-full ${
                      item.children.some((c) => location.pathname === c.href) ? "text-accent" : "text-[#071629]"
                    }`}
                  >
                    {item.label}
                    <i
                      className={`ri-arrow-down-s-line transition-transform duration-200 ${
                        mobileOpenDropdown === item.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {mobileOpenDropdown === item.label && (
                    <div className="flex flex-col gap-3 mt-3">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          to={child.href}
                          className={`text-sm font-medium transition-colors ${
                            location.pathname === child.href
                              ? "text-accent"
                              : "text-gray-500 hover:text-accent"
                          }`}
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )
            )}
            <button
              className="absolute top-6 right-6 text-[#071629] text-2xl"
              onClick={() => setMobileOpen(false)}
            >
              <i className="ri-close-line" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}