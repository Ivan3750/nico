import { motion } from "framer-motion";
import { ShoppingBag, Phone, ExternalLink } from "lucide-react";

const orderOptions = [
  {
    href: "https://wolt.com/en/dnk/horsens/restaurant/nicos-pizza-kebab-house",
    icon: ExternalLink,
    title: "Bestil på Wolt",
    desc: "Levering til døren",
  },
  {
    href: "https://www.just-eat.dk/en/menu/nicos-pizza-kebab-house",
    icon: ShoppingBag,
    title: "Bestil Takeaway",
    desc: "Hent selv i butikken",
  },
  {
    href: "tel:+4500000000",
    icon: Phone,
    title: "Ring til Os",
    desc: "Bestil over telefonen",
  },
];

const OrderSection = () => {
  return (
    <section id="bestil" className="py-20 bg-background">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-4xl md:text-5xl text-center mb-4"
        >
          Bestil Nu
        </motion.h2>
        <p className="text-center text-muted-foreground mb-12 max-w-md mx-auto">
          Vælg din foretrukne bestillingsmetode
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {orderOptions.map((o, i) => (
            <motion.div
              key={o.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <a
                href={o.href}
                target={o.href.startsWith("http") ? "_blank" : undefined}
                rel={o.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex flex-col items-center gap-3 p-8 rounded-lg bg-card hover:shadow-lg transition-shadow text-center"
              >
                <o.icon className="w-10 h-10 text-primary" />
                <span className="font-display text-lg">{o.title}</span>
                <span className="text-sm text-muted-foreground">{o.desc}</span>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OrderSection;
