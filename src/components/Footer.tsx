import { MapPin, Phone, Clock, Star, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal border-t border-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-heading font-bold text-gold mb-4">IRAA</h3>
            <p className="text-cream/70 mb-4 leading-relaxed">
              Experience authentic flavors in a beautifully curated ambience at the heart of Himayatnagar.
            </p>
            <div className="flex items-center gap-2 text-gold">
              <Star className="fill-gold" size={18} />
              <span className="font-semibold">4.3</span>
              <span className="text-cream/60 text-sm">1000+ Reviews</span>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-heading font-semibold text-gold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'About', 'Menu', 'Gallery', 'Reviews', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-cream/70 hover:text-gold transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-heading font-semibold text-gold mb-4">Opening Hours</h4>
            <div className="space-y-2 text-cream/70">
              <div className="flex items-start gap-2">
                <Clock size={18} className="text-gold mt-0.5" />
                <div>
                  <p className="font-semibold text-cream">Monday - Sunday</p>
                  <p>11:00 AM - 11:30 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-heading font-semibold text-gold mb-4">Contact Info</h4>
            <ul className="space-y-3 text-cream/70">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="text-gold mt-0.5 flex-shrink-0" />
                <span>Aziz Nagar Cross Road, Himayatnagar, Telangana 500075</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} className="text-gold flex-shrink-0" />
                <a href="tel:08121834111" className="hover:text-gold transition-colors">
                  081218 34111
                </a>
              </li>
            </ul>

            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="bg-gold/10 hover:bg-gold/20 p-2 rounded-full transition-colors"
              >
                <Facebook className="text-gold" size={20} />
              </a>
              <a
                href="#"
                className="bg-gold/10 hover:bg-gold/20 p-2 rounded-full transition-colors"
              >
                <Instagram className="text-gold" size={20} />
              </a>
              <a
                href="#"
                className="bg-gold/10 hover:bg-gold/20 p-2 rounded-full transition-colors"
              >
                <Twitter className="text-gold" size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gold/20 pt-8 text-center text-cream/60">
          <p>© {currentYear} IRAA Restaurant | Designed with excellence</p>
        </div>
      </div>
    </footer>
  );
}
