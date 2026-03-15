import { motion } from "framer-motion";
import { Tag } from "lucide-react";

const offers = [
  {
    title: "Familietilbud",
    desc: "2 store pizzaer + pommes + sodavand",
    price: "179 kr",
    badge: "Spar 40 kr",
  },
  {
    title: "Frokosttilbud",
    desc: "Pizza eller durum + sodavand (11-14)",
    price: "59 kr",
    badge: "Hverdage",
  },
  {
    title: "Nico's Combo",
    desc: "Burger + pommes + dressing + sodavand",
    price: "89 kr",
    badge: "Favorit",
  },
];

const OffersSection = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-4xl md:text-5xl text-center mb-2"
        >
          Tilbud & Deals
        </motion.h2>
        <p className="text-center text-muted-foreground mb-10">
          Spar penge med vores populære tilbud
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {offers.map((o, i) => (
            <motion.div
              key={o.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative p-6 rounded-xl bg-card border-2 border-primary/20 hover:border-primary/50 transition-colors text-center group"
            >
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                <Tag className="w-3 h-3" />
                {o.badge}
              </div>
              <h3 className="font-display text-xl mt-2 mb-2">{o.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{o.desc}</p>
              <span className="text-3xl font-bold text-primary">{o.price}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OffersSection;
