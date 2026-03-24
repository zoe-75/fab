import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Work', href: '#work' },
    { name: 'Process', href: '#process' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#0B0F1A]/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2">
            <span className="text-2xl font-bold">
              <span className="text-[#4FD1C5]">FAB</span>
              <span className="text-white"> VENTURES</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[#A8C0D6] hover:text-[#4FD1C5] transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#audit"
              className="bg-[#4FD1C5] text-[#0B0F1A] px-6 py-3 rounded-lg font-semibold hover:bg-[#3A86FF] hover:shadow-[0_0_20px_rgba(79,209,197,0.5)] transition-all duration-300"
            >
              Get a Free Audit
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white p-2"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#1F2A38] border-t border-[#4FD1C5]/20">
          <div className="container mx-auto px-4 py-4 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-[#A8C0D6] hover:text-[#4FD1C5] transition-colors duration-200 py-2"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#audit"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block bg-[#4FD1C5] text-[#0B0F1A] px-6 py-3 rounded-lg font-semibold text-center hover:bg-[#3A86FF] transition-all duration-300"
            >
              Get a Free Audit
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
