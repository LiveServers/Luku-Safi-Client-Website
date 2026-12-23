import { ArrowUpRight, Instagram, Music2, Star, ThumbsUp } from 'lucide-react';
import { INSTAGRAM_URL, TIKTOK_URL, whatsappUrl } from '@/lib/booking';

const highlights = [
  { title: '10,000+ kg washed', desc: 'A growing record of laundry handled for Nairobi homes and businesses.' },
  { title: 'Serving since June 2024', desc: 'Over two years of showing up with reliable cleaning and delivery.' },
  { title: 'Made for repeat customers', desc: 'Memberships for individuals, couples, small families, and larger households.' },
];

export default function Testimonials() {
  return (
    <section className="bg-[#f7f8f2] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#475d0e]">The Luku Safi difference</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">A cleaner routine starts here</h2>
            <p className="mt-4 text-lg leading-relaxed text-stone-600">We are building a service our customers can return to week after week — convenient, careful, and clear about what you pay.</p>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-stone-800 shadow-sm ring-1 ring-[#e1e6cf]"><Star className="h-4 w-4 fill-[#d29b27] text-[#d29b27]" /> Trusted local service</div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {highlights.map(({ title, desc }) => (
            <div key={title} className="rounded-2xl border border-[#e1e6cf] bg-white p-7 shadow-sm">
              <ThumbsUp className="h-7 w-7 text-[#475d0e]" />
              <h3 className="mt-5 text-xl font-extrabold text-stone-900">{title}</h3>
              <p className="mt-3 leading-relaxed text-stone-600">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#dce5bd] bg-[#eef2df] p-6 sm:flex-row sm:items-center sm:p-8">
          <div><p className="font-extrabold text-[#35470a]">See what Luku Safi is sharing</p><p className="mt-1 text-sm text-stone-700">Follow our latest laundry work, updates, and customer moments on Instagram and TikTok.</p></div>
          <div className="flex flex-wrap gap-3">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#475d0e] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#35470a]"><Instagram className="h-4 w-4" /> Visit Instagram <ArrowUpRight className="h-4 w-4" /></a>
            <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#475d0e] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#35470a]"><Music2 className="h-4 w-4" /> Visit TikTok <ArrowUpRight className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
