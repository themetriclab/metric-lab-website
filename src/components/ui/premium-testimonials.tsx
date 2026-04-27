import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Quote, Star, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';

const testimonials = [
  {
    name: "James Harrington",
    role: "Owner",
    company: "Harrington Plumbing & Heating",
    initials: "JH",
    rating: 5,
    text: "I used to dread missing calls when we were out on jobs. Now the AI picks up every single one and I don't have to worry about it. I don't need to be answering calls at 9pm anymore. I've actually got my evenings back and I'd recommend this to any tradesman who's tired of doing everything themselves.",
    results: ["More free time", "Never miss a lead", "Highly recommend"]
  },
  {
    name: "Sarah Mitchell",
    role: "Managing Director",
    company: "Mitchell Electrical Services",
    initials: "SM",
    rating: 5,
    text: "Having to listen back through voicemails was a pain, and needing to check my calendar to see if I was available was not convenient. Now it all happens automatically and I can actually focus on running the business. If you're in the trades and want to stop losing leads, just get in touch with these guys.",
    results: ["Stress-free follow-ups", "Focus on the work", "Would recommend"]
  },
  {
    name: "Dan Cooper",
    role: "Founder",
    company: "Cooper Roofing & Exteriors",
    initials: "DC",
    rating: 5,
    text: "I wasn't sure about AI at first, but it's been brilliant. The AI receptionist handles enquiries while we're up on a roof, and the scheduling just takes care of itself. Best decision I've made for the business. Any trades company looking to save time needs this.",
    results: ["Saves hours weekly", "Captures every enquiry", "Game changer"]
  },
  {
    name: "Tom Brennan",
    role: "Business Owner",
    company: "",
    initials: "TB",
    rating: 5,
    text: "Erik and the team built me an automation that creates trending and SEO optimized blog posts for my website. It's been a massive help. I never had the time to sit down and write content, and now it just gets done for me. Really impressed with what they put together.",
    results: ["Automated content", "SEO optimized", "Saves time"]
  },
];

export function PremiumTestimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 600 : -600,
      opacity: 0,
      scale: 0.9,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 600 : -600,
      opacity: 0,
      scale: 0.9,
    })
  };

  const nextTestimonial = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="relative w-full overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">Client Success Stories</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
            Trusted by <span className="gradient-text">Industry Leaders</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Real results from real trades businesses we've helped automate.
          </p>
        </motion.div>

        {/* Main Testimonial Carousel */}
        <div className="relative min-h-[380px] md:min-h-[320px]">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.23, 0.86, 0.39, 0.96] }}
              className="absolute inset-0"
            >
              <div className="glass-card rounded-2xl p-8 md:p-10 relative overflow-hidden h-full">
                {/* Subtle gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />

                {/* Quote icon */}
                <div className="absolute top-6 right-8 opacity-10">
                  <Quote className="w-16 h-16 text-primary" />
                </div>

                <div className="relative z-10 flex flex-col md:flex-row gap-6 md:gap-10">
                  {/* User Info */}
                  <div className="flex flex-col items-center md:items-start md:min-w-[160px]">
                    <div className="relative mb-4">
                      <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-xl font-heading font-bold text-primary">
                        {testimonials[currentIndex].initials}
                      </div>
                      <motion.div
                        className="absolute inset-0 rounded-full border-2 border-primary/30"
                        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 3, repeat: Infinity }}
                      />
                    </div>

                    <p className="font-heading font-semibold text-foreground text-center md:text-left">
                      {testimonials[currentIndex].name}
                    </p>
                    <p className="text-xs text-muted-foreground text-center md:text-left">
                      {testimonials[currentIndex].role}
                    </p>
                    {testimonials[currentIndex].company && (
                      <p className="text-xs text-primary mt-0.5 text-center md:text-left">
                        {testimonials[currentIndex].company}
                      </p>
                    )}

                    {/* Stars */}
                    <div className="flex gap-1 mt-3">
                      {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.1 }}
                        >
                          <Star className="w-4 h-4 fill-primary text-primary" />
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col justify-center">
                    <p className="text-foreground/90 text-base md:text-lg leading-relaxed mb-6 italic">
                      "{testimonials[currentIndex].text}"
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {testimonials[currentIndex].results.map((result, i) => (
                        <motion.span
                          key={result}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 + i * 0.1 }}
                          className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium border border-primary/20"
                        >
                          {result}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <motion.button
            onClick={prevTestimonial}
            className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowLeft className="w-4 h-4" />
          </motion.button>

          <div className="flex gap-2">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-primary scale-125'
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              />
            ))}
          </div>

          <motion.button
            onClick={nextTestimonial}
            className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
