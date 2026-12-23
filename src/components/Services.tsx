import { ArrowUpRight, Building2, Check, Shirt, Sparkles } from 'lucide-react';
import { whatsappUrl } from '@/lib/booking';

const services = [
  {
    icon: Shirt,
    title: 'Wash, Dry & Fold',
    desc: 'Daily laundry sorted, professionally washed, dried, folded, and ready for your wardrobe.',
    points: ['KES 140 per kg', 'Express available', 'Free pickup & delivery'],
  },
  {
    icon: Sparkles,
    title: 'Ironing & Steam Pressing',
    desc: 'Crisp shirts, trousers, dresses, uniforms, and special garments handled with a careful finish.',
    points: ['From KES 50 per piece', 'Steam pressing', 'Ready-to-wear finish'],
  },
  {
    icon: Building2,
    title: 'Bedding & Bulky Items',
    desc: 'Fresh bedding, towels, curtains, carpets, suits, wedding gowns, and more cleaned with care.',
    points: ['Per-piece rates', 'Express available', 'Ask for a quote'],
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#f7f8f2] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#475d0e]">What we do</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">Everything clean. Everything handled.</h2>
          <p className="mt-4 text-lg leading-relaxed text-stone-600">Wash, dry, iron, fold, and delivery services for busy homes, professionals, and businesses around Nairobi.</p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {services.map(({ icon: Icon, title, desc, points }) => (
            <div key={title} className="group flex flex-col rounded-2xl border border-[#e1e6cf] bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-[#475d0e]/10">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eef2df] text-[#475d0e] transition group-hover:bg-[#475d0e] group-hover:text-white">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-xl font-extrabold text-stone-900">{title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-stone-600">{desc}</p>
              <ul className="mt-5 space-y-2">
                {points.map((point) => (
                  <li key={point} className="flex items-center gap-2 text-sm font-medium text-stone-700">
                    <Check className="h-4 w-4 text-[#475d0e]" />
                    {point}
                  </li>
                ))}
              </ul>
              <a href={whatsappUrl({ kind: 'service', service: title })} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-[#475d0e] transition hover:text-[#35470a]">
                Book this service
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-[#dce5bd] bg-[#eef2df] p-6 text-center sm:p-8">
          <p className="text-base font-semibold text-[#35470a]">Free pickup and delivery in Muthiga, Kinoo, Regen, Kikuyu, and Gitaru.</p>
          <p className="mt-2 text-sm text-stone-700">We also operate across Waiyaki Way, Western Bypass, and Southern Bypass.</p>
        </div>
      </div>
    </section>
  );
}
