import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const MembershipPlans = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    
    gsap.fromTo(
      el.querySelectorAll('.plan-card'),
      { opacity: 0, scale: 0.9 },
      {
        opacity: 1,
        scale: 1,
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

  const plans = [
    {
      name: 'Basic',
      price: '$29',
      duration: '/ month',
      features: ['Access to gym equipment', 'Locker room access', 'Free Wi-Fi', '1 Group class per week'],
      popular: false
    },
    {
      name: 'Pro',
      price: '$59',
      duration: '/ month',
      features: ['All Basic features', 'Unlimited group classes', '1 Personal training session', 'Access to sauna & spa', 'Nutrition consultation'],
      popular: true
    },
    {
      name: 'Elite',
      price: '$99',
      duration: '/ month',
      features: ['All Pro features', 'Unlimited personal training', 'Premium locker', 'Free protein shakes', 'Bring a guest for free'],
      popular: false
    }
  ];

  return (
    <section id="plans" ref={sectionRef} className="py-24 bg-dark">
      <div className="container mx-auto px-6">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 text-light">MEMBERSHIP <span className="text-primary">PLANS</span></h2>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -15 }}
              className={`plan-card relative bg-darker p-8 rounded-lg border ${plan.popular ? 'border-primary shadow-[0_0_20px_rgba(230,57,70,0.2)]' : 'border-gray-800'} flex flex-col`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-bold tracking-wider uppercase">
                  Most Popular
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-light mb-4 uppercase tracking-wider">{plan.name}</h3>
                <div className="flex justify-center items-end">
                  <span className="text-5xl font-black text-primary">{plan.price}</span>
                  <span className="text-silver ml-2 mb-1">{plan.duration}</span>
                </div>
              </div>

              <div className="flex-grow">
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-silver">
                      <Check size={20} className="text-primary mr-3 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button className={`w-full py-4 rounded-md font-bold uppercase tracking-wide transition-all duration-300 ${plan.popular ? 'bg-primary text-white hover:bg-red-600' : 'bg-transparent border-2 border-silver text-light hover:border-primary hover:text-primary'}`}>
                Choose Plan
              </button>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default MembershipPlans;
