import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

export function SocialProof() {
  const testimonials = [
    {
      quote: "FAB Ventures completely transformed our online presence. Our conversion rate increased by 180% in just 3 months.",
      name: "Sarah Johnson",
      role: "CEO, TechStart Inc.",
      result: "180% increase in conversions",
      rating: 5,
    },
    {
      quote: "Professional, responsive, and results-driven. They delivered a website that actually brings in customers, not just traffic.",
      name: "Michael Chen",
      role: "Founder, GreenLeaf Co.",
      result: "3x more qualified leads",
      rating: 5,
    },
    {
      quote: "Best investment we've made. The website paid for itself within the first month through increased sales.",
      name: "Emily Rodriguez",
      role: "Owner, Bella Boutique",
      result: "ROI in 30 days",
      rating: 5,
    },
  ];

  const clients = [
    "TechStart",
    "GreenLeaf",
    "Bella Boutique",
    "CloudSync",
    "UrbanFit",
    "NexGen",
  ];

  return (
    <section className="py-20 bg-[#0B0F1A]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Client Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#A8C0D6] mb-8 uppercase tracking-wider text-sm">
            Trusted by Growing Businesses
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {clients.map((client, index) => (
              <div
                key={index}
                className="text-2xl font-bold text-[#4FD1C5]/30 hover:text-[#4FD1C5]/60 transition-colors duration-300"
              >
                {client}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-[#A8C0D6] max-w-2xl mx-auto">
            Real results from real businesses
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-[#1F2A38] rounded-xl p-8 border border-[#4FD1C5]/10 hover:border-[#4FD1C5]/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(79,209,197,0.1)] group"
            >
              {/* Quote Icon */}
              <div className="mb-4">
                <Quote className="text-[#4FD1C5]" size={32} />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-[#4FD1C5] text-[#4FD1C5]"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-[#A8C0D6] mb-6 italic">"{testimonial.quote}"</p>

              {/* Author */}
              <div className="border-t border-[#4FD1C5]/10 pt-4">
                <p className="text-white font-semibold">{testimonial.name}</p>
                <p className="text-[#A8C0D6] text-sm mb-2">{testimonial.role}</p>
                <div className="inline-block bg-[#4FD1C5]/10 text-[#4FD1C5] px-3 py-1 rounded-full text-sm font-semibold">
                  {testimonial.result}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
