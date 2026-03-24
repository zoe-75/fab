import { motion } from 'motion/react';
import { Search, Palette, Code, Rocket } from 'lucide-react';

export function Process() {
  const steps = [
    {
      number: "01",
      icon: Search,
      title: "Discovery",
      description: "We analyze your business, competitors, and target audience to create a data-driven strategy.",
      timeline: "1-2 days",
    },
    {
      number: "02",
      icon: Palette,
      title: "Design",
      description: "Custom designs that align with your brand and are optimized for conversions.",
      timeline: "3-5 days",
    },
    {
      number: "03",
      icon: Code,
      title: "Development",
      description: "Clean, fast, and SEO-optimized code built with modern best practices.",
      timeline: "5-10 days",
    },
    {
      number: "04",
      icon: Rocket,
      title: "Launch",
      description: "Thorough testing, deployment, and ongoing support to ensure success.",
      timeline: "1-2 days",
    },
  ];

  return (
    <section id="process" className="py-20 bg-[#0B0F1A]">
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
            Our Proven Process
          </h2>
          <p className="text-xl text-[#A8C0D6] max-w-2xl mx-auto">
            From concept to launch in 2-3 weeks
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative"
                >
                  {/* Connecting Line (desktop only) */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-[#4FD1C5] to-transparent"></div>
                  )}

                  <div className="bg-[#1F2A38] rounded-xl p-6 border border-[#4FD1C5]/10 hover:border-[#4FD1C5]/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(79,209,197,0.15)] group h-full">
                    {/* Number */}
                    <div className="text-6xl font-bold text-[#4FD1C5]/20 mb-4">
                      {step.number}
                    </div>

                    {/* Icon */}
                    <div className="w-14 h-14 bg-[#4FD1C5]/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#4FD1C5]/20 transition-all duration-300">
                      <Icon className="text-[#4FD1C5]" size={28} />
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>

                    {/* Description */}
                    <p className="text-[#A8C0D6] mb-4">{step.description}</p>

                    {/* Timeline */}
                    <div className="inline-block bg-[#4FD1C5]/10 text-[#4FD1C5] px-3 py-1 rounded-full text-sm font-semibold">
                      {step.timeline}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Total Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <div className="inline-block bg-[#4FD1C5]/10 border border-[#4FD1C5]/30 rounded-xl px-8 py-4">
            <p className="text-[#A8C0D6] mb-2">Total Timeline</p>
            <p className="text-3xl font-bold text-[#4FD1C5]">2-3 Weeks</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
