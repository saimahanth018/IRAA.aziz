import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-20 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="order-2 md:order-1"
          >
            <div className="relative h-96 md:h-[500px] rounded-sm overflow-hidden shadow-2xl group">
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
                src="/images/about.png"
                alt="IRAA Restaurant Interior"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon/50 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300"></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
            className="order-1 md:order-2"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-maroon mb-6">
              Crafting Memorable Dining Experiences
            </h2>
            <div className="w-20 h-1 bg-gold mb-6"></div>
            <p className="text-lg text-charcoal/80 mb-6 leading-relaxed">
              At IRAA, we believe dining is an art form. Step into our thoughtfully designed space where every detail tells a story - from the curated paintings adorning our walls to the rich, welcoming colors of our seating arrangements.
            </p>
            <p className="text-lg text-charcoal/80 mb-6 leading-relaxed">
              Our warm and attentive staff ensure that every guest feels at home, whether you're here for an intimate family gathering or celebrating special moments with loved ones. The ambience sets the stage, but it's the authentic flavors and heartfelt hospitality that make the experience truly unforgettable.
            </p>
            <p className="text-lg text-charcoal/80 mb-8 leading-relaxed">
              Perfect for families, couples, and small gatherings, IRAA offers a sanctuary where taste meets elegance in the heart of Himayatnagar.
            </p>
            <a
              href="#menu"
              className="inline-block bg-maroon text-cream px-8 py-4 rounded-sm font-semibold uppercase text-sm hover:bg-maroon-dark transition-all duration-300 transform hover:-translate-y-1 shadow-[0_10px_20px_rgba(74,20,35,0.2)] hover:shadow-[0_15px_25px_rgba(74,20,35,0.3)]"
            >
              Discover Our Menu
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
