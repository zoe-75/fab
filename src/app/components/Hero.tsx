import { motion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0B0F1A] pt-20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#4FD1C5]/10 via-[#0B0F1A] to-[#3A86FF]/10"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#4FD1C5]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#3A86FF]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl sm:text-5xl lg:text-5xl font-bold text-white mb-6 mt-5   leading-tight">
              We build{' '}
              <span className="text-[#4FD1C5]">high-converting</span>{' '}
              websites for small businesses
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl sm:text-2xl text-[#A8C0D6] mb-12 max-w-3xl mx-auto"
          >
            Modern, SEO-optimized, and mobile-responsive websites that turn visitors into customers. No fluff, just results.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#audit"
              className="group bg-[#4FD1C5] text-[#0B0F1A] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#3A86FF] hover:shadow-[0_0_30px_rgba(79,209,197,0.6)] transition-all duration-300 flex items-center gap-2"
            >
              Get a Free Website Audit
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </a>
            <a
              href="#work"
              className="group bg-transparent border-2 border-[#4FD1C5] text-[#4FD1C5] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#4FD1C5]/10 transition-all duration-300 flex items-center gap-2"
            >
              <Play size={20} />
              View Our Work
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="grid grid-cols-3 gap-8 mt-20 max-w-3xl mx-auto"
          >
            <div className="text-center">
              <div className="text-4xl font-bold text-[#4FD1C5] mb-2">50+</div>
              <div className="text-[#A8C0D6]">Projects Delivered</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#4FD1C5] mb-2">2.5x</div>
              <div className="text-[#A8C0D6]">Avg. Conversion Lift</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#4FD1C5] mb-2">100%</div>
              <div className="text-[#A8C0D6]">Client Satisfaction</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      {/* <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-[#4FD1C5] rounded-full flex items-start justify-center p-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-2 bg-[#4FD1C5] rounded-full"
          ></motion.div>
        </div>
      </motion.div> */}
    </section>
  );
}
