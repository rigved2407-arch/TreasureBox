import { motion } from "framer-motion";
import wordmarkImg from "@assets/WhatsApp_Image_2026-05-25_at_14.37.36_1779703473813.jpeg";

export function About() {
  return (
    <div className="w-full bg-background flex flex-col min-h-screen">
      
      <section className="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img src={wordmarkImg} alt="Treasure Box" className="h-12 md:h-16 mx-auto mb-12 object-contain" />
          
          <h1 className="font-serif text-4xl md:text-6xl text-white mb-8 uppercase tracking-wider leading-tight">
            Where the streets <br/><span className="text-primary italic">meet the safe</span>
          </h1>
          
          <div className="w-24 h-1 bg-primary mx-auto mb-12"></div>
        </motion.div>

        <div className="prose prose-invert max-w-none font-mono text-base md:text-lg tracking-wide text-muted-foreground leading-relaxed space-y-8 text-left md:text-justify">
          <p>
            Treasure Box Jewelers wasn't born in a quiet atelier. It was born in the loud, unrelenting energy of the city. We saw a gap between traditional fine jewelry—which felt exclusionary and stagnant—and street luxury, which lacked the heirloom quality of master craftsmanship.
          </p>
          <p>
            We bridge that gap. Every piece that leaves our vault is unapologetic in its design and uncompromising in its materials. We use solid 14k and 18k gold. We source ethically mined, conflict-free VVS and VS diamonds. We don't do gold-plated. We don't do compromises.
          </p>
          
          <div className="bg-card border border-border p-8 md:p-12 my-16 text-center">
            <h3 className="font-serif text-2xl text-white mb-4 uppercase tracking-widest">Our Philosophy</h3>
            <p className="text-primary font-mono text-xl uppercase tracking-widest mb-0">
              "Heavy metals. Heavy impact."
            </p>
          </div>

          <p>
            Whether it's a 10mm Cuban link chain weighing a kilo, or a delicate diamond tennis bracelet designed to stack flawlessly—the intent is the same. We build pieces that announce your presence before you speak, and outlast you when you're gone.
          </p>
          <p>
            Welcome to the vault.
          </p>
        </div>
      </section>
      
    </div>
  );
}