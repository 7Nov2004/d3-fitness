import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Testimonials = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    
    gsap.fromTo(
      el.querySelectorAll('.test-card'),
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

  const testimonials = [
    {
      name: 'Michael R.',
      text: 'Joining D3 Fitness was the best decision I made this year. The trainers are incredible and the community keeps me motivated every single day.',
      role: 'Member for 2 years'
    },
    {
      name: 'Emma W.',
      text: 'State of the art equipment and extremely clean facilities. I love the group classes, they really push you to your limits in the best way possible.',
      role: 'Member for 6 months'
    },
    {
      name: 'David L.',
      text: 'The personalized diet plan and training regime completely transformed my physique. Highly recommend their Personal Training services.',
      role: 'Member for 1 year'
    }
  ];

  return (
    <section id="testimonials" ref={sectionRef} className="py-24 bg-darker">
      <div className="container mx-auto px-6">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 text-light">CLIENT <span className="text-primary">SUCCESS</span></h2>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <div key={index} className="test-card bg-dark p-8 rounded-lg relative">
              <Quote size={40} className="text-primary/20 absolute top-4 right-4" />
              <p className="text-silver italic mb-6 relative z-10 leading-relaxed">"{test.text}"</p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold text-xl mr-4">
                  {test.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-light">{test.name}</h4>
                  <p className="text-sm text-silver">{test.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default Testimonials;
