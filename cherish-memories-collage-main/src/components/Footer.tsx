import { motion } from "framer-motion";

const Footer = () => (
  <footer className="py-16 px-6 text-center">
    <div className="section-divider mb-10" />
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <p className="font-body text-foreground/70 text-lg md:text-xl mb-4">
        We look forward to celebrating with you ❤️
      </p>
      <p className="font-display text-gold text-xl md:text-2xl font-semibold">
        Aryan Surve & Anuj Surve
      </p>
      <p className="font-body text-muted-foreground text-sm mt-6">
        18 April 2026
      </p>
    </motion.div>
  </footer>
);

export default Footer;
