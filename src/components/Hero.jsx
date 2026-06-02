import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef(null);
  
  useEffect(() => {
    // Parallax effect on scroll
    gsap.to('.hero-bg', {
      yPercent: 50,
      ease: 'none',
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });
  }, []);

  return (
    <section id="home" ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="hero-bg absolute inset-0 w-full h-full bg-cover bg-center z-0"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop)' }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-darker/80 z-10" />

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-black mb-6 text-light"
        >
          PUSH YOUR <span className="text-primary text-transparent bg-clip-text bg-gradient-to-r from-primary to-red-400">LIMITS</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-lg md:text-xl text-silver mb-10"
        >
          Join D3 Fitness Gym today and transform your body with state-of-the-art equipment, expert trainers, and a community that drives you.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <a href="#plans" className="px-8 py-4 bg-primary text-white font-bold rounded-md uppercase tracking-wide hover:bg-red-600 hover:shadow-[0_0_15px_rgba(230,57,70,0.5)] transition-all duration-300">
            Join Now
          </a>
          <a href="#services" className="px-8 py-4 border-2 border-silver text-light font-bold rounded-md uppercase tracking-wide hover:border-primary hover:text-primary transition-all duration-300">
            View Services
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
