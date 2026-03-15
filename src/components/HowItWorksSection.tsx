import { motion } from "framer-motion";
import { Truck, CreditCard, Clock, Smartphone } from "lucide-react";

const steps = [
  {
    icon: Smartphone,
    title: "Vælg Online",
    desc: "Browse vores menu og vælg dine favoritter",
  },
  {
    icon: CreditCard,
    title: "Betal Nemt",
    desc: "Betal online eller kontant ved afhentning",
  },
  {
    icon: Clock,
    title: "Vi Laver Det",
    desc: "Frisk tilberedt på få minutter",
  },
  {
    icon: Truck,
    title: "Hent eller Levering",
    desc: "Afhent selv eller få det leveret via Wolt",
  },
];

const HowItWorksSection = () => {
  return (
    <section className="py-24 bg-section-warm">
      <div className="container mx-auto px-4">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl mb-3">
            Sådan Bestiller Du
          </h2>

          <p className="text-muted-foreground text-sm md:text-base max-w-lg mx-auto">
            Bestil din mad hurtigt og nemt i fire simple trin
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative max-w-6xl mx-auto">

          {/* connecting line (desktop) */}
          <div className="hidden md:block absolute top-10 left-0 right-0 h-[1px] bg-border" />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="text-center relative"
              >

                {/* icon */}
                <div className="relative flex items-center justify-center w-16 h-16 mx-auto mb-5 rounded-xl border border-border bg-background/60 backdrop-blur-sm">
                  <s.icon className="w-6 h-6 text-primary" />

                  {/* step number */}
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full border border-border bg-background text-xs font-semibold flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>

                {/* title */}
                <h3 className="font-semibold text-base mb-2">
                  {s.title}
                </h3>

                {/* description */}
                <p className="text-sm text-muted-foreground leading-relaxed max-w-[180px] mx-auto">
                  {s.desc}
                </p>

              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default HowItWorksSection;