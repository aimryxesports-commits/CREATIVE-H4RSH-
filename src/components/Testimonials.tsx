import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: "Rohit Shrivastava",
    role: "Proprietor, Blue Sky Café",
    content: "The poster design for our café event was next level. Harsh understood exactly what vibe we wanted. Best part? Fast delivery without any fuss.",
    initials: "RS"
  },
  {
    name: "Anas Khan",
    role: "E-com Business Owner",
    content: "Needed reels that actually looked professional for my brand. Harsh's motion edits are world-class. Conversion increased surely.",
    initials: "AK"
  },
  {
    name: "Priyanka Verma",
    role: "Lifestyle YouTuber",
    content: "My thumbnails look so much cleaner now. The cinematic touch Harsh adds is rare. Definitely my go-to designer from now on.",
    initials: "PV"
  },
  {
    name: "Sumeet Singh",
    role: "Independent Tech Reviewer",
    content: "Clean, minimal, and premium. That's how I describe Harsh's work. He's very professional and handles revisions patiently.",
    initials: "SS"
  }
];

export default function Testimonials() {
  return (
    <section className="py-32 relative overflow-hidden bg-matte-black/30">
      <div className="container mx-auto px-6">
        <div className="mb-20">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-[10px] uppercase tracking-[0.4em] text-white/40 mb-4"
          >
            Feedback
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-medium"
          >
            Client <span className="text-white/40 italic">Voices</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="glass p-10 rounded-[2rem] border-white/5 relative group transition-all duration-500 hover:bg-white/[0.04]"
            >
              <Quote className="absolute top-8 right-8 text-white/5 group-hover:text-white/10 transition-colors" size={40} />
              
              <div className="flex items-center gap-2 mb-6">
                 {[...Array(5)].map((_, j) => <Star key={j} size={10} fill="white" className="text-white" />)}
              </div>

              <p className="text-lg md:text-xl text-white/70 font-light leading-relaxed mb-10 italic">
                &quot;{testimonial.content}&quot;
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full glass border-white/10 flex items-center justify-center font-display font-bold text-white/40 group-hover:text-white transition-colors">
                   {testimonial.initials}
                </div>
                <div>
                   <h4 className="text-sm font-bold tracking-tight">{testimonial.name}</h4>
                   <p className="text-[10px] uppercase tracking-widest text-white/30">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
