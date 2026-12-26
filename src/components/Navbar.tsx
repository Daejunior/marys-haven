import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import GetInvolvedDrawer from './GetInvolvedDrawer';

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/news', label: 'News' },
  { to: '/volunteer', label: 'Volunteer' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pathname } = useLocation();

  const overHero = pathname === '/' && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-lux ${
          overHero
            ? 'bg-transparent text-ivory'
            : 'bg-ivory/90 backdrop-blur-md text-charcoal border-b border-charcoal/10'
        }`}
      >
        <div className="mx-auto flex max-w-8xl items-center justify-between px-6 py-4 md:px-10 md:py-5">
          <Link to="/" className="flex items-center gap-3" aria-label="Mary's Haven of Hope — Home">
            <img
              src="/assets/logo-seal.png"
              alt=""
              aria-hidden="true"
              className="h-11 w-11 md:h-12 md:w-12"
            />
            <span className="leading-tight">
              <span className="block font-display text-[15px] tracking-tight md:text-base">
                Mary's Haven of Hope
              </span>
              <span className="block text-[10px] uppercase tracking-ultra opacity-70">
                International Foundation
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-9 md:flex">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-[13px] uppercase tracking-widest font-medium underline-grow ${
                    isActive ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className={`relative z-[55] cursor-pointer ml-2 px-5 py-3 text-[12px] uppercase tracking-widest font-medium transition-colors ${
                overHero
                  ? 'bg-ivory text-forest hover:bg-gold'
                  : 'bg-forest text-ivory hover:bg-forest-700'
              }`}
            >
              Get Involved
            </button>
          </nav>

          <button
            className="md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[45] bg-forest text-ivory md:hidden"
          >
            <div className="flex h-full flex-col justify-between px-6 pb-10 pt-32">
              <nav className="flex flex-col gap-6">
                {NAV.map((item, i) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 * i, duration: 0.5 }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMenuOpen(false)}
                      className="block font-display text-4xl"
                    >
                      {item.label}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              <div>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setDrawerOpen(true);
                  }}
                  className="w-full bg-gold px-6 py-4 text-[12px] uppercase tracking-widest font-medium text-forest transition-colors hover:bg-ivory"
                >
                  Get Involved
                </button>
                <div className="hairline-gold mt-6 mb-4" />
                <p className="text-xs uppercase tracking-ultra text-ivory/60">
                  Ado-Ekiti · Ekiti State · Nigeria
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <GetInvolvedDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}