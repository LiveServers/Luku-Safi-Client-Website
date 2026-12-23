import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { whatsappUrl } from '@/lib/booking';

export default function WhatsAppFab() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a href={whatsappUrl({ kind: 'general' })} target="_blank" rel="noopener noreferrer" aria-label="Book on WhatsApp" className={`fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#475d0e] text-white shadow-xl shadow-[#475d0e]/30 transition-all duration-300 hover:scale-110 hover:bg-[#35470a] ${visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'}`}>
      <MessageCircle className="h-7 w-7" />
      <span className="absolute -right-1 -top-1 flex h-4 w-4"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d4e59a] opacity-60" /><span className="relative inline-flex h-4 w-4 rounded-full border-2 border-white bg-[#d4e59a]" /></span>
    </a>
  );
}
