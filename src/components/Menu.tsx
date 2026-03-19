import { useState } from 'react';
import { Leaf, Drumstick, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const menuData = {
  starters: [
    { name: 'Chicken 65', price: '₹220', type: 'non-veg', image: '/images/menu1.png' },
    { name: 'Paneer Tikka', price: '₹200', type: 'veg', image: '/images/menu2.png' },
    { name: 'Tandoori Chicken', price: '₹280', type: 'non-veg', image: '/images/menu3.png' },
    { name: 'Veg Spring Rolls', price: '₹150', type: 'veg', image: '/images/menu4.png' },
  ],
  biryani: [
    { name: 'Chicken Dum Biryani (Family Pack)', price: '₹850', type: 'non-veg', featured: true, image: '/images/menu3.png' },
    { name: 'Mutton Biryani', price: '₹350', type: 'non-veg', image: '/images/menu1.png' },
    { name: 'Veg Dum Biryani', price: '₹220', type: 'veg', image: '/images/menu2.png' },
    { name: 'Prawns Biryani', price: '₹380', type: 'non-veg', image: '/images/menu4.png' },
  ],
  mains: [
    { name: 'Butter Chicken', price: '₹320', type: 'non-veg', image: '/images/menu1.png' },
    { name: 'Paneer Butter Masala', price: '₹250', type: 'veg', image: '/images/menu2.png' },
    { name: 'Dal Makhani', price: '₹200', type: 'veg', image: '/images/menu4.png' },
    { name: 'Kadai Chicken', price: '₹300', type: 'non-veg', image: '/images/menu3.png' },
  ],
  beverages: [
    { name: 'Fresh Lime Soda', price: '₹80', type: 'veg', image: '/images/menu2.png' },
    { name: 'Sweet Lassi', price: '₹90', type: 'veg', image: '/images/menu4.png' },
    { name: 'Masala Chai', price: '₹40', type: 'veg', image: '/images/menu1.png' },
    { name: 'Fresh Fruit Juice', price: '₹100', type: 'veg', image: '/images/menu3.png' },
  ],
  desserts: [
    { name: 'Gulab Jamun', price: '₹80', type: 'veg', image: '/images/menu4.png' },
    { name: 'Kulfi', price: '₹90', type: 'veg', image: '/images/menu2.png' },
    { name: 'Rasmalai', price: '₹100', type: 'veg', image: '/images/menu1.png' },
    { name: 'Ice Cream (Assorted)', price: '₹120', type: 'veg', image: '/images/menu3.png' },
  ],
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function Menu() {
  const [activeTab, setActiveTab] = useState('biryani');

  const tabs = [
    { id: 'starters', label: 'Starters' },
    { id: 'biryani', label: 'Biryani Specials' },
    { id: 'mains', label: 'Main Course' },
    { id: 'beverages', label: 'Beverages' },
    { id: 'desserts', label: 'Desserts' },
  ];

  const currentMenu = menuData[activeTab as keyof typeof menuData];

  return (
    <section id="menu" className="py-20 bg-charcoal overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-gold mb-4">
            Our Menu
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-cream/80 text-lg max-w-2xl mx-auto">
            Discover our carefully curated selection of authentic flavors
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-sm font-semibold uppercase text-sm transition-all duration-300 transform hover:scale-105 ${activeTab === tab.id
                  ? 'bg-gold text-charcoal shadow-[0_0_15px_rgba(234,188,102,0.4)]'
                  : 'bg-teal text-cream hover:bg-teal-light'
                }`}
            >
              {tab.label}
            </button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -20 }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {currentMenu.map((item, index) => (
              <motion.div
                variants={itemVariants}
                key={index}
                className="bg-cream rounded-sm overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group relative"
              >
                {item.featured && (
                  <div className="absolute top-4 right-4 bg-gold text-charcoal px-3 py-1 rounded-full text-xs font-bold uppercase flex items-center gap-1 z-10 shadow-md">
                    <Star size={12} className="fill-charcoal" />
                    Featured
                  </div>
                )}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                </div>
                <div className="p-5 flex flex-col h-full bg-cream transform group-hover:-translate-y-1 transition-transform duration-300">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-heading font-semibold text-lg text-charcoal pr-2">
                      {item.name}
                    </h3>
                    {item.type === 'veg' ? (
                      <Leaf className="text-green-600 shrink-0" size={20} />
                    ) : (
                      <Drumstick className="text-red-600 shrink-0" size={20} />
                    )}
                  </div>
                  <div className="flex items-center justify-between mt-auto">
                    <p className="text-maroon font-bold text-xl">{item.price}</p>
                    <button className="text-gold hover:text-gold-dark text-sm font-bold uppercase tracking-wider relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-gold-dark hover:after:w-full after:transition-all after:duration-300">
                      Order Now
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-cream/60 mb-4">Order online via</p>
          <div className="flex justify-center gap-6">
            <div className="bg-cream px-6 py-3 rounded-sm font-semibold text-charcoal hover:bg-gold hover:text-charcoal transition-colors cursor-pointer shadow-md">
              Swiggy
            </div>
            <div className="bg-cream px-6 py-3 rounded-sm font-semibold text-charcoal hover:bg-gold hover:text-charcoal transition-colors cursor-pointer shadow-md">
              Zomato
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
