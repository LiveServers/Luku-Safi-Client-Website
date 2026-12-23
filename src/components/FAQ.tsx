import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { whatsappUrl } from '@/lib/booking';

const questions = [
  { question: 'Which areas do you cover?', answer: 'We offer free pickup and delivery within Muthiga, Kinoo, Regen, Kikuyu, and Gitaru. We also operate across Waiyaki Way, Western Bypass, and Southern Bypass. Send us your location on WhatsApp and we will confirm your route.' },
  { question: 'How do I book a pickup?', answer: 'Tap any Book Pickup button on this site to open WhatsApp. Tell us your location, the items you need cleaned, and your preferred pickup time. Our team will confirm the details with you.' },
  { question: 'How long does the service take?', answer: 'Our service turnaround is 24 hours, with express service available for items that need priority handling. We will confirm the expected delivery time when you book.' },
  { question: 'What are your operating hours?', answer: 'Our customer service hours are Monday to Saturday from 8:00am to 8:00pm, and Sunday from 8:00am to 5:00pm.' },
  { question: 'Do you offer memberships?', answer: 'Yes. Lite is KES 2,000 for 16kg, Standard is KES 3,600 for 30kg, and Family is KES 5,500 for 50kg. Each membership is valid for 30 days.' },
  { question: 'How do you price special items?', answer: 'Daily laundry is priced per kilogram, while items such as shirts, suits, bedding, curtains, carpets, gowns, and towels are priced per piece. Our full rate sheets are shown above.' },
];

export default function FAQ() {
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  return (
    <section id="faq" className="py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#475d0e]">Questions, answered</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">Good to know before you book</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-stone-600">Everything you need to know about pickup, pricing, memberships, and delivery.</p>
        </div>

        <div className="mt-12 divide-y divide-[#e1e6cf] rounded-2xl border border-[#e1e6cf] bg-white px-6 shadow-sm sm:px-8">
          {questions.map(({ question, answer }) => {
            const isOpen = openQuestion === question;
            return (
              <div key={question}>
                <button type="button" onClick={() => setOpenQuestion(isOpen ? null : question)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-6 py-5 text-left text-base font-bold text-stone-900 transition hover:text-[#475d0e]">
                  <span>{question}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-[#475d0e] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && <p className="-mt-1 max-w-3xl pb-5 pr-8 leading-relaxed text-stone-600">{answer}</p>}
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center"><a href={whatsappUrl({ kind: 'general' })} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#475d0e] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#35470a]"><MessageCircle className="h-4 w-4" /> Ask us on WhatsApp</a></div>
      </div>
    </section>
  );
}
