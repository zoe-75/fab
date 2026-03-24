import { motion } from 'motion/react';
import { Check } from 'lucide-react';

export function Pricing() {
  const plans = [
    {
      name: "Landing Page",
      price: "$2,500",
      description: "Perfect for validating your idea or running ad campaigns",
      features: [
        "Single high-converting page",
        "Mobile responsive design",
        "SEO optimization",
        "Contact form integration",
        "2 rounds of revisions",
        "2 week delivery",
      ],
      popular: false,
    },
    {
      name: "Business Website",
      price: "$5,000",
      description: "Complete website for established businesses",
      features: [
        "Up to 7 custom pages",
        "Mobile responsive design",
        "Advanced SEO setup",
        "Content management system",
        "Contact & lead forms",
        "Analytics integration",
        "3 rounds of revisions",
        "3 week delivery",
        "1 month support",
      ],
      popular: true,
    },
    {
      name: "Website Redesign",
      price: "$4,000",
      description: "Modernize your existing website",
      features: [
        "Complete redesign",
        "Performance optimization",
        "Mobile responsive",
        "SEO improvements",
        "Content migration",
        "Analytics setup",
        "3 rounds of revisions",
        "2-3 week delivery",
        "1 month support",
      ],
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-[#1F2A38]">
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
            Transparent Pricing
          </h2>
          <p className="text-xl text-[#A8C0D6] max-w-2xl mx-auto">
            No hidden fees. No surprises. Just honest pricing.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative bg-[#0B0F1A] rounded-xl p-8 border ${
                plan.popular
                  ? 'border-[#4FD1C5] shadow-[0_0_40px_rgba(79,209,197,0.2)]'
                  : 'border-[#4FD1C5]/10 hover:border-[#4FD1C5]/30'
              } transition-all duration-300`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-[#4FD1C5] text-[#0B0F1A] px-4 py-1 rounded-full text-sm font-bold">
                    MOST POPULAR
                  </span>
                </div>
              )}

              {/* Plan Name */}
              <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>

              {/* Description */}
              <p className="text-[#A8C0D6] mb-6">{plan.description}</p>

              {/* Price */}
              <div className="mb-6">
                <span className="text-5xl font-bold text-[#4FD1C5]">{plan.price}</span>
                <span className="text-[#A8C0D6] ml-2">starting from</span>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="text-[#4FD1C5] flex-shrink-0 mt-1" size={20} />
                    <span className="text-[#A8C0D6]">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <a
                href="#audit"
                className={`block text-center py-4 rounded-lg font-semibold transition-all duration-300 ${
                  plan.popular
                    ? 'bg-[#4FD1C5] text-[#0B0F1A] hover:bg-[#3A86FF] hover:shadow-[0_0_30px_rgba(79,209,197,0.5)]'
                    : 'bg-[#4FD1C5]/10 text-[#4FD1C5] border border-[#4FD1C5] hover:bg-[#4FD1C5]/20'
                }`}
              >
                Get Started
              </a>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-[#A8C0D6] mb-4">
            Need something custom? We can build it.
          </p>
          <a
            href="#audit"
            className="text-[#4FD1C5] hover:text-[#3A86FF] font-semibold transition-colors duration-200"
          >
            Schedule a free consultation →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
