import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X, Waves } from 'lucide-react';
import { whatsappUrl } from '@/lib/booking';

const links = [
  { label: 'Services', href: '#services' },
  { label: 'Prices', href: '#pricing' },
  { label: 'Memberships', href: '#memberships' },
  { label: 'Coverage', href: '#coverage' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 shadow-lg shadow-[#475d0e]/10 backdrop-blur' : 'bg-transparent'}`}>
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <span className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${scrolled ? 'bg-[#475d0e] text-white' : 'bg-white/15 text-white backdrop-blur'}`}>
            <Waves className="h-5 w-5" />
          </span>
          <span className={`text-base font-extrabold tracking-tight transition-colors sm:text-lg ${scrolled ? 'text-[#475d0e]' : 'text-white'}`}>
            Luku Safi Laundromat
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className={`text-sm font-semibold transition-colors hover:text-[#475d0e] ${scrolled ? 'text-stone-700' : 'text-white/90'}`}>
              {link.label}
            </a>
          ))}
          <a href={whatsappUrl({ kind: 'general' })} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#475d0e] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-[#475d0e]/25 transition hover:bg-[#35470a] hover:shadow-lg">
            <MessageCircle className="h-4 w-4" />
            Book Pickup
          </a>
        </div>

        <button onClick={() => setOpen((value) => !value)} aria-label="Toggle menu" className={`rounded-lg p-2 transition-colors md:hidden ${scrolled ? 'text-[#475d0e] hover:bg-[#eef2df]' : 'text-white hover:bg-white/10'}`}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-stone-100 bg-white px-4 pb-4 pt-2 shadow-lg md:hidden">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-sm font-semibold text-stone-700 hover:bg-[#eef2df] hover:text-[#475d0e]">
              {link.label}
            </a>
          ))}
          <a href={whatsappUrl({ kind: 'general' })} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#475d0e] px-5 py-3 text-sm font-bold text-white">
            <MessageCircle className="h-4 w-4" />
            Book Pickup
          </a>
        </div>
      )}
    </header>
  );
}
