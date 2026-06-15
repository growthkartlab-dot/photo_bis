import { Camera, Instagram, MapPin, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-sora-black text-sora-cream py-16 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 group mb-6">
              <div className="bg-sora-rose text-white p-2 rounded-full transform group-hover:rotate-12 transition-transform">
                <Camera size={20} />
              </div>
              <span className="font-serif text-2xl font-semibold tracking-wide text-white">
                Sora De<span className="text-sora-rose">.</span>
              </span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Crafted moments studio in Raipur. Redefining the photobooth experience with aesthetics, quality, and heart.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com/sorade.in" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-white hover:bg-sora-rose hover:text-white transition-colors">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-white mb-6 uppercase tracking-wider text-sm">Experience</h4>
            <ul className="space-y-4">
              <li><a href="#why-us" className="text-gray-400 hover:text-sora-rose transition-colors text-sm">Why Sora De</a></li>
              <li><a href="#gallery" className="text-gray-400 hover:text-sora-rose transition-colors text-sm">Gallery</a></li>
              <li><a href="#packages" className="text-gray-400 hover:text-sora-rose transition-colors text-sm">Pricing & Packages</a></li>
              <li><a href="#events" className="text-gray-400 hover:text-sora-rose transition-colors text-sm">Event Rentals</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-white mb-6 uppercase tracking-wider text-sm">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-sora-rose shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">Spree Walk, Marine Drive,<br/>Telibandha, Raipur 492001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-sora-rose shrink-0" />
                <span className="text-gray-400 text-sm">+91 99999 99999</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-sora-rose shrink-0" />
                <span className="text-gray-400 text-sm">hello@sorade.in</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-white mb-6 uppercase tracking-wider text-sm">Studio Hours</h4>
            <ul className="space-y-4">
              <li className="flex justify-between border-b border-zinc-800 pb-2">
                <span className="text-gray-400 text-sm">Monday - Friday</span>
                <span className="text-white text-sm">5:00 PM - 10:30 PM</span>
              </li>
              <li className="flex justify-between border-b border-zinc-800 pb-2">
                <span className="text-gray-400 text-sm">Saturday - Sunday</span>
                <span className="text-white text-sm">5:00 PM - 10:30 PM</span>
              </li>
              <li className="pt-2">
                <p className="text-xs text-sora-rose italic">Walk-ins always welcome!</p>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Sora De Studios. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
