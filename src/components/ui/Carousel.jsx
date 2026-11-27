import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

// Responsive home section heading: scales smoothly from mobile up to desktop
export const SECTION_TITLE = "font-display font-bold text-xl sm:text-2xl md:text-3xl lg:text-[32px] xl:text-4xl leading-tight text-[#FF4E7A]";

/**
 * Figma v1 home row:
 * pink heading, ‹ › arrows top-right, a horizontally scrolling track and page dots underneath.
 */
export function Carousel({
  title,
  seeAllHref = "/events",
  toolbar,
  dots = true,
  children = [],
  itemClassName = "w-[82%] sm:w-[48%] md:w-[calc((100%-32px)/3)] lg:w-[calc((100%-48px)/4)] xl:w-[calc((100%-48px)/4)] 2xl:w-[calc((100%-48px)/4)]",
}) {
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(0);

  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < max - 4);
    const total = Math.max(1, Math.ceil(el.scrollWidth / el.clientWidth - 0.05));
    setPages(total);
    setPage(max <= 0 ? 0 : Math.round((el.scrollLeft / max) * (total - 1)));
  }, []);

  useEffect(() => {
    measure();
    const el = trackRef.current;
    if (!el) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure, children]);

  const scrollByPage = (dir) => {
    const el = trackRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  };

  const goTo = (i) => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: pages > 1 ? (max * i) / (pages - 1) : 0, behavior: "smooth" });
  };

  const scrollable = canPrev || canNext;

  return (
    <section className="space-y-5 lg:space-y-8">
      {title && (
        <div className="flex items-center justify-between gap-3">
          <h2 className={SECTION_TITLE}>{title}</h2>

          <div className="flex items-center gap-2.5 sm:gap-4 flex-shrink-0">
            {seeAllHref && (
              <motion.div whileHover={{ scale: 1.04, x: 2 }} whileTap={{ scale: 0.94 }}>
                <Link
                  to={seeAllHref}
                  className="text-xs sm:text-sm font-bold text-[#FF4E7A] hover:text-[#e03d67] transition-colors whitespace-nowrap focus:outline-none"
                >
                  See all
                </Link>
              </motion.div>
            )}

            {pages > 1 && (
              <div className="hidden lg:flex items-center gap-1.5 sm:gap-2">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 450, damping: 25 }}
                  onClick={() => scrollByPage(-1)}
                  disabled={!canPrev}
                  aria-label="Previous page"
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white text-[#1B1B23] border border-black/10 shadow-xs flex items-center justify-center transition-colors hover:bg-neutral-50 hover:shadow-sm disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2.5} />
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 450, damping: 25 }}
                  onClick={() => scrollByPage(1)}
                  disabled={!canNext}
                  aria-label="Next page"
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white text-[#1B1B23] border border-black/10 shadow-xs flex items-center justify-center transition-colors hover:bg-neutral-50 hover:shadow-sm disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2.5} />
                </motion.button>
              </div>
            )}
          </div>
        </div>
      )}

      {toolbar}

      <div
        ref={trackRef}
        onScroll={measure}
        className="flex gap-4 lg:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-hide -mx-4 px-4 lg:mx-0 lg:px-0 py-3"
      >
        {children.map((child, i) => (
          <motion.div
            key={i}
            className={`flex-shrink-0 snap-start ${itemClassName}`}
            initial={{ opacity: 0.95 }}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 380, damping: 26 }}
          >
            {child}
          </motion.div>
        ))}
      </div>

      {dots && pages > 1 && (
        <div className="flex items-center justify-center gap-1.5 pt-2" role="tablist" aria-label="Carousel pages">
          {Array.from({ length: pages }, (_, i) => (
            <motion.button
              key={i}
              role="tab"
              aria-selected={i === page}
              aria-label={`Page ${i + 1} of ${pages}`}
              onClick={() => goTo(i)}
              whileHover={{ scale: 1.25 }}
              whileTap={{ scale: 0.85 }}
              animate={{
                width: i === page ? 22 : 6,
                backgroundColor: i === page ? "#FF4E7A" : "rgba(27, 27, 35, 0.22)",
              }}
              transition={{ type: "spring", stiffness: 480, damping: 30 }}
              className="h-1.5 rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4E7A]"
            />
          ))}
        </div>
      )}
    </section>
  );
}

// Figma v1 carousel arrow: 28px white circle, dark chevron, soft shadow.
export function ArrowButton({ dir, disabled, onClick, className = "" }) {
  const Icon = dir === "prev" ? ChevronLeft : ChevronRight;
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 450, damping: 25 }}
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === "prev" ? "Previous" : "Next"}
      className={`w-7 h-7 lg:w-8 lg:h-8 rounded-full bg-white text-[#1B1B23] shadow-xs flex items-center justify-center transition-opacity hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4E7A] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer ${className}`}
    >
      <Icon className="w-4 h-4" strokeWidth={2.5} />
    </motion.button>
  );
}

export default Carousel;

