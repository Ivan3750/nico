import { Facebook, Instagram } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="bg-foreground py-12">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-background/80">
          <div>
            <h3 className="font-display text-xl text-background mb-3">Nico's Pizza Kebab House</h3>
            <p className="text-sm leading-relaxed">
              Mere end bare pizza – friske retter lavet med kærlighed i hjertet af Horsens.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-background mb-3">Kontakt</h4>
            <p className="text-sm">Kongensgade 17, 8700 Horsens</p>
            <p className="text-sm">Tlf: +45 00 00 00 00</p>
          </div>
          <div>
            <h4 className="font-semibold text-background mb-3">Følg Os</h4>
            <div className="flex gap-4">
              <a href="#" aria-label="Facebook" className="hover:text-primary transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" aria-label="Instagram" className="hover:text-primary transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-background/10 mt-8 pt-6 text-center">
          <p className="text-background/40 text-xs">
            Demo website concept – Ikke en officiel hjemmeside
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
