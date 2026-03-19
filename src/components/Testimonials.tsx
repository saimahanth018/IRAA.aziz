import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    name: 'Priya Sharma',
    rating: 5,
    text: 'The ambience is sooo good… loved the paintings and seating colors… 10/10 experience. The Chicken Dum Biryani was absolutely delicious!',
  },
  {
    name: 'Rajesh Kumar',
    rating: 5,
    text: 'Best restaurant in Himayatnagar! Perfect place for family gatherings. The staff is incredibly welcoming and the food quality is consistently excellent.',
  },
  {
    name: 'Anita Reddy',
    rating: 5,
    text: 'Loved everything about IRAA - from the elegant decor to the mouthwatering dishes. The Paneer Butter Masala is a must-try. Highly recommended!',
  },
  {
    name: 'Mohammed Ali',
    rating: 4,
    text: 'Great food and amazing atmosphere. The biryani is authentic and flavorful. Service could be a bit faster during peak hours, but overall a wonderful experience.',
  },
  {
    name: 'Sneha Patel',
    rating: 5,
    text: 'Celebrated my anniversary here and it was perfect! The ambience, food, and service exceeded our expectations. Thank you IRAA for making it special.',
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const next = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      next();
    }, 5000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const current = testimonials[currentIndex];

  const variants = {
    enter: (direction: number) => {
      return {
        x: direction > 0 ? 100 : -100,
        opacity: 0
      };
    },
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => {
      return {
        zIndex: 0,
        x: direction < 0 ? 100 : -100,
        opacity: 0
      };
    }
  };

  return (
    <section id="reviews" className="py-20 bg-charcoal">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-gold mb-4">
            Guest Reviews
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-6"></div>
          <div className="inline-flex items-center gap-3 bg-gold/10 backdrop-blur-sm border border-gold/30 px-6 py-3 rounded-full hover:bg-gold/20 transition-colors cursor-default">
            <Star className="text-gold fill-gold" size={24} />
            <span className="text-gold font-bold text-2xl">4.3</span>
            <span className="text-cream">Based on 1000+ reviews</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative bg-teal/30 backdrop-blur-sm p-8 md:p-12 rounded-sm shadow-2xl overflow-hidden min-h-[350px] flex flex-col justify-center border border-teal/20"
        >
          <div className="flex justify-center mb-6 z-10">
            {[...Array(current.rating)].map((_, i) => (
              <Star key={i} className="text-gold fill-gold drop-shadow-md" size={24} />
            ))}
          </div>

          <div className="relative flex-grow flex items-center justify-center w-full">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 }
                }}
                className="w-full text-center absolute"
              >
                <p className="text-cream text-lg md:text-xl md:px-12 mb-8 leading-relaxed italic drop-shadow-md">
                  "{current.text}"
                </p>
                <p className="text-gold font-semibold text-lg tracking-wide uppercase">
                  - {current.name}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-4 mt-16 z-10">
            <button
              onClick={prev}
              className="bg-gold/20 hover:bg-gold text-gold hover:text-charcoal p-3 rounded-full transition-all duration-300 shadow-lg"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={next}
              className="bg-gold/20 hover:bg-gold text-gold hover:text-charcoal p-3 rounded-full transition-all duration-300 shadow-lg"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          <div className="flex justify-center gap-3 mt-8 z-10">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={`h-2 rounded-full transition-all duration-300 ${index === currentIndex ? 'bg-gold w-8 shadow-[0_0_8px_rgba(234,188,102,0.8)]' : 'bg-gold/30 w-2 hover:bg-gold/50'
                  }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
