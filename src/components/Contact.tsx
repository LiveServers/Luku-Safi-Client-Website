import { Clock, Instagram, Music2, MapPin, MessageCircle, Phone } from 'lucide-react';
import { DISPLAY_PHONE_NUMBERS, INSTAGRAM_URL, TIKTOK_URL, whatsappUrl } from '@/lib/booking';

export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-[#35470a]">
          <div className="grid lg:grid-cols-2">
            <div className="p-10 sm:p-14">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#d4e59a]">Book your next load</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Ready when you are.</h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-[#f3f7e4]">Send us a WhatsApp message and we will arrange your pickup, service, and delivery details.</p>
              <a href={whatsappUrl({ kind: 'general' })} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#d4e59a] px-8 py-4 text-base font-bold text-[#35470a] shadow-xl shadow-black/20 transition hover:bg-white"><MessageCircle className="h-5 w-5" /> Chat on WhatsApp</a>
              <dl className="mt-10 space-y-5">
                <div className="flex items-start gap-3 text-[#f3f7e4]"><Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#d4e59a]" /><span>{DISPLAY_PHONE_NUMBERS.join(' / ')}</span></div>
                <div className="flex items-start gap-3 text-[#f3f7e4]"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#d4e59a]" /><span>Free pickup & delivery in Muthiga, Kinoo, Regen, Kikuyu, and Gitaru. Serving Waiyaki Way, Western Bypass, and Southern Bypass.</span></div>
                <div className="flex items-start gap-3 text-[#f3f7e4]"><Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#d4e59a]" /><span>Monday–Saturday 8:00am–8:00pm · Sunday 8:00am–5:00pm</span></div>
              </dl>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#d4e59a] transition hover:text-white"><Instagram className="h-4 w-4" /> Follow @luku_safi_laundromat</a>
              <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="mt-3 flex w-fit items-center gap-2 text-sm font-bold text-[#d4e59a] transition hover:text-white"><Music2 className="h-4 w-4" /> TikTok @luku_safi_laundro</a>
            </div>
            <div className="relative min-h-80">
              <img src="https://images.pexels.com/photos/6869055/pexels-photo-6869055.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Customer receiving a delivery" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#35470a] via-[#35470a]/35 to-transparent" />
              <div className="absolute bottom-8 left-8 max-w-xs rounded-2xl bg-black/25 p-5 text-white backdrop-blur-sm"><p className="text-2xl font-extrabold">Wash. Dry. Iron. Fold. Deliver.</p><p className="mt-2 text-sm text-[#f3f7e4]">All the laundry care you need, handled by Luku Safi.</p></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
