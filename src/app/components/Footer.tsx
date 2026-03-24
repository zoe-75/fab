import { Mail, Phone, MapPin, Twitter, Linkedin, Github, Instagram } from 'lucide-react';

export function Footer() {
  const navigation = [
    { name: 'Services', href: '#services' },
    { name: 'Work', href: '#work' },
    { name: 'Process', href: '#process' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'FAQ', href: '#faq' },
  ];

  const services = [
    { name: 'Landing Pages', href: '#services' },
    { name: 'Business Websites', href: '#services' },
    { name: 'Website Redesigns', href: '#services' },
    { name: 'SEO Optimization', href: '#services' },
  ];


  const social = [
    { name: 'Twitter', icon: Twitter, href: 'https://x.com/Fab_Ventures' },
    { name: 'LinkedIn', icon: Linkedin, href: '#' },
    // { name: 'GitHub', icon: Github, href: '#' },
    { name: 'Instagram', icon: Instagram, href: '#' },
  ];

  return (
    <footer className="bg-[#0B0F1A] border-t border-[#4FD1C5]/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <a href="#" className="flex items-center space-x-2 mb-4">
              <span className="text-2xl font-bold">
                <span className="text-[#4FD1C5]">FAB</span>
                <span className="text-white"> VENTURES</span>
              </span>
            </a>
            <p className="text-[#A8C0D6] mb-6">
              Building high-converting websites for small businesses. Results-driven, modern, and affordable.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4">
              {social.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className="w-10 h-10 bg-[#1F2A38] rounded-lg flex items-center justify-center text-[#A8C0D6] hover:bg-[#4FD1C5] hover:text-[#0B0F1A] transition-all duration-300"
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold mb-4">Navigation</h3>
            <ul className="space-y-3">
              {navigation.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-[#A8C0D6] hover:text-[#4FD1C5] transition-colors duration-200"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-3">
              {services.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-[#A8C0D6] hover:text-[#4FD1C5] transition-colors duration-200"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Mail className="text-[#4FD1C5] flex-shrink-0 mt-1" size={20} />
                <a
                  href="mailto:contact.fabventures@gmail.com"
                  className="text-[#A8C0D6] hover:text-[#4FD1C5] transition-colors duration-200"
                >
                  contact.fabventures@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="text-[#4FD1C5] flex-shrink-0 mt-1" size={20} />
                <a
                  href="tel:+234 8060191833"
                  className="text-[#A8C0D6] hover:text-[#4FD1C5] transition-colors duration-200"
                >
                  (234) 8060191833
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="text-[#4FD1C5] flex-shrink-0 mt-1" size={20} />
                <span className="text-[#A8C0D6]">
                  San Francisco, CA
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#4FD1C5]/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#A8C0D6] text-sm">
            © {new Date().getFullYear()} FAB VENTURES. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-[#A8C0D6] hover:text-[#4FD1C5] transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#" className="text-[#A8C0D6] hover:text-[#4FD1C5] transition-colors duration-200">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
