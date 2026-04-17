import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt=""
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <motion.p
          className="font-display text-gold-light text-sm md:text-base tracking-[0.3em] uppercase mb-6 font-medium"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          25th Wedding Anniversary
        </motion.p>

        <motion.h1
          className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
        >
          Celebrating 25 Years of Togetherness ❤️
        </motion.h1>

        <motion.p
          className="font-display text-gold text-2xl md:text-4xl italic font-semibold mb-4 tracking-wide"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          Ulhas & Ulka Surve
        </motion.p>

        <motion.p
          className="font-body text-primary-foreground/80 text-xl md:text-2xl mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
        >
          Join us for a special evening of love and celebration
        </motion.p>

        <motion.div
          className="section-divider mt-10"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }}
        />

        <motion.div
          className="mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
        >
          <a
            href="#event"
            className="inline-block gold-gradient text-foreground font-display font-semibold px-8 py-3 rounded-full tracking-wide hover:scale-105 transition-transform"
          >
            View Details
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
