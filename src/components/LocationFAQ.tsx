import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, MapPin, Clock } from 'lucide-react';

const faqs = [
  {
    question: "Do we need to book a session in advance?",
    answer: "Walk-ins are always welcome for our Classic and Premium photobooth sessions! However, we highly recommend booking in advance for weekends or special holidays to avoid waiting times."
  },
  {
    question: "How long does a session take?",
    answer: "A standard session takes about 10-15 minutes, including choosing props, taking the photos, and waiting for your instant prints. Event rentals are customized to your schedule."
  },
  {
    question: "Do we get digital copies of our photos?",
    answer: "Yes, absolutely! All our packages include a QR code printed on your photostrip. Just scan it with your phone to instantly download high-resolution digital copies and boomerangs."
  },
  {
    question: "Can we rent Sora De for our private event?",
    answer: "Yes, we bring the premium photobooth experience to weddings, birthdays, corporate events, and college fests in and around Raipur. Get in touch via our Events section for a custom quote."
  },
  {
    question: "What are your opening hours?",
    answer: "We are open every day from 5:00 PM to 10:30 PM. Perfect for an aesthetic evening out with friends or family at Marine Drive!"
  }
];

export default function LocationFAQ() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section id="location" className="py-24 bg-sora-cream border-t border-sora-pink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Location details */}
          <div>
            <h2 className="text-sm font-semibold tracking-widest text-sora-rose uppercase mb-3">Visit Us</h2>
            <h3 className="text-4xl font-serif text-sora-black mb-8">Drop by our studio.</h3>
            
            <div className="space-y-6 mb-10">
              <div className="flex gap-4 p-6 bg-white rounded-2xl border border-sora-pink shadow-sm">
                <MapPin className="text-sora-rose shrink-0 mt-1" size={24} />
                <div>
                  <h4 className="font-semibold text-sora-black mb-1">Spree Walk, Marine Drive</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Telibandha Lake, Raipur,<br />
                    Chhattisgarh 492001
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4 p-6 bg-white rounded-2xl border border-sora-pink shadow-sm">
                <Clock className="text-sora-rose shrink-0 mt-1" size={24} />
                <div>
                  <h4 className="font-semibold text-sora-black mb-1">Studio Timings</h4>
                  <p className="text-gray-600 text-sm">
                    Monday – Sunday<br />
                    5:00 PM – 10:30 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Google Map Mock - Uses an actual iframe embed for Raipur Marine Drive area */}
            <div className="w-full h-64 bg-gray-200 rounded-2xl overflow-hidden shadow-inner border border-gray-200">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14875.02102142278!2d81.65219491740925!3d21.241551608470557!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28dd3017a1b023%3A0xe54cbcc3f019f2d1!2sMarine%20Drive%20Raipur!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Sora De Location Map"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              ></iframe>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div>
            <h2 className="text-sm font-semibold tracking-widest text-sora-rose uppercase mb-3">Got Questions?</h2>
            <h3 className="text-4xl font-serif text-sora-black mb-8">Frequently asked.</h3>
            
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div 
                  key={index}
                  className="bg-white border border-sora-pink rounded-2xl overflow-hidden shadow-sm transition-all hover:border-sora-rose/50"
                >
                  <button
                    className="w-full text-left px-6 py-5 flex justify-between items-center bg-white"
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  >
                    <span className="font-medium text-sora-black pr-4">{faq.question}</span>
                    <span className="text-sora-rose shrink-0 bg-sora-pink p-1 rounded-full">
                      {openFaq === index ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </button>
                  
                  <AnimatePresence>
                    {openFaq === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-5 text-gray-600 text-sm leading-relaxed border-t border-gray-50/50 pt-2">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
