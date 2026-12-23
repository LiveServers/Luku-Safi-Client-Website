import { Instagram, Music2, MessageCircle, Waves } from 'lucide-react';
import { DISPLAY_PHONE_NUMBERS, INSTAGRAM_URL, TIKTOK_URL, whatsappUrl } from '@/lib/booking';

export default function Footer() {
  return (
    <footer className="border-t border-[#e1e6cf] bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <a href="#top" className="flex items-center gap-2.5"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#475d0e] text-white"><Waves className="h-5 w-5" /></span><span className="text-lg font-extrabold tracking-tight text-[#475d0e]">Luku Safi Laundromat</span></a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone-600">Wash, dry, iron, fold, and delivery services for Nairobi homes and businesses.</p>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-stone-900">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[{ label: 'Services', href: '#services' }, { label: 'Prices', href: '#pricing' }, { label: 'Memberships', href: '#memberships' }, { label: 'Coverage', href: '#coverage' }, { label: 'FAQ', href: '#faq' }, { label: 'Contact', href: '#contact' }].map((link) => <li key={link.href}><a href={link.href} className="font-medium text-stone-600 transition hover:text-[#475d0e]">{link.label}</a></li>)}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-stone-900">Get in touch</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-stone-600"><li>{DISPLAY_PHONE_NUMBERS.join(' / ')}</li><li>Monday–Saturday 8:00am–8:00pm</li><li>Sunday 8:00am–5:00pm</li></ul>
            <div className="mt-5 flex gap-3"><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eef2df] text-[#475d0e] transition hover:bg-[#475d0e] hover:text-white"><Instagram className="h-4 w-4" /></a>
              <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eef2df] text-[#475d0e] transition hover:bg-[#475d0e] hover:text-white"><Music2 className="h-4 w-4" /></a><a href={whatsappUrl({ kind: 'general' })} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eef2df] text-[#475d0e] transition hover:bg-[#475d0e] hover:text-white"><MessageCircle className="h-4 w-4" /></a></div>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#e1e6cf] pt-8 sm:flex-row"><p className="text-sm text-stone-500">&copy; {new Date().getFullYear()} Luku Safi Laundromat. All rights reserved.</p><a href={whatsappUrl({ kind: 'general' })} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-[#475d0e] transition hover:text-[#35470a]"><MessageCircle className="h-4 w-4" /> Book via WhatsApp</a></div>
      </div>
    </footer>
  );
}
