import { Sparkles, Users, Heart, Palette } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: Sparkles,
    title: 'Authentic Flavors',
    description: 'Experience traditional recipes crafted with premium ingredients and time-honored techniques.',
  },
  {
    icon: Palette,
    title: 'Artistic Ambience',
    description: 'Immerse yourself in a beautifully designed space with curated paintings and rich colors.',
  },
  {
    icon: Heart,
    title: 'Friendly Service',
    description: 'Our warm and attentive staff ensure every visit feels welcoming and memorable.',
  },
  {
    icon: Users,
    title: 'Perfect for Gatherings',
    description: 'Ideal setting for family dinners, celebrations, and intimate gatherings with loved ones.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-maroon mb-4">
            Why Choose IRAA
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-charcoal/70 text-lg max-w-2xl mx-auto">
            More than just a restaurant - it's an experience
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                variants={itemVariants}
                key={index}
                className="bg-white p-8 rounded-sm shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 text-center group border border-transparent hover:border-gold/20"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gold/10 rounded-full mb-6 group-hover:bg-gold transition-colors duration-300 shadow-inner group-hover:shadow-[0_0_15px_rgba(234,188,102,0.5)]">
                  <Icon className="text-gold group-hover:text-white transition-colors duration-300" size={32} />
                </div>
                <h3 className="font-heading font-semibold text-xl text-charcoal mb-3 group-hover:text-maroon transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-charcoal/70 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
