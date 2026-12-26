import { AnimatePresence, motion } from 'framer-motion';
import { X, HeartHandshake, HandCoins, Megaphone, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';

type Props = {
  open: boolean;
  onClose: () => void;
};

const ACTIONS = [
  {
    icon: HeartHandshake,
    title: 'Volunteer Your Time',
    body: 'Apply to support our programmes after a safeguarding review.',
    to: '/volunteer',
    cta: 'Volunteer',
  },
  {
    icon: HandCoins,
    title: 'Support a Child',
    body: 'Contribute toward education, nutrition and care for a vulnerable child.',
    href: 'mailto:[ contact email placeholder ]?subject=Supporting%20a%20child',
    cta: 'Give',
  },
  {
    icon: Users,
    title: 'Partner With Us',
    body: 'Schools, churches, businesses and NGOs — let us work together.',
    href: 'mailto:[ contact email placeholder ]?subject=Partnership',
    cta: 'Partner',
  },
  {
    icon: Megaphone,
    title: 'Advocate & Share',
    body: 'Help us tell the story. No child should be forgotten.',
    to: '/news',
    cta: 'Read',
  },
];

export default function GetInvolvedDrawer({ open, onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) {
      document.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-forest-900/70 backdrop-blur-sm"
            aria-hidden="true"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Get involved"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-md flex-col bg-ivory shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-charcoal/10 px-8 py-6">
              <p className="text-[11px] uppercase tracking-ultra text-forest">
                Get Involved
              </p>
              <button
                onClick={onClose}
                aria-label="Close panel"
                className="grid h-10 w-10 place-items-center rounded-full border border-charcoal/15 text-charcoal transition-colors hover:bg-forest hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-8 py-8">
              <h2 className="font-display text-4xl leading-tight">
                Join the work of hope.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-stone">
                There are four simple ways to stand with us. Every one of them
                changes a child's future.
              </p>

              <ul className="mt-10 space-y-6">
                {ACTIONS.map((a) => {
                  const Icon = a.icon;
                  const inner = (
                    <>
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-forest text-ivory">
                        <Icon size={18} />
                      </span>
                      <span className="flex-1">
                        <span className="block font-display text-xl leading-tight">
                          {a.title}
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-stone">
                          {a.body}
                        </span>
                        <span className="mt-3 inline-block text-[11px] uppercase tracking-ultra text-forest underline-grow">
                          {a.cta} →
                        </span>
                      </span>
                    </>
                  );
                  return (
                    <li key={a.title}>
                      {a.to ? (
                        <Link
                          to={a.to}
                          onClick={onClose}
                          className="group flex gap-5 border-b border-charcoal/10 pb-6 transition-opacity hover:opacity-80"
                        >
                          {inner}
                        </Link>
                      ) : (
                        <a
                          href={a.href}
                          className="group flex gap-5 border-b border-charcoal/10 pb-6 transition-opacity hover:opacity-80"
                        >
                          {inner}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-10 rounded-xl border border-gold/40 bg-gold/5 p-5">
                <p className="text-[11px] uppercase tracking-ultra text-gold">
                  Safeguarding first
                </p>
                <p className="mt-2 text-sm leading-relaxed text-charcoal">
                  Anyone seeking to work with children through the foundation
                  is subject to screening and approval. Applications are
                  reviewed by our safeguarding team before any contact with
                  children is permitted.
                </p>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}