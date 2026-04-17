import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

const targetDate = new Date("2026-04-18T00:00:00+05:30").getTime();

const CountdownTimer = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [time, setTime] = useState(getTimeLeft());

  function getTimeLeft() {
    const diff = Math.max(0, targetDate - Date.now());
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  }

  useEffect(() => {
    const interval = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(interval);
  }, []);

  const units = [
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Minutes", value: time.minutes },
    { label: "Seconds", value: time.seconds },
  ];

  return (
    <section className="py-24 px-6" ref={ref}>
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="font-script text-gold text-3xl md:text-4xl mb-4">
            Counting down to their special day ❤️
          </p>
          <div className="section-divider mb-12" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {units.map((u, i) => (
            <motion.div
              key={u.label}
              className="glass-card rounded-2xl p-6 md:p-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
            >
              <motion.span
                key={u.value}
                className="font-display text-gold text-4xl md:text-6xl font-bold block"
                initial={{ scaleY: 0.9 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.3 }}
              >
                {String(u.value).padStart(2, "0")}
              </motion.span>
              <span className="font-body text-muted-foreground text-sm uppercase tracking-widest mt-2 block">
                {u.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CountdownTimer;
