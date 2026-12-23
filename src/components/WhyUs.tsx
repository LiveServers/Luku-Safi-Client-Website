import { CalendarDays, MapPin, Phone, ShieldCheck } from 'lucide-react';

const FEATURES_IMG = 'https://images.pexels.com/photos/33569519/pexels-photo-33569519.jpeg?auto=compress&cs=tinysrgb&w=1200';

export default function WhyUs() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <img src={FEATURES_IMG} alt="Smiling Kenyan woman in Nairobi" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-2xl shadow-[#475d0e]/20" />
            <div className="absolute -bottom-6 -right-4 rounded-2xl bg-[#475d0e] px-6 py-5 text-white shadow-xl sm:right-8">
              <p className="text-3xl font-extrabold">10,000+</p>
              <p className="text-sm text-[#e2ecc0]">kilograms washed</p>
            </div>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#475d0e]">Why Luku Safi</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">Two years of getting the details right</h2>
            <p className="mt-4 text-lg leading-relaxed text-stone-600">Since 19 June 2024, Luku Safi Laundromat has helped homes and businesses stay fresh, organised, and ready for what matters next.</p>
            <ul className="mt-8 space-y-5">
              {[
                { icon: MapPin, title: 'Pickup and delivery that fits your route', desc: 'Free within Muthiga, Kinoo, Regen, Kikuyu, and Gitaru, with service along Waiyaki Way, Western Bypass, and Southern Bypass.' },
                { icon: CalendarDays, title: 'A service built around your schedule', desc: 'We offer a 24-hour service turnaround with express options, while our customer support hours keep booking simple and personal.' },
                { icon: ShieldCheck, title: 'Care for everyday and special items', desc: 'From daily laundry and shirts to bedding, suits, curtains, carpets, and gowns, every item gets the right attention.' },
                { icon: Phone, title: 'Real people on WhatsApp', desc: 'No account or app to download. Message either of our Luku Safi numbers and we will help arrange your order.' },
              ].map(({ icon: Icon, title, desc }) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eef2df] text-[#475d0e]"><Icon className="h-5 w-5" /></span>
                  <div><h3 className="font-bold text-stone-900">{title}</h3><p className="mt-1 leading-relaxed text-stone-600">{desc}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
