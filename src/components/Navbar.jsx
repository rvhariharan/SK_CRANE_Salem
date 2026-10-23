import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Crane Availability', path: '/cranes' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      className={twMerge(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-sans',
        scrolled ? 'bg-secondary text-white shadow-md py-3' : 'bg-secondary/90 text-white py-4'
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src={`${import.meta.env.BASE_URL}sk-crane-services-logo.svg`}
            alt="SK Crane Services, Salem"
            className="h-12 md:h-14 w-auto transition-opacity group-hover:opacity-90"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={clsx(
                "font-medium text-lg transition-colors hover:text-primary relative group",
                location.pathname === link.path ? "text-primary" : "text-white"
              )}
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <div className="flex flex-col items-end mr-2">
            <span className="text-xs text-primary font-bold">24/7 Support</span>
            <a href="tel:+919443821114" className="font-bold text-lg hover:text-primary transition-colors">94438 21114</a>
          </div>
          <a
            href="tel:+919443821114"
            className="bg-primary text-secondary px-6 py-2.5 rounded hover:bg-yellow-400 transition-transform hover:scale-105 font-bold flex items-center gap-2"
          >
            <Phone size={18} />
            Call Now
          </a>
        </div>

        {/* Mobile Menu Button - High Contrast */}
        <div className="lg:hidden flex items-center gap-4">
          <a href="tel:+919443821114" className="bg-primary text-secondary p-2 rounded hover:bg-yellow-400">
            <Phone size={24} />
          </a>
          <button
            className="text-white hover:text-primary"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={clsx(
        "fixed inset-0 bg-secondary z-40 lg:hidden transition-transform duration-300 flex flex-col pt-24 px-6 gap-6 overflow-y-auto",
        isOpen ? "translate-x-0" : "translate-x-full"
      )}>
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className="text-white text-2xl font-bold hover:text-primary transition-colors border-b border-white/10 pb-4"
          >
            {link.name}
          </Link>
        ))}

        <div className="mt-4 flex flex-col gap-4">
          <div className="bg-white/5 p-4 rounded-lg">
            <h3 className="text-primary font-bold mb-2">Contact Numbers:</h3>
            <a href="tel:+919443821114" className="block text-xl text-white font-bold mb-2">94438 21114</a>
            <a href="tel:+919095779042" className="block text-lg text-slate-300">90957 79042</a>
            <a href="tel:+919094096333" className="block text-lg text-slate-300">90940 96333</a>
          </div>

          <a
            href="tel:+919443821114"
            className="bg-primary text-secondary w-full py-4 rounded font-bold text-center text-xl hover:bg-yellow-400 flex items-center justify-center gap-2"
          >
            <Phone size={24} />
            Call For Rent
          </a>
        </div>
      </div>
    </nav>
  );
}
