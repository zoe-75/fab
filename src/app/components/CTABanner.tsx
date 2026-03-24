import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function CTABanner() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#4FD1C5]/20 via-[#1F2A38] to-[#3A86FF]/20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#4FD1C5]/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-[#3A86FF]/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Let's build a website that{' '}
            <span className="text-[#4FD1C5]">actually brings you customers</span>
          </h2>
          
          <p className="text-xl text-[#A8C0D6] mb-8 max-w-2xl mx-auto">
            Stop losing customers to slow, outdated websites. Get a free audit and see how we can help you grow.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#audit"
              className="group bg-[#4FD1C5] text-[#0B0F1A] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#3A86FF] hover:shadow-[0_0_30px_rgba(79,209,197,0.6)] transition-all duration-300 flex items-center gap-2"
            >
              Start Your Project
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </a>
            <a
              href="#work"
              className="text-[#4FD1C5] hover:text-[#3A86FF] font-semibold transition-colors duration-200"
            >
              View our portfolio →
            </a>
          </div>

          {/* Trust signals */}
          <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-[#A8C0D6]">
            <div className="flex items-center gap-2">
              <span className="text-[#4FD1C5] text-2xl">✓</span>
              <span>No upfront payment</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#4FD1C5] text-2xl">✓</span>
              <span>2-3 week delivery</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#4FD1C5] text-2xl">✓</span>
              <span>100% satisfaction guaranteed</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
