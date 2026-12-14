"use client";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useOutsideClick } from "@/hooks/use-outside-click";

export const ParallaxScroll = ({
  images,
  className,
}: {
  images: string[];
  className?: string;
}) => {
  const gridRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ["start end", "end start"],
  });

  const translateFirst = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const translateSecond = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const translateThird = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const translateFourth = useTransform(scrollYProgress, [0, 1], [0, 50]);

  useOutsideClick(modalRef, () => setActiveIndex(null));

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (activeIndex === null) return;
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + images.length) % images.length
        );
      } else if (event.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % images.length
        );
      }
    };

    if (activeIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, images.length]);

  const indexed = images.map((src, index) => ({ src, index }));
  const firstPart = indexed.filter((_, idx) => idx % 4 === 0);
  const secondPart = indexed.filter((_, idx) => idx % 4 === 1);
  const thirdPart = indexed.filter((_, idx) => idx % 4 === 2);
  const fourthPart = indexed.filter((_, idx) => idx % 4 === 3);

  const columns = [
    { items: firstPart, y: translateFirst, keyPrefix: "grid-1" },
    { items: secondPart, y: translateSecond, keyPrefix: "grid-2" },
    { items: thirdPart, y: translateThird, keyPrefix: "grid-3" },
    { items: fourthPart, y: translateFourth, keyPrefix: "grid-4" },
  ];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + images.length) % images.length
    );
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % images.length
    );
  };

  return (
    <>
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm z-[90]"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeIndex !== null && (
          <div className="fixed inset-0 grid place-items-center z-[100] p-4">
            <motion.div
              ref={modalRef}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-4xl h-[65vh] sm:h-[75vh] bg-neutral-900 rounded-2xl border border-white/15 overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setActiveIndex(null)}
                className="absolute top-3 right-3 z-20 flex items-center justify-center h-9 w-9 rounded-full bg-black/70 text-white border border-white/15 hover:border-[#c73808] hover:text-[#c73808] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <button
                type="button"
                aria-label="Previous photo"
                onClick={handlePrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center h-10 w-10 rounded-full bg-black/70 text-white border border-white/15 hover:border-[#c73808] hover:text-[#c73808] transition-colors"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <button
                type="button"
                aria-label="Next photo"
                onClick={handleNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center h-10 w-10 rounded-full bg-black/70 text-white border border-white/15 hover:border-[#c73808] hover:text-[#c73808] transition-colors"
              >
                <ChevronRight className="h-6 w-6" />
              </button>

              <div className="relative w-full h-full">
                <Image
                  src={images[activeIndex]}
                  alt={`Gallery photo ${activeIndex + 1}`}
                  fill
                  priority
                  quality={95}
                  sizes="(max-width: 1024px) 95vw, 896px"
                  className="object-contain p-3"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className={cn("relative w-full", className)} ref={gridRef}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-start justify-center max-w-sm sm:max-w-none lg:max-w-[92rem] mx-auto gap-6 pt-12 sm:pt-16 pb-32 px-6 sm:px-6 md:px-8">
          {columns.map((col) => (
            <div key={col.keyPrefix} className="grid gap-6">
              {col.items.map(({ src, index }, idx) => (
                <motion.div
                  style={{ y: col.y }}
                  key={`${col.keyPrefix}-${idx}`}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "cursor-pointer rounded-lg border border-white/10 overflow-hidden transition-all duration-300 hover:border-[#c73808] hover:shadow-[0_0_28px_rgba(199,56,8,0.85)] active:border-[#c73808] active:shadow-[0_0_28px_rgba(199,56,8,0.85)] hover:scale-[1.01]",
                    activeIndex === index &&
                      "border-[#c73808] shadow-[0_0_28px_rgba(199,56,8,0.85)]"
                  )}
                >
                  <Image
                    src={src}
                    className="aspect-[4/3] w-full object-cover object-top rounded-lg !m-0 !p-0"
                    height="400"
                    width="400"
                    alt={`Gallery thumbnail ${index + 1}`}
                  />
                </motion.div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
