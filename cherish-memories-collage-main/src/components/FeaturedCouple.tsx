import { motion } from "framer-motion";
import parentsPhoto from "@/assets/parents-main.jpg";

const FeaturedCouple = () => {
  return (
    <section className="relative py-20 md:py-28 bg-background overflow-hidden">
      {/* Decorative bokeh */}
      <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-gold/10 blur-3xl animate-bokeh" />
      <div className="absolute bottom-10 right-10 w-40 h-40 rounded-full bg-accent/10 blur-3xl animate-bokeh" style={{ animationDelay: "2s" }} />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.p
          className="font-script text-gold text-2xl md:text-3xl mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Together Forever
        </motion.p>

        <motion.div
          className="section-divider mb-10"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        />

        {/* Photo Frame */}
        <motion.div
          className="relative mx-auto w-64 h-80 md:w-80 md:h-[26rem] lg:w-96 lg:h-[30rem]"
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          {/* Gold border frame */}
          <div className="absolute -inset-3 rounded-2xl gold-gradient opacity-60" />
          <div className="absolute -inset-2 rounded-2xl bg-background" />
          <div className="absolute -inset-1 rounded-xl gold-gradient opacity-40" />

          {/* Image */}
          <div className="relative w-full h-full rounded-xl overflow-hidden shadow-2xl">
            <img
              src={parentsPhoto}
              alt="Ulhas & Ulka Surve"
              className="w-full h-full object-cover object-top"
            />
            {/* Soft vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-transparent" />
          </div>

          {/* Corner decorations */}
          <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-gold rounded-tl-lg" />
          <div className="absolute -top-4 -right-4 w-8 h-8 border-t-2 border-r-2 border-gold rounded-tr-lg" />
          <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-2 border-l-2 border-gold rounded-bl-lg" />
          <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-gold rounded-br-lg" />
        </motion.div>

        {/* Names */}
        <motion.h2
          className="font-display text-2xl md:text-4xl font-bold gold-text mt-10 mb-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Ulhas & Ulka Surve
        </motion.h2>

        <motion.p
          className="font-body text-muted-foreground text-lg md:text-xl tracking-wide"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          25 beautiful years of love, laughter & togetherness
        </motion.p>

        <motion.div
          className="section-divider mt-10"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1 }}
        />
      </div>
    </section>
  );
};

export default FeaturedCouple;
