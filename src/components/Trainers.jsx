import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Share2, MessageCircle, Link } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Trainers = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    
    gsap.fromTo(
      el.querySelectorAll('.trainer-card'),
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
        }
      }
    );
  }, []);

  const trainers = [
    {
      name: 'John Doe',
      specialty: 'Strength & Conditioning',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop'
    },
    {
      name: 'Sarah Smith',
      specialty: 'Yoga & Flexibility',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1470&auto=format&fit=crop'
    },
    {
      name: 'Mike Johnson',
      specialty: 'Bodybuilding',
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1470&auto=format&fit=crop'
    }
  ];

  return (
    <section id="trainers" ref={sectionRef} className="py-24 bg-darker">
      <div className="container mx-auto px-6">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 text-light">EXPERT <span className="text-primary">TRAINERS</span></h2>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {trainers.map((trainer, index) => (
            <div key={index} className="trainer-card relative group overflow-hidden rounded-lg">
              <img 
                src={trainer.image} 
                alt={trainer.name} 
                className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-darker via-darker/50 to-transparent opacity-80 transition-opacity duration-300"></div>
              
              <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-2xl font-bold text-light mb-1 uppercase">{trainer.name}</h3>
                <p className="text-primary mb-4">{trainer.specialty}</p>
                
                <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  <a href="#" className="text-silver hover:text-white transition-colors"><Share2 size={20} /></a>
                  <a href="#" className="text-silver hover:text-white transition-colors"><MessageCircle size={20} /></a>
                  <a href="#" className="text-silver hover:text-white transition-colors"><Link size={20} /></a>
                </div>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default Trainers;
