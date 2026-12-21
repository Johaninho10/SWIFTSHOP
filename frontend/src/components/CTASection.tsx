import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const CTASection = () => {
  return (
    <section className="px-4 sm:px-6 md:px-[5%] lg:px-[10%] dark:bg-gray-950 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative overflow-hidden rounded-3xl bg-linear-to-r from-inverse via-[#0b2a64] to-primary px-6 py-10 sm:px-10 md:px-14 md:py-14 shadow-xl"
      >
        {/* Subtle decorative glow */}
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-blue-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-1/3 h-64 w-64 rounded-full bg-primary/30 blur-3xl" />

        <div className="relative z-10 flex flex-col-reverse md:flex-row items-center justify-between gap-8">
          {/* Left Copy & CTA */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left max-w-xl space-y-4">
            

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight">
              Level Up Your Setup — Up to 25% Off Gaming &amp; Audio
            </h2>

            <p className="text-sm sm:text-base text-blue-100/85 max-w-md">
              Discover top-rated consoles, studio headphones, and everyday tech
              essentials delivered fast to your door.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
              <Link
                to="/search"
                className="inline-flex items-center gap-2 bg-white text-primary font-semibold py-3 px-7 rounded-xl shadow-md hover:bg-blue-50 active:scale-95 transition-all text-sm sm:text-base group"
              >
                <span>Explore Deals</span>
                <ArrowRight
                  size={17}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </div>
          </div>

          {/* Right Product Visuals */}
          <div className="flex items-center justify-center gap-3 sm:gap-5 shrink-0">
            <img
              src="/playstation.png"
              alt="PlayStation 5"
              className="w-32 sm:w-44 md:w-52 object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <img
              src="/headphone.png"
              alt="Wireless Headphones"
              className="w-24 sm:w-32 md:w-36 object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default CTASection;
