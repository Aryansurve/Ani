import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

import photo1 from "@/assets/couple-photo-1.jpg";
import photo2 from "@/assets/couple-photo-2.jpg";
import photo3 from "@/assets/couple-photo-3.jpg";
import photo4 from "@/assets/couple-photo-4.jpg";
import photo5 from "@/assets/couple-photo-5.jpg";
import photo6 from "@/assets/couple-photo-6.jpg";

const photos = [photo1, photo2, photo3, photo4, photo5, photo6];

const collageStyles = [
  "col-span-2 row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-2 row-span-1",
];

const PhotoGallery = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [lightbox, setLightbox] = useState<number | null>(null);

  const navigate = (dir: number) => {
    if (lightbox === null) return;
    setLightbox((lightbox + dir + photos.length) % photos.length);
  };

  return (
    <section className="py-24 px-6 bg-secondary/50" ref={ref}>
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="font-script text-gold text-3xl md:text-4xl mb-4">
            Memories
          </p>
          <div className="section-divider mb-12" />
        </motion.div>

        <div className="grid grid-cols-3 grid-rows-3 gap-4 auto-rows-[180px] md:auto-rows-[240px]">
          {photos.map((src, i) => (
            <motion.div
              key={i}
              className={`relative overflow-hidden rounded-2xl cursor-pointer group ${collageStyles[i]}`}
              initial={{ opacity: 0, scale: 0.8, rotate: i % 2 === 0 ? -3 : 3 }}
              animate={inView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.15, duration: 0.7, type: "spring", damping: 20 }}
              onClick={() => setLightbox(i)}
              whileHover={{ scale: 1.03, zIndex: 10 }}
            >
              <div className="absolute -inset-[2px] rounded-2xl gold-gradient opacity-0 group-hover:opacity-60 transition-opacity duration-500 z-0" />
              <div className="relative w-full h-full rounded-2xl overflow-hidden z-[1]">
                <img
                  src={src}
                  alt={`Memory ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-foreground/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={(e) => { e.stopPropagation(); navigate(-1); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-foreground/80 hover:text-primary-foreground z-10"
            >
              <ChevronLeft size={40} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); navigate(1); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-primary-foreground/80 hover:text-primary-foreground z-10"
            >
              <ChevronRight size={40} />
            </button>
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-4 right-4 text-primary-foreground/80 hover:text-primary-foreground z-10"
            >
              <X size={32} />
            </button>
            <motion.img
              key={lightbox}
              src={photos[lightbox]}
              alt=""
              className="max-w-full max-h-[85vh] rounded-xl object-contain"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PhotoGallery;
