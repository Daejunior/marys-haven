import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Twitter, Mail } from 'lucide-react';

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/news', label: 'News' },
  { to: '/volunteer', label: 'Volunteer' },
];

export default function Footer() {
  return (
    <footer className="bg-forest text-ivory">
      <div className="mx-auto max-w-8xl px-6 py-20 md:px-10 md:py-28">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <img
              src="/assets/logo-seal.png"
              alt="Mary's Haven of Hope International Foundation"
              className="h-28 w-28 md:h-32 md:w-32"
            />
            <p className="mt-8 font-display text-3xl leading-tight md:text-4xl">
              Every child deserves
              <br />
              a home, love
              <br />
              and a future.
            </p>
            <p className="mt-8 max-w-md text-sm leading-relaxed text-ivory/70">
              Mary's Haven of Hope International Foundation is a humanitarian
              foundation in Ado-Ekiti, Ekiti State, Nigeria, committed to
              protecting children and empowering families with dignity.
            </p>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="text-[11px] uppercase tracking-ultra text-gold">
              Navigate
            </p>
            <ul className="mt-6 space-y-3">
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-ivory/80 underline-grow hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] uppercase tracking-ultra text-gold">
              Contact
            </p>
            <ul className="mt-6 space-y-3 text-sm text-ivory/80">
              <li>Ado-Ekiti, Ekiti State, Nigeria</li>
              <li>
                <a
                  href="mailto:hello@maryshavenofhope.org"
                  className="underline-grow hover:text-ivory"
                >
                  hello@maryshavenofhope.org
                </a>
              </li>
              <li className="text-ivory/50">[ Phone number placeholder ]</li>
            </ul>

            <p className="mt-8 text-[11px] uppercase tracking-ultra text-gold">
              Newsletter
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-4 flex items-center gap-3 border-b border-ivory/30 pb-3"
            >
              <Mail size={16} className="text-ivory/60 shrink-0" />
              <input
                type="email"
                required
                placeholder="Your email"
                aria-label="Email address"
                className="w-full bg-transparent text-sm text-ivory placeholder:text-ivory/40 outline-hidden"
              />
              <button
                type="submit"
                className="text-[11px] uppercase tracking-ultra text-gold hover:text-ivory"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="hairline-gold mt-16 mb-8" />

        <div className="flex flex-col-reverse gap-6 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-ivory/50">
            © {new Date().getFullYear()} Mary's Haven of Hope International
            Foundation. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              to="/"
              className="text-xs text-ivory/60 underline-grow hover:text-ivory"
            >
              Privacy Policy
            </Link>
            <Link
              to="/"
              className="text-xs text-ivory/60 underline-grow hover:text-ivory"
            >
              Child Safeguarding Policy
            </Link>
            <Link
              to="/admin"
              className="text-xs text-ivory/30 underline-grow hover:text-ivory"
            >
              Admin
            </Link>
            <div className="flex items-center gap-4">
              <a
                href="#"
                aria-label="Instagram"
                className="text-ivory/60 hover:text-gold transition-colors"
              >
                <Instagram size={16} />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="text-ivory/60 hover:text-gold transition-colors"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="text-ivory/60 hover:text-gold transition-colors"
              >
                <Twitter size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}