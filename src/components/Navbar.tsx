import { useState, useEffect } from 'react';
import { Menu, X, Camera } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onOpenStudio: () => void;
}

export default function Navbar({ onOpenStudio }: NavbarProps) {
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
    { name: 'Why Sora De', href: '#why-us' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Packages', href: '#packages' },
    { name: 'Events', href: '#events' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-sora-cream/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="bg-sora-rose text-white p-2 rounded-full transform group-hover:rotate-12 transition-transform">
              <Camera size={20} />
            </div>
            <span className="font-serif text-xl font-semibold tracking-wide text-sora-black">
              Sora De<span className="text-sora-rose">.</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-700 hover:text-sora-rose transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-sora-rose transition-all group-hover:w-full"></span>
              </a>
            ))}
            <button
              onClick={onOpenStudio}
              className="bg-sora-rose text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-rose-400 transition-all transform hover:scale-105 active:scale-95 shadow-md flex items-center gap-2"
            >
              Open Studio ✨
            </button>
            <a
              href="#book"
              className="bg-sora-black text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-zinc-800 transition-all transform hover:scale-105 active:scale-95 shadow-md flex items-center gap-2"
            >
              Book 
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-sora-black hover:bg-sora-pink rounded-full transition-colors"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[60] bg-sora-cream flex flex-col pt-24 px-6"
          >
            <button
              className="absolute top-6 right-6 p-2 text-sora-black bg-sora-pink rounded-full"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X size={24} />
            </button>
            
            <div className="flex flex-col gap-6 text-center">
              {navLinks.map((link, i) => (
                <motion.a
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-serif text-3xl text-sora-black hover:text-sora-rose transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.1 }}
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenStudio();
                }}
                className="mt-8 bg-sora-rose text-white py-4 rounded-full font-medium text-lg shadow-lg"
              >
                Open Studio ✨
              </motion.button>
              <motion.a
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.1 + 0.1 }}
                href="#book"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-4 bg-sora-black text-white py-4 rounded-full font-medium text-lg shadow-lg"
              >
                Book Your Profile
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
