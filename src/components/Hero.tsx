import { ArrowRight, Clock3, MapPin, Sparkles, Truck } from 'lucide-react';
import { whatsappUrl } from '@/lib/booking';

const HERO_IMG = 'https://images.pexels.com/photos/8774570/pexels-photo-8774570.jpeg?auto=compress&cs=tinysrgb&w=1920';

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <img src={HERO_IMG} alt="Laundry team working with modern washing machines" className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#1e2806]/95 via-[#34420b]/85 to-[#475d0e]/45" />

      <div className="mx-auto flex max-w-7xl flex-col justify-center px-4 pb-20 pt-36 sm:px-6 sm:pb-28 sm:pt-48 lg:px-8 lg:pt-56">
        <div className="max-w-3xl">
          <div className="flex flex-wrap gap-3 text-sm font-semibold text-[#f3f7e4]">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 ring-1 ring-inset ring-white/20 backdrop-blur">
              <MapPin className="h-4 w-4 text-[#d4e59a]" />
              Muthiga · Kinoo · Regen · Kikuyu · Gitaru
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 ring-1 ring-inset ring-white/20 backdrop-blur">
              <Clock3 className="h-4 w-4 text-[#d4e59a]" />
              24hr service turnaround
            </span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Clean clothes,
            <br />
            <span className="text-[#d4e59a]">more time for life.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#f3f7e4] sm:text-xl">
            Luku Safi Laundromat washes, dries, irons, folds, and delivers your laundry with care. Book your pickup on WhatsApp and let laundry day take care of itself.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href={whatsappUrl({ kind: 'general' })} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 rounded-full bg-[#475d0e] px-7 py-3.5 text-base font-bold text-white shadow-xl shadow-black/20 transition hover:bg-[#5c760f]">
              Book a pickup
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="#pricing" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-7 py-3.5 text-base font-bold text-white ring-1 ring-inset ring-white/30 backdrop-blur transition hover:bg-white/20">
              View price list
            </a>
          </div>

          <dl className="mt-12 grid max-w-2xl gap-4 sm:grid-cols-3">
            {[
              { icon: Truck, stat: 'Free', label: 'pickup & delivery' },
              { icon: Sparkles, stat: '10,000+', label: 'kg washed' },
              { icon: Clock3, stat: 'Since 2024', label: 'serving Nairobi' },
            ].map(({ icon: Icon, stat, label }) => (
              <div key={label} className="flex items-center gap-3 rounded-xl bg-black/15 p-3 text-[#f3f7e4] backdrop-blur-sm">
                <Icon className="h-5 w-5 shrink-0 text-[#d4e59a]" />
                <div>
                  <dt className="font-extrabold text-white">{stat}</dt>
                  <dd className="text-xs text-[#e2ecc0]">{label}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
