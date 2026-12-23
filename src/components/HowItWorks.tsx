import { MessageCircle, PackageCheck, Truck } from 'lucide-react';
import { whatsappUrl } from '@/lib/booking';

const steps = [
  { icon: MessageCircle, step: '1', title: 'Book on WhatsApp', desc: 'Tell us what you need cleaned, your location, and when you would like us to collect.' },
  { icon: PackageCheck, step: '2', title: 'We clean with care', desc: 'We wash, dry, iron, fold, and package your items according to the service you choose.' },
  { icon: Truck, step: '3', title: 'We deliver fresh', desc: 'Your clean laundry comes back ready to wear, with pickup and delivery free in our service areas.' },
];

export default function HowItWorks() {
  return (
    <section id="how" className="relative isolate overflow-hidden bg-[#2d3b08] py-24">
      <div className="absolute inset-0 -z-10 opacity-20" style={{ backgroundImage: "url('https://images.pexels.com/photos/8774441/pexels-photo-8774441.jpeg?auto=compress&cs=tinysrgb&w=1600')", backgroundSize: 'cover', backgroundPosition: 'center' }} />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#2d3b08]/95 via-[#35470a]/90 to-[#2d3b08]/98" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#d4e59a]">How it works</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Laundry day, made simple.</h2>
          <p className="mt-4 text-lg leading-relaxed text-[#f3f7e4]">One message, three easy steps, and more time back in your day.</p>
        </div>
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {steps.map(({ icon: Icon, step, title, desc }, index) => (
            <div key={title} className="relative text-center">
              {index < steps.length - 1 && <div className="absolute left-[calc(50%+3.5rem)] top-9 hidden h-px w-[calc(100%-7rem)] bg-[#8ca53c]/60 md:block" />}
              <div className="relative mx-auto flex h-[72px] w-[72px] items-center justify-center rounded-2xl bg-white/10 ring-1 ring-inset ring-[#d4e59a]/50 backdrop-blur"><Icon className="h-8 w-8 text-[#d4e59a]" /><span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#d4e59a] text-xs font-extrabold text-[#35470a]">{step}</span></div>
              <h3 className="mt-6 text-xl font-extrabold text-white">{title}</h3>
              <p className="mx-auto mt-3 max-w-xs leading-relaxed text-[#f3f7e4]">{desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 text-center"><a href={whatsappUrl({ kind: 'general' })} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#d4e59a] px-8 py-4 text-base font-bold text-[#35470a] shadow-xl shadow-black/20 transition hover:bg-white"><MessageCircle className="h-5 w-5" /> Start on WhatsApp</a></div>
      </div>
    </section>
  );
}
