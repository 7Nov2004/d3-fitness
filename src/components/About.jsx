import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    
    gsap.fromTo(
      el.querySelectorAll('.fade-up'),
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

  return (
    <section id="about" ref={sectionRef} className="py-24 bg-dark">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image */}
          <div className="w-full lg:w-1/2 fade-up relative">
            <div className="absolute inset-0 bg-primary translate-x-4 translate-y-4 rounded-lg -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1470&auto=format&fit=crop" 
              alt="D3 Fitness Gym Equipment" 
              className="w-full h-auto rounded-lg object-cover shadow-xl"
            />
          </div>

          {/* Text Content */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-light fade-up">
              WELCOME TO <span className="text-primary">D3 FITNESS</span>
            </h2>
            <p className="text-silver mb-6 fade-up text-lg leading-relaxed">
              At D3 Fitness Gym, we are more than just a place to workout. We are a dedicated community committed to helping you achieve your ultimate fitness goals. Our facility boasts top-of-the-line equipment, diverse training areas, and a motivating atmosphere.
            </p>
            <p className="text-silver mb-8 fade-up text-lg leading-relaxed">
              Whether you are a beginner taking your first steps into fitness, or a seasoned athlete looking to break through plateaus, our expert trainers and comprehensive programs are designed to support your journey every step of the way.
            </p>
            
            <div className="flex gap-8 fade-up">
              <div>
                <h4 className="text-3xl font-black text-primary">5000+</h4>
                <p className="text-silver uppercase tracking-wider text-sm mt-1">Happy Members</p>
              </div>
              <div>
                <h4 className="text-3xl font-black text-primary">50+</h4>
                <p className="text-silver uppercase tracking-wider text-sm mt-1">Pro Trainers</p>
              </div>
              <div>
                <h4 className="text-3xl font-black text-primary">24/7</h4>
                <p className="text-silver uppercase tracking-wider text-sm mt-1">Gym Access</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
