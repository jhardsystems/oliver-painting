import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { businessConfig, isWhatsappConfigured, whatsappLink } from "../config/business";
import { navigation, navigationCta } from "../data/navigation";
import { Button } from "./Button";
import { Logo } from "./Logo";
import { ease } from "./motion";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  const { pathname } = useLocation();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 320 && y > prev + 4 && !open);
    if (y < prev - 4) setHidden(false);
  });

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-ivory">
        Saltar para o conteúdo
      </a>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.5, ease }}
      >
        <div className={`transition-all duration-500 ${scrolled || open ? "py-3" : "py-5"}`}>
          <div className="container-x">
            <div
              className={`flex items-center justify-between rounded-full pl-5 pr-2.5 transition-all duration-500 ${
                scrolled && !open ? "border border-line/80 bg-paper/85 py-2 shadow-[var(--shadow-soft)] backdrop-blur-xl" : "border border-transparent py-2"
              }`}
            >
              <Link to="/" aria-label={`${businessConfig.name} — página inicial`} className="relative z-10">
                <Logo />
              </Link>

              <nav aria-label="Navegação principal" className="hidden lg:block">
                <ul className="flex items-center gap-1">
                  {navigation.map((item) => (
                    <li key={item.href}>
                      <NavLink
                        to={item.href}
                        end={item.href === "/"}
                        className={({ isActive }) =>
                          `relative rounded-full px-4 py-2 text-[0.9rem] font-medium transition-colors duration-300 ${
                            isActive ? "text-ink" : "text-muted hover:text-ink"
                          }`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            {item.label}
                            {isActive && (
                              <motion.span layoutId="nav-dot" className="absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-gold" transition={{ duration: 0.5, ease }} />
                            )}
                          </>
                        )}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="flex items-center gap-2">
                <span className="hidden sm:block">
                  <Button to={navigationCta.href} className="!min-h-11">
                    {navigationCta.label}
                  </Button>
                </span>
                <button
                  type="button"
                  className="relative z-10 grid size-11 place-items-center rounded-full border border-ink/15 bg-paper/70 text-ink lg:hidden"
                  aria-expanded={open}
                  aria-controls="menu-movel"
                  aria-label={open ? "Fechar menu" : "Abrir menu"}
                  onClick={() => setOpen((v) => !v)}
                >
                  {open ? <X className="size-5" /> : <Menu className="size-5" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-movel"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-40 flex flex-col bg-ivory lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease }}
          >
            <nav aria-label="Navegação móvel" className="container-x flex flex-1 flex-col justify-center pt-24">
              <ul className="space-y-1">
                {[...navigation, navigationCta].map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.06, duration: 0.7, ease }}
                    className="border-b border-line"
                  >
                    <NavLink
                      to={item.href}
                      end={item.href === "/"}
                      className={({ isActive }) => `flex items-baseline justify-between py-4 font-display text-[2.6rem] leading-none ${isActive ? "text-gold-deep" : "text-ink"}`}
                    >
                      {item.label}
                      <span className="font-sans text-xs tracking-[0.2em] text-muted">0{i + 1}</span>
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <motion.div
              className="container-x pb-10 pt-6 text-sm text-muted"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <p>{businessConfig.serviceArea}</p>
              {isWhatsappConfigured() && (
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block font-semibold text-ink">
                  Falar por WhatsApp →
                </a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
