import { useState } from 'react';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    guests: '2',
    date: '',
    time: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMessage = `Hi! I'd like to reserve a table.\nName: ${formData.name}\nPhone: ${formData.phone}\nGuests: ${formData.guests}\nDate: ${formData.date}\nTime: ${formData.time}\nMessage: ${formData.message}`;
    const whatsappUrl = `https://wa.me/918121834111?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 bg-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-gold mb-4">
            Reserve Your Table
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-cream/80 text-lg max-w-2xl mx-auto">
            Book your dining experience at IRAA Restaurant
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-heading font-semibold text-gold mb-6">
              Contact Information
            </h3>

            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="bg-gold/10 p-3 rounded-full">
                  <MapPin className="text-gold" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-cream mb-1">Address</h4>
                  <p className="text-cream/70">
                    Aziz Nagar Cross Road<br />
                    Himayatnagar, Telangana 500075
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-gold/10 p-3 rounded-full">
                  <Phone className="text-gold" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-cream mb-1">Phone</h4>
                  <a href="tel:08121834111" className="text-cream/70 hover:text-gold transition-colors">
                    081218 34111
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-gold/10 p-3 rounded-full">
                  <Clock className="text-gold" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-cream mb-1">Opening Hours</h4>
                  <p className="text-cream/70">
                    Monday - Sunday<br />
                    11:00 AM - 11:30 PM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-gold/10 p-3 rounded-full">
                  <Mail className="text-gold" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-cream mb-1">Services</h4>
                  <p className="text-cream/70">
                    Dine-in • Takeaway • Delivery
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-sm overflow-hidden shadow-2xl h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.2!2d78.4747!3d17.4065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDI0JzIzLjQiTiA3OMKwMjgnMjguOSJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                title="IRAA Restaurant Location"
              ></iframe>
            </div>
          </div>

          <div>
            <form onSubmit={handleSubmit} className="bg-teal/30 backdrop-blur-sm p-8 rounded-sm shadow-2xl">
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-cream font-semibold mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-sm bg-cream/10 border border-cream/20 text-cream placeholder-cream/50 focus:outline-none focus:border-gold transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-cream font-semibold mb-2">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-sm bg-cream/10 border border-cream/20 text-cream placeholder-cream/50 focus:outline-none focus:border-gold transition-colors"
                    placeholder="Your phone"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-6 mb-6">
                <div>
                  <label className="block text-cream font-semibold mb-2">
                    Guests *
                  </label>
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-sm bg-cream/10 border border-cream/20 text-cream focus:outline-none focus:border-gold transition-colors"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                      <option key={num} value={num} className="bg-charcoal">{num}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-cream font-semibold mb-2">
                    Date *
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-sm bg-cream/10 border border-cream/20 text-cream focus:outline-none focus:border-gold transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-cream font-semibold mb-2">
                    Time *
                  </label>
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-sm bg-cream/10 border border-cream/20 text-cream focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-cream font-semibold mb-2">
                  Special Requests
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 rounded-sm bg-cream/10 border border-cream/20 text-cream placeholder-cream/50 focus:outline-none focus:border-gold transition-colors resize-none"
                  placeholder="Any special requirements?"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gold text-charcoal px-8 py-4 rounded-sm font-semibold uppercase hover:bg-gold-light transition-all duration-200 shadow-2xl hover:shadow-gold/50"
              >
                Confirm Reservation
              </button>

              <p className="text-cream/60 text-sm text-center mt-4">
                Limited tables on weekends - Book early!
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
