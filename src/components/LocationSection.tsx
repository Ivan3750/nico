import { motion } from "framer-motion";
import { MapPin, Clock } from "lucide-react";

const LocationSection = () => {
  return (
    <section className="py-20 bg-section-warm">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-4xl md:text-5xl text-center mb-12"
        >
          Find Os
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-display text-lg mb-1">Adresse</h3>
                <p className="text-muted-foreground">Kongensgade 17, 8700 Horsens</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-display text-lg mb-1">Åbningstider</h3>
                <ul className="text-muted-foreground text-sm space-y-1">
                  <li>Mandag – Torsdag: 11:00 – 22:00</li>
                  <li>Fredag – Lørdag: 11:00 – 23:00</li>
                  <li>Søndag: 12:00 – 22:00</li>
                </ul>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-lg overflow-hidden shadow-md aspect-video"
          >
            <iframe
              title="Nico's Pizza Kebab House lokation"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2240.5!2d9.862!3d55.861!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTXCsDUxJzQwLjAiTiA5wrA1MSc0My4yIkU!5e0!3m2!1sda!2sdk!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
