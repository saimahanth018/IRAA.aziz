import { Star, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/hero.png')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
      </motion.div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 bg-gold/20 backdrop-blur-sm border border-gold/30 px-4 py-2 rounded-full mb-6"
        >
          <Star className="text-gold fill-gold" size={18} />
          <span className="text-gold font-semibold">4.3</span>
          <span className="text-cream text-sm">| 1000+ Happy Guests</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-4xl sm:text-5xl md:text-7xl font-heading font-bold text-cream mb-6 leading-tight"
        >
          Where Flavor Meets <span className="text-gold">Elegance</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg sm:text-xl text-cream/90 mb-10 max-w-3xl mx-auto leading-relaxed"
        >
          Experience authentic taste in a beautifully curated ambience at IRAA Restaurant, Himayatnagar.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full"
        >
          <a
            href="#contact"
            className="bg-gold text-charcoal px-8 py-4 rounded-sm font-semibold uppercase text-sm hover:bg-gold-light transition-all duration-300 transform hover:-translate-y-1 shadow-[0_0_20px_rgba(234,188,102,0.3)] hover:shadow-[0_0_30px_rgba(234,188,102,0.5)] w-full sm:w-auto text-center"
          >
            Reserve a Table
          </a>
          <a
            href="#menu"
            className="border-2 border-gold text-gold px-8 py-4 rounded-sm font-semibold uppercase text-sm hover:bg-gold hover:text-charcoal transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto text-center"
          >
            View Menu
          </a>
        </motion.div>
      </div>

      <motion.a
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        href="#about"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gold animate-bounce cursor-pointer hover:text-gold-light transition-colors"
      >
        <ChevronDown size={40} />
      </motion.a>
    </section>
  );
}
