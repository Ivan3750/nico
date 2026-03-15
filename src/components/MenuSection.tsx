import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Plus, ImageIcon } from "lucide-react";
import menuData from "@/data/menu.json";

interface MenuItem {
  name: string;
  desc: string;
  price: string;
  popular?: boolean;
}

interface Category {
  id: string;
  name: string;
  items: MenuItem[];
}

const categories: Category[] = menuData.categories;

const PhotoPlaceholder = ({ name }: { name: string }) => (
  <div className="w-full h-full bg-muted flex flex-col items-center justify-center gap-1">
    <ImageIcon className="w-6 h-6 text-muted-foreground/50" />
    <span className="text-[8px] text-muted-foreground/40 font-medium uppercase tracking-wider">Foto</span>
  </div>
);

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState("popular");
  const tabsRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (tabsRef.current) {
        const rect = tabsRef.current.getBoundingClientRect();
        setIsSticky(rect.top <= 64);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToCategory = (id: string) => {
    setActiveCategory(id);
    const el = sectionRefs.current[id];
    if (el) {
      const offset = 140;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section id="menu" className="py-16 bg-background">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-4xl md:text-5xl text-center mb-2"
        >
          Vores Menu
        </motion.h2>
        <p className="text-center text-muted-foreground mb-8">
          Mere end bare pizza!
        </p>
      </div>

      {/* Sticky category tabs */}
      <div
        ref={tabsRef}
        className={`sticky top-16 z-40 bg-background/95 backdrop-blur-md border-b border-border transition-shadow ${
          isSticky ? "shadow-md" : ""
        }`}
      >
        <div className="container">
          <div className="flex gap-1 overflow-x-auto py-3 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => scrollToCategory(cat.id)}
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                  activeCategory === cat.id
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu items by category */}
      <div className="container mt-6">
        {categories.map((cat) => (
          <div
            key={cat.id}
            ref={(el) => { sectionRefs.current[cat.id] = el; }}
            className="mb-10"
          >
            <h3 className="font-display text-2xl mb-4 flex items-center gap-2">
                {cat.name}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <AnimatePresence mode="sync">
                {cat.items.map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex gap-4 p-4 rounded-xl bg-card hover:shadow-lg transition-all cursor-pointer group border border-transparent hover:border-primary/20"
                  >
                    <div className="relative w-24 h-24 rounded-lg overflow-hidden shrink-0">
                      <PhotoPlaceholder name={item.name} />
                      {item.popular && (
                        <div className="absolute top-1 left-1 bg-primary text-primary-foreground text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                          <Flame className="w-3 h-3" /> Hit
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <h4 className="font-semibold text-foreground truncate">{item.name}</h4>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{item.desc}</p>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-primary font-bold">{item.price}</span>
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                          <Plus className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        ))}

      
      </div>
    </section>
  );
};

export default MenuSection;
