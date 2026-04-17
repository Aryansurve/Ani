import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const InvitationMessage = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 px-6" ref={ref}>
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-script text-gold text-3xl md:text-4xl mb-8">
            With Love & Joy
          </p>

          <div className="section-divider mb-10" />

          <p className="font-body text-foreground/90 text-xl md:text-2xl leading-relaxed mb-8">
            With great joy and love, we invite you to celebrate the wedding
            anniversary of our beloved parents,{" "}
            <span className="gold-text font-display font-semibold">
              Ulhas Surve
            </span>{" "}
            &{" "}
            <span className="gold-text font-display font-semibold">
              Ulka Surve
            </span>
            .
          </p>

          <p className="font-body text-foreground/80 text-lg md:text-xl leading-relaxed mb-12">
            Join us for a delightful evening as we celebrate their beautiful
            journey together.
          </p>

          <div className="glass-card inline-block px-8 py-4 rounded-2xl mb-8">
            <p className="font-body text-muted-foreground text-base md:text-lg italic">
              Hosted with love by
            </p>
            <p className="font-display text-gold text-xl md:text-2xl font-semibold mt-1">
              Aryan Surve, Anuj Surve & Family
            </p>
          </div>

          <motion.div
            className="glass-card inline-block px-8 py-4 rounded-2xl border-accent/30"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <p className="font-script text-accent text-2xl md:text-3xl mb-1">
              🤫 Shhh...
            </p>
            <p className="font-body text-foreground/80 text-base md:text-lg">
              It's a <span className="font-display font-semibold text-accent">surprise</span>! Please don't tell them about the celebration.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default InvitationMessage;
