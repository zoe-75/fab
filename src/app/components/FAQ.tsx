import { motion } from 'motion/react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';

export function FAQ() {
  const faqs = [
    {
      question: "How long does it take to build a website?",
      answer: "Most projects are completed within 2-3 weeks. Landing pages typically take 1-2 weeks, while full business websites take 2-3 weeks. We'll give you a precise timeline during our discovery call based on your specific requirements.",
    },
    {
      question: "What's included in the price?",
      answer: "All our packages include custom design, development, mobile responsiveness, SEO optimization, and revisions. Business websites also include a content management system, analytics setup, and post-launch support. There are no hidden fees.",
    },
    {
      question: "Do you offer revisions?",
      answer: "Yes! All packages include multiple rounds of revisions. Landing pages include 2 rounds, while business websites and redesigns include 3 rounds. We want you to be completely satisfied with your website.",
    },
    {
      question: "Will my website be mobile-friendly?",
      answer: "Absolutely. Every website we build is fully responsive and optimized for all devices - desktop, tablet, and mobile. We follow a mobile-first approach to ensure perfect performance on every screen size.",
    },
    {
      question: "Do I own the website after it's built?",
      answer: "Yes, you own everything. Upon final payment, you'll receive full ownership of all design files, code, and assets. We'll also provide documentation and training on how to update your site.",
    },
    {
      question: "What if I need help after launch?",
      answer: "Business website and redesign packages include 1 month of post-launch support. After that, we offer affordable maintenance plans or you can reach out for specific updates on an hourly basis.",
    },
    {
      question: "Can you help with content and copywriting?",
      answer: "Yes! While our base packages assume you'll provide content, we can help with copywriting and content strategy for an additional fee. We'll discuss this during our discovery call.",
    },
    {
      question: "What platform do you build on?",
      answer: "We use modern, proven technologies based on your needs. For most businesses, we recommend WordPress or custom React builds. We'll recommend the best solution for your specific situation during our consultation.",
    },
  ];

  return (
    <section id="faq" className="py-20 bg-[#0B0F1A]">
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
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-[#A8C0D6] max-w-2xl mx-auto">
            Got questions? We've got answers.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-[#1F2A38] border border-[#4FD1C5]/10 rounded-xl px-6 hover:border-[#4FD1C5]/30 transition-colors duration-300"
              >
                <AccordionTrigger className="text-left text-white hover:text-[#4FD1C5] transition-colors py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-[#A8C0D6] pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-[#A8C0D6] mb-4">
            Still have questions?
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
