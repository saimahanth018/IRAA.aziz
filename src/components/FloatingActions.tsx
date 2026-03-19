import { MessageCircle, Calendar } from 'lucide-react';

export default function FloatingActions() {
  const whatsappNumber = '918121834111';
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Hi! I'd like to know more about IRAA Restaurant`;

  return (
    <>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl hover:shadow-green-500/50 transition-all duration-200 z-40 hover:scale-110"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={28} />
      </a>

      <a
        href="#contact"
        className="fixed bottom-6 left-6 bg-gold hover:bg-gold-light text-charcoal px-6 py-3 rounded-full shadow-2xl hover:shadow-gold/50 transition-all duration-200 z-40 font-semibold uppercase text-sm flex items-center gap-2 md:hidden"
      >
        <Calendar size={20} />
        Reserve
      </a>
    </>
  );
}
