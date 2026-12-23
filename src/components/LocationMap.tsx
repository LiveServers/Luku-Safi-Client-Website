import { ArrowUpRight, MapPin, Navigation } from 'lucide-react';

const ADDRESS = 'Ivory Business Park, Muthiga, Waiyaki Way';
const destination = encodeURIComponent(`${ADDRESS}, Kenya`);
const MAP_URL = `https://www.google.com/maps?q=${destination}&output=embed`;
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${destination}`;

const areas = ['Muthiga', 'Kinoo', 'Regen', 'Kikuyu', 'Gitaru'];

export default function LocationMap() {
  return (
    <section id="coverage" className="bg-[#f7f8f2] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#475d0e]">Pickup & delivery</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">We come to your side of town.</h2>
            <p className="mt-4 text-lg leading-relaxed text-stone-600">Free pickup and delivery within our core service areas, with routes running across Waiyaki Way, Western Bypass, and Southern Bypass.</p>

            <div className="mt-7 flex flex-wrap gap-2">
              {areas.map((area) => <span key={area} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-bold text-[#475d0e] shadow-sm ring-1 ring-[#dce5bd]"><MapPin className="h-3.5 w-3.5" />{area}</span>)}
            </div>

            <div className="mt-8 rounded-2xl border border-[#dce5bd] bg-[#eef2df] p-5">
              <div className="flex gap-3"><Navigation className="mt-0.5 h-5 w-5 shrink-0 text-[#475d0e]" /><p className="text-sm leading-relaxed text-stone-700">Not sure if your address is on our route? Send us your location on WhatsApp and we will confirm pickup and delivery availability.</p></div>
            </div>
            <p className="mt-6 font-bold text-stone-900">{ADDRESS}</p>
            <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-[#475d0e] transition hover:text-[#35470a]">Get directions on Google Maps <ArrowUpRight className="h-4 w-4" /></a>
          </div>

          <div className="overflow-hidden rounded-3xl border-8 border-white bg-stone-200 shadow-2xl shadow-[#475d0e]/15">
            <iframe title={`Luku Safi Laundromat at ${ADDRESS}`} src={MAP_URL} className="h-[420px] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </div>
    </section>
  );
}
