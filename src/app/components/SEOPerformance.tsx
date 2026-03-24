import { motion } from 'motion/react';
import { Zap, Smartphone, Search, TrendingUp, Shield, LineChart } from 'lucide-react';

export function SEOPerformance() {
  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized for speed with 90+ PageSpeed scores",
    },
    {
      icon: Smartphone,
      title: "Mobile First",
      description: "Perfect experience on every device and screen size",
    },
    {
      icon: Search,
      title: "SEO Optimized",
      description: "Built-in best practices to rank higher on Google",
    },
    {
      icon: TrendingUp,
      title: "Conversion Focused",
      description: "Every element designed to turn visitors into customers",
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description: "SSL, backups, and security best practices included",
    },
    {
      icon: LineChart,
      title: "Analytics Ready",
      description: "Track performance with integrated analytics",
    },
  ];

  return (
    <section className="py-20 bg-[#0B0F1A]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Built for Performance
          </h2>
          <p className="text-xl text-[#A8C0D6] max-w-2xl mx-auto">
            Every website we build is optimized for speed, SEO, and conversions
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center group"
              >
                {/* Icon */}
                <div className="w-20 h-20 bg-[#4FD1C5]/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-[#4FD1C5]/20 group-hover:shadow-[0_0_30px_rgba(79,209,197,0.3)] transition-all duration-300">
                  <Icon className="text-[#4FD1C5]" size={36} />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>

                {/* Description */}
                <p className="text-[#A8C0D6]">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20 bg-gradient-to-r from-[#4FD1C5]/10 to-[#3A86FF]/10 rounded-2xl p-8 md:p-12 border border-[#4FD1C5]/20"
        >
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-[#4FD1C5] mb-2">95+</div>
              <div className="text-[#A8C0D6]">PageSpeed Score</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-[#4FD1C5] mb-2">&lt;2s</div>
              <div className="text-[#A8C0D6]">Load Time</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-[#4FD1C5] mb-2">100%</div>
              <div className="text-[#A8C0D6]">Mobile Responsive</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-[#4FD1C5] mb-2">A+</div>
              <div className="text-[#A8C0D6]">SEO Rating</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
