import { motion } from "framer-motion";
import { Leaf, Clock, Heart } from "lucide-react";

const reasons = [
  {
    icon: Leaf,
    title: "Friske Ingredienser",
    desc: "Vi bruger kun de bedste og friskeste råvarer i alle vores retter.",
  },
  {
    icon: Clock,
    title: "Hurtig Takeaway",
    desc: "Bestil online og hent din mad – klar på rekordtid.",
  },
  {
    icon: Heart,
    title: "Lokal Favorit i Horsens",
    desc: "Elsket af Horsens' borgere – mere end bare pizza!",
  },
];

const WhySection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl mb-3">
            Hvorfor Vælge Os?
          </h2>

          <p className="text-muted-foreground max-w-xl mx-auto text-sm md:text-base">
            Kvalitet, hurtig service og gode smagsoplevelser – hver gang.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -6 }}
              className="relative border border-border rounded-2xl p-8 bg-background/60 backdrop-blur-sm text-center transition"
            >

              {/* Icon */}
              <div className="flex items-center justify-center w-14 h-14 mx-auto mb-6 rounded-xl border border-border bg-background">
                <r.icon className="w-6 h-6 text-primary" />
              </div>

              {/* Title */}
              <h3 className="font-display text-lg mb-3">
                {r.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">
                {r.desc}
              </p>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhySection;