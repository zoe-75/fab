import { motion } from 'motion/react';
import { Zap, Sparkles, RefreshCw } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: Zap,
      title: "Landing Pages",
      problem: "Your ads are getting clicks but not converting into sales",
      solution: "Conversion-optimized landing pages designed to turn visitors into customers",
      outcome: "Higher ROI on your ad spend with pages that actually convert",
      features: ["A/B tested layouts", "Compelling CTAs", "Fast loading", "Mobile-first"],
    },
    {
      icon: Sparkles,
      title: "Business Websites",
      problem: "Your business looks unprofessional online or doesn't show up in Google",
      solution: "Professional, SEO-optimized websites that establish credibility and drive traffic",
      outcome: "Rank higher, look premium, and generate qualified leads 24/7",
      features: ["SEO optimized", "Content strategy", "Lead capture", "Analytics setup"],
    },
    {
      icon: RefreshCw,
      title: "Website Redesigns",
      problem: "Your current website is outdated, slow, and losing you customers",
      solution: "Complete redesign focused on modern UX, performance, and conversions",
      outcome: "Faster site, better user experience, more customers",
      features: ["Modern design", "Speed optimization", "Conversion focus", "Migration support"],
    },
  ];

  return (
    <section id="services" className="py-20 bg-[#1F2A38]">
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
            Services That Drive Results
          </h2>
          <p className="text-xl text-[#A8C0D6] max-w-2xl mx-auto">
            Choose the solution that fits your business needs
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-[#0B0F1A] rounded-xl p-8 border border-[#4FD1C5]/10 hover:border-[#4FD1C5]/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(79,209,197,0.15)] group"
              >
                {/* Icon */}
                <div className="w-16 h-16 bg-[#4FD1C5]/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#4FD1C5]/20 transition-all duration-300">
                  <Icon className="text-[#4FD1C5]" size={32} />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>

                {/* Problem */}
                <div className="mb-4">
                  <p className="text-sm text-[#4FD1C5] font-semibold mb-2">THE PROBLEM</p>
                  <p className="text-[#A8C0D6]">{service.problem}</p>
                </div>

                {/* Solution */}
                <div className="mb-4">
                  <p className="text-sm text-[#4FD1C5] font-semibold mb-2">OUR SOLUTION</p>
                  <p className="text-[#A8C0D6]">{service.solution}</p>
                </div>

                {/* Outcome */}
                <div className="mb-6">
                  <p className="text-sm text-[#4FD1C5] font-semibold mb-2">THE OUTCOME</p>
                  <p className="text-white font-semibold">{service.outcome}</p>
                </div>

                {/* Features */}
                <div className="border-t border-[#4FD1C5]/10 pt-6">
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((feature, i) => (
                      <span
                        key={i}
                        className="bg-[#4FD1C5]/10 text-[#4FD1C5] px-3 py-1 rounded-full text-sm"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
