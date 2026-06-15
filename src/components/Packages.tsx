import { motion } from 'motion/react';
import { Check } from 'lucide-react';

export default function Packages() {
  const packages = [
    {
      name: "Classic Package",
      price: "₹499",
      description: "Perfect for a quick session with your bestie.",
      features: [
        "2 Printed Photostrips (2x6\")",
        "HD Digital Copies (QR Scan)",
        "Standard Studio Props",
        "Choice of Frame Template"
      ],
      isPopular: false
    },
    {
      name: "Premium Package",
      price: "₹899",
      description: "More poses, more prints, more memories.",
      features: [
        "4 Printed Photostrips (2x6\") OR 2 Large Prints (4x6\")",
        "HD High-res Digital Copies",
        "Premium & Themed Props",
        "Boomerang / GIF File Included",
        "Soft Retouching filter"
      ],
      isPopular: true
    },
    {
      name: "Event Package",
      price: "Custom",
      description: "Bring the Sora De experience to your party.",
      features: [
        "Unlimited Prints for Guests",
        "Custom Frame Design (Logos/Names)",
        "On-site Attendant",
        "Physical & Digital Album",
        "Premium Backdrop Setup"
      ],
      isPopular: false
    }
  ];

  return (
    <section id="packages" className="py-24 bg-sora-cream bg-grid-pattern relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white pointer-events-none"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-sm font-semibold tracking-widest text-sora-rose uppercase mb-3">Pricing</h2>
          <h3 className="text-4xl font-serif text-sora-black mb-4">Packages crafted for you</h3>
          <p className="text-gray-600">Transparent pricing. No hidden fees. Just great memories.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-center">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className={`relative bg-white rounded-3xl p-8 shadow-sm border ${
                pkg.isPopular ? 'border-sora-rose ring-2 ring-sora-rose/20 lg:-translate-y-4' : 'border-gray-200 hover:border-sora-pink'
              } transition-all`}
            >
              {pkg.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-sora-rose text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8 border-b border-gray-100 pb-8">
                <h4 className="text-xl font-medium text-sora-black mb-2">{pkg.name}</h4>
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-4xl font-serif font-semibold text-sora-black">{pkg.price}</span>
                  {pkg.price !== "Custom" && <span className="text-gray-500 text-sm">/ session</span>}
                </div>
                <p className="text-gray-500 text-sm">{pkg.description}</p>
              </div>
              
              <ul className="mb-8 space-y-4">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check size={18} className="text-sora-rose shrink-0 mt-0.5" />
                    <span className="text-gray-600 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <a 
                href={pkg.price === "Custom" ? "#events" : "#book"} 
                className={`block w-full text-center py-3 rounded-full font-medium transition-colors ${
                  pkg.isPopular 
                    ? 'bg-sora-black text-white hover:bg-zinc-800' 
                    : 'bg-sora-pink text-sora-black hover:bg-sora-rose hover:text-white'
                }`}
              >
                {pkg.price === "Custom" ? "Inquire Now" : "Select Package"}
              </a>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
