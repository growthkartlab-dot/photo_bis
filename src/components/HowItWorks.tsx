import { motion } from 'motion/react';

export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Walk In",
      desc: "Visit our aesthetic studio at Marine Drive. No prior booking required for regular sessions."
    },
    {
      num: "02",
      title: "Pose & Click",
      desc: "Grab some fun props, step in front of the lens, and let your true self shine through."
    },
    {
      num: "03",
      title: "Instant Prints",
      desc: "Watch the magic happen as our premium printers deliver your photos in seconds."
    },
    {
      num: "04",
      title: "Take Home Memories",
      desc: "Leave with a beautiful keepsake and a QR code for your digital copies."
    }
  ];

  return (
    <section className="py-24 bg-sora-cream border-t border-sora-pink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold tracking-widest text-sora-rose uppercase mb-3">How It Works</h2>
          <h3 className="text-4xl font-serif text-sora-black">Four Steps to Forever</h3>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-[1px] bg-sora-rose/30 -translate-y-1/2 z-0"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="relative bg-white p-8 rounded-2xl shadow-sm border border-sora-pink hover:-translate-y-2 transition-transform text-center"
              >
                <div className="w-16 h-16 mx-auto bg-sora-rose text-white rounded-full flex items-center justify-center font-serif text-xl font-bold mb-6 shadow-md border-4 border-white ring-1 ring-sora-pink">
                  {step.num}
                </div>
                <h4 className="text-xl font-semibold text-sora-black mb-3">{step.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
