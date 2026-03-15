import { motion } from "framer-motion";
import { ShoppingCart, Menu } from "lucide-react";
import heroImg from "@/assets/hero-food.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      
      {/* Background */}
      <img
        src={heroImg}
        alt="Lækker pizza, kebab og burgere"
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />

      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{ background: "var(--hero-overlay)" }}
      />

      {/* Content */}
      <div className="relative z-10 container text-center px-4">
        
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl text-primary-foreground mb-4 leading-tight"
        >
          Nico's Pizza Kebab House
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-base md:text-xl text-primary-foreground/80 mb-8 max-w-xl mx-auto font-body"
        >
          Frisk Pizza, Kebab & Burgere i Horsens
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          
          {/* Menu */}
          <motion.a
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            href="#menu"
            className="inline-flex items-center gap-2 px-6 py-3 
            rounded-full bg-white/90 text-black
            text-sm font-semibold
            shadow-md backdrop-blur-md
            hover:bg-white transition"
          >
            <Menu size={16} />
            Se Menu
          </motion.a>

          {/* Order */}
          <motion.a
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            href="#bestil"
            className="inline-flex items-center gap-2 px-6 py-3 
            rounded-full bg-primary text-primary-foreground
            text-sm font-semibold
            shadow-md hover:shadow-lg
            transition"
          >
            <ShoppingCart size={16} />
            Bestil
          </motion.a>

        </motion.div>

      </div>
    </section>
  );
};

export default HeroSection;