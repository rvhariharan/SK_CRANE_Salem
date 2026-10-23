import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export default function Navbar() {
  const [openLocation, setOpenLocation] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isOpen = openLocation === location.pathname;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenLocation(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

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
            type="button"
            className="relative z-50 rounded p-2 text-white hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            onClick={() => setOpenLocation(isOpen ? null : location.pathname)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={clsx(
        "fixed inset-x-0 bottom-0 z-40 flex flex-col gap-6 overflow-y-auto bg-secondary px-6 pt-6 pb-8 lg:hidden",
        scrolled ? "top-[4.5rem]" : "top-20",
        !isOpen && "pointer-events-none"
      )}
        id="mobile-navigation"
        style={{ transform: isOpen ? 'translateX(0)' : 'translateX(100%)' }}
        aria-label="Mobile navigation"
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <nav className="flex flex-col gap-5" aria-label="Main menu">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setOpenLocation(null)}
              className="border-b border-white/10 pb-4 text-xl font-bold text-white transition-colors hover:text-primary"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="mt-2 flex flex-col gap-4">
          <div className="rounded-lg bg-white/5 p-4">
            <h3 className="mb-2 font-bold text-primary">Contact Numbers:</h3>
            <a href="tel:+919443821114" className="mb-2 block text-xl font-bold text-white">94438 21114</a>
            <a href="tel:+919095779042" className="block text-lg text-slate-300">90957 79042</a>
            <a href="tel:+919094096333" className="block text-lg text-slate-300">90940 96333</a>
          </div>

          <a
            href="tel:+919443821114"
            className="flex w-full items-center justify-center gap-2 rounded bg-primary py-4 text-center text-xl font-bold text-secondary hover:bg-yellow-400"
          >
            <Phone size={24} />
            Call For Rent
          </a>
        </div>
      </div>
    </nav>
  );
}
