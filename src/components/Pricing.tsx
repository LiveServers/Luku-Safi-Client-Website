import { ArrowUpRight, Check, Image as ImageIcon } from 'lucide-react';
import { whatsappUrl } from '@/lib/booking';

const memberships = [
  { name: 'Lite', price: 'KES 2,000', weight: '16 kg', detail: 'Ideal for one person', accent: false },
  { name: 'Standard', price: 'KES 3,600', weight: '30 kg', detail: 'Great for couples or small families', accent: true },
  { name: 'Family', price: 'KES 5,500', weight: '50 kg', detail: 'Suitable for larger households', accent: false },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#475d0e]">Price list</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">Clear rates. No surprises.</h2>
          <p className="mt-4 text-lg leading-relaxed text-stone-600">Every service is priced in Kenyan Shillings. Choose a membership for regular laundry or view our full per-item rates below.</p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-[#e1e6cf] bg-[#f7f8f2] p-3 shadow-sm">
            <img src="/574890051_18537239932016578_2193798970938037075_n.jpg" alt="Luku Safi Laundromat laundry price list" className="h-full max-h-[680px] w-full rounded-xl object-contain" />
            <p className="mt-3 flex items-center gap-2 px-2 pb-1 text-xs font-semibold text-stone-600"><ImageIcon className="h-4 w-4 text-[#475d0e]" /> Laundry, express, and steam pressing rates</p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-[#e1e6cf] bg-[#f7f8f2] p-3 shadow-sm">
            <img src="/580489498_18132791014467686_6783311817768487010_n.jpg" alt="Luku Safi Laundromat bedding and towel price list" className="h-full max-h-[680px] w-full rounded-xl object-contain" />
            <p className="mt-3 flex items-center gap-2 px-2 pb-1 text-xs font-semibold text-stone-600"><ImageIcon className="h-4 w-4 text-[#475d0e]" /> Bedding and towel rates</p>
          </div>
        </div>

        <div id="memberships" className="mt-24 scroll-mt-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#475d0e]">Luku Safi memberships</p>
              <h3 className="mt-2 text-3xl font-extrabold tracking-tight text-stone-900">Make laundry part of your routine</h3>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-stone-600">All memberships are valid for 30 days and include wash, dry, fold, and delivery service.</p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {memberships.map((membership) => (
              <div key={membership.name} className={`relative flex flex-col rounded-2xl p-7 ${membership.accent ? 'bg-[#475d0e] text-white shadow-xl shadow-[#475d0e]/25 md:-translate-y-2' : 'border border-[#e1e6cf] bg-white text-stone-900 shadow-sm'}`}>
                {membership.accent && <span className="absolute -top-3 left-6 rounded-full bg-[#d4e59a] px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-[#35470a]">Most popular</span>}
                <h4 className={`text-lg font-extrabold ${membership.accent ? 'text-[#f3f7e4]' : 'text-stone-900'}`}>{membership.name}</h4>
                <p className="mt-4 text-4xl font-extrabold tracking-tight">{membership.price}</p>
                <p className={`mt-1 text-lg font-bold ${membership.accent ? 'text-[#d4e59a]' : 'text-[#475d0e]'}`}>{membership.weight} / 30 days</p>
                <p className={`mt-3 flex-1 leading-relaxed ${membership.accent ? 'text-[#f3f7e4]' : 'text-stone-600'}`}>{membership.detail}</p>
                <div className={`mt-6 flex items-center gap-2 text-sm font-semibold ${membership.accent ? 'text-[#f3f7e4]' : 'text-stone-700'}`}><Check className={`h-4 w-4 ${membership.accent ? 'text-[#d4e59a]' : 'text-[#475d0e]'}`} /> Valid for 30 days</div>
                <a href={whatsappUrl({ kind: 'plan', plan: membership.name, price: membership.price })} target="_blank" rel="noopener noreferrer" className={`mt-7 inline-flex items-center justify-center gap-2 rounded-full py-3 text-sm font-bold transition ${membership.accent ? 'bg-white text-[#475d0e] hover:bg-[#f3f7e4]' : 'bg-[#475d0e] text-white hover:bg-[#35470a]'}`}>
                  Join {membership.name}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
