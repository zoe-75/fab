import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Portfolio() {
  const projects = [
    {
      title: "TechStart SaaS Platform",
      category: "Landing Page",
      description: "Complete redesign focused on conversion optimization and user onboarding.",
      result: "+180% conversions",
      image: "https://images.unsplash.com/photo-1750056393300-102f7c4b8bc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXNpZ24lMjBtb2NrdXAlMjBzY3JlZW58ZW58MXx8fHwxNzc0MjU4NTMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      tags: ["SaaS", "B2B", "Conversion"],
    },
    {
      title: "GreenLeaf Ecommerce",
      category: "Business Website",
      description: "Modern ecommerce site with seamless checkout and inventory management.",
      result: "3x more sales",
      image: "https://images.unsplash.com/photo-1687524690542-2659f268cde8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjB3ZWJzaXRlJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3NDE3OTE4OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      tags: ["Ecommerce", "Mobile", "UX"],
    },
    {
      title: "Bella Boutique Redesign",
      category: "Website Redesign",
      description: "Complete brand refresh with modern design and improved user experience.",
      result: "ROI in 30 days",
      image: "https://images.unsplash.com/photo-1759156771079-6fef5b8d66c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNwb25zaXZlJTIwd2Vic2l0ZSUyMG1vYmlsZSUyMGRlc2t0b3B8ZW58MXx8fHwxNzc0MjY2NzA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      tags: ["Fashion", "Redesign", "Branding"],
    },
    {
      title: "CloudSync Dashboard",
      category: "Web Application",
      description: "Intuitive dashboard for cloud storage management and team collaboration.",
      result: "+95% user retention",
      image: "https://images.unsplash.com/photo-1702047048032-e734daa2473d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwc3RhcnR1cCUyMHdvcmtzcGFjZSUyMGxhcHRvcHxlbnwxfHx8fDE3NzQyNjY3MDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      tags: ["SaaS", "Dashboard", "UI/UX"],
    },
    {
      title: "UrbanFit Wellness",
      category: "Business Website",
      description: "SEO-optimized site with booking system and membership management.",
      result: "Page 1 Google ranking",
      image: "https://images.unsplash.com/photo-1758873268663-5a362616b5a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB0ZWFtJTIwY29sbGFib3JhdGlvbnxlbnwxfHx8fDE3NzQyMDA3ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      tags: ["Health", "SEO", "Bookings"],
    },
    {
      title: "NexGen Consulting",
      category: "Corporate Website",
      description: "Premium corporate site showcasing services and building trust with clients.",
      result: "2.5x qualified leads",
      image: "https://images.unsplash.com/photo-1699026687712-5221e5d7b98b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBidXNpbmVzcyUyMG9mZmljZSUyMGJ1aWxkaW5nfGVufDF8fHx8MTc3NDI2NjcwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      tags: ["Corporate", "B2B", "Lead Gen"],
    },
  ];

  return (
    <section id="work" className="py-20 bg-[#1F2A38]">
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
            Our Work
          </h2>
          <p className="text-xl text-[#A8C0D6] max-w-2xl mx-auto">
            Real projects, real results for businesses like yours
          </p>
        </motion.div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="bg-[#0B0F1A] rounded-xl overflow-hidden border border-[#4FD1C5]/10 hover:border-[#4FD1C5]/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(79,209,197,0.15)]">
                {/* Image */}
                <div className="relative overflow-hidden aspect-video">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F1A] via-transparent to-transparent opacity-60"></div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#4FD1C5] text-[#0B0F1A] px-3 py-1 rounded-full text-sm font-semibold">
                      {project.category}
                    </span>
                  </div>

                  {/* View Project Icon */}
                  <div className="absolute top-4 right-4 w-10 h-10 bg-[#4FD1C5] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowUpRight className="text-[#0B0F1A]" size={20} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-[#A8C0D6] mb-4">{project.description}</p>
                  
                  {/* Result */}
                  <div className="mb-4">
                    <span className="inline-block bg-[#4FD1C5]/10 text-[#4FD1C5] px-3 py-1 rounded-full text-sm font-semibold">
                      {project.result}
                    </span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="text-[#A8C0D6] text-sm"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
