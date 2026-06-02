import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Dumbbell, HeartPulse, Activity, Utensils } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    
    gsap.fromTo(
      el.querySelectorAll('.service-card'),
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

  const services = [
    {
      title: 'Strength Training',
      description: 'Build muscle and increase strength with our state-of-the-art free weights and resistance machines.',
      icon: <Dumbbell size={48} className="text-primary mb-4" />
    },
    {
      title: 'Cardio Fitness',
      description: 'Improve your endurance and burn calories in our extensive cardio zone featuring treadmills, ellipticals, and more.',
      icon: <HeartPulse size={48} className="text-primary mb-4" />
    },
    {
      title: 'Personal Training',
      description: 'Achieve your goals faster with customized workout plans and one-on-one guidance from our expert coaches.',
      icon: <Activity size={48} className="text-primary mb-4" />
    },
    {
      title: 'Diet & Nutrition',
      description: 'Fuel your body right with personalized meal plans designed by our certified sports nutritionists.',
      icon: <Utensils size={48} className="text-primary mb-4" />
    }
  ];

  return (
    <section id="services" ref={sectionRef} className="py-24 bg-darker">
      <div className="container mx-auto px-6">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 text-light">OUR <span className="text-primary">SERVICES</span></h2>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -10 }}
              className="service-card bg-dark p-8 rounded-lg border border-dark hover:border-primary transition-colors duration-300 group"
            >
              <div className="group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-light mb-3 uppercase">{service.title}</h3>
              <p className="text-silver leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default Services;
