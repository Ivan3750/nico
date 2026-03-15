import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Mikkel S.",
    rating: 5,
    text: "Bedste pizza i Horsens! Altid frisk og hurtigt leveret. Nico's Special er en favorit!",
    date: "2 uger siden",
  },
  {
    name: "Anne K.",
    rating: 5,
    text: "Vi bestiller her mindst en gang om ugen. Kebab durummen er fantastisk, og priserne er rimelige.",
    date: "1 måned siden",
  },
  {
    name: "Lars P.",
    rating: 4,
    text: "God kvalitet og venlig betjening. Burgerne er virkelig gode – kan klart anbefales!",
    date: "3 uger siden",
  },
  {
    name: "Lina S.",
    rating: 5,
    text: "Hurtig og nemt betjening. Maden smagte lækkert",
    date: "3 uger siden",
  },
  {
    name: "Dan L.",
    rating: 5,
    text: "Super god mad og service:) Jeg var der 2 dage efter de åbnet !",
    date: "3 uger siden",
  },
  {
    name: "Marianne M.",
    rating: 5,
    text: "Vi spiste på stedet. En virkelig behagelig og sprød vegetar pizza. Meget venlig og høflig betjening. Yderst tilfredse.",
    date: "3 uger siden",
  },
];

const ReviewsSection = () => {
  return (
    <section className="py-24 bg-section-warm">
      <div className="container mx-auto px-4">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-4xl md:text-5xl mb-3">
            Hvad Vores Kunder Siger
          </h2>

          <div className="flex items-center justify-center gap-3">
            <div className="flex">
              {[1,2,3,4,5].map((s) => (
                <Star key={s} className="w-5 h-5 fill-gold text-gold" />
              ))}
            </div>

            <span className="text-muted-foreground text-sm">
              4.8 / 5 gennemsnit
            </span>
          </div>
        </motion.div>

        {/* Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              whileHover={{ y: -6 }}
              className="relative border border-border rounded-2xl p-7 bg-background/60 backdrop-blur-sm transition"
            >

              {/* Quote icon */}
              <Quote className="w-7 h-7 text-primary/20 absolute top-6 right-6" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>

              {/* Text */}
              <p className="text-sm text-foreground leading-relaxed mb-6">
                "{r.text}"
              </p>

              {/* User */}
              <div className="flex items-center justify-between">

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold text-primary">
                    {r.name.charAt(0)}
                  </div>

                  <span className="text-sm font-medium text-foreground">
                    {r.name}
                  </span>
                </div>

                <span className="text-xs text-muted-foreground">
                  {r.date}
                </span>

              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ReviewsSection;