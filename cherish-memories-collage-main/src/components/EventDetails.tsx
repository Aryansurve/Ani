import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Calendar, Clock, MapPin, Navigation } from "lucide-react";

const EventDetails = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const details = [
    {
      icon: Calendar,
      title: "Date",
      value: "17 April 2026",
      sub: "Thursday",
    },
    {
      icon: Clock,
      title: "Time",
      value: "10:30 PM",
      sub: "Dinner",
    },
    {
      icon: MapPin,
      title: "Venue",
      value: "Abhinandan Restaurant",
      sub: "Top Floor",
    },
  ];

  return (
    <section id="event" className="py-24 px-6 bg-secondary/50" ref={ref}>
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="font-script text-gold text-3xl md:text-4xl mb-4">
            Save the Date
          </p>
          <div className="section-divider mb-12" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {details.map((d, i) => (
            <motion.div
              key={d.title}
              className="glass-card rounded-2xl p-8 text-center"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
            >
              <d.icon className="mx-auto mb-4 text-gold" size={32} />
              <p className="font-body text-muted-foreground text-sm uppercase tracking-widest mb-2">
                {d.title}
              </p>
              <p className="font-display text-foreground text-xl font-semibold">
                {d.value}
              </p>
              <p className="font-body text-gold text-base mt-1">{d.sub}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="glass-card rounded-2xl p-8 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <p className="font-body text-foreground/80 text-lg leading-relaxed mb-6">
            Abhinandan Restaurant, Lal Bahadur Shastri Marg, next to Damodar
            Park, Nityanand Nagar, Ghatkopar West, Mumbai, Maharashtra 400086
          </p>
          <a
            href="https://maps.app.goo.gl/rqkm998HwEU58MJ6A"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 gold-gradient text-foreground font-display font-semibold px-6 py-3 rounded-full hover:scale-105 transition-transform"
          >
            <Navigation size={18} />
            View on Map
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default EventDetails;
