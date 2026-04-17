import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Heart } from "lucide-react";

const RSVPSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 px-6 bg-secondary/50" ref={ref}>
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="font-script text-gold text-3xl md:text-4xl mb-4">
            Will You Join Us?
          </p>
          <div className="section-divider mb-8" />

          <p className="font-body text-foreground/80 text-lg md:text-xl mb-10">
            Your presence would mean the world to us. Please let us know if
            you'll be celebrating with us.
          </p>

          <motion.a
            href="#"
            className="inline-flex items-center gap-3 gold-gradient text-foreground font-display font-semibold text-lg px-10 py-4 rounded-full hover:scale-105 transition-transform shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Heart size={20} />
            Confirm Your Presence
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default RSVPSection;
