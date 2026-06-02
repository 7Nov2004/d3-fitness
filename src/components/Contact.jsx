import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    
    gsap.fromTo(
      el.querySelectorAll('.contact-animate'),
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
    <section id="contact" ref={sectionRef} className="py-24 bg-dark">
      <div className="container mx-auto px-6">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 text-light">GET IN <span className="text-primary">TOUCH</span></h2>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
          
          {/* Contact Info */}
          <div className="w-full lg:w-1/3 space-y-8 contact-animate">
            <h3 className="text-2xl font-bold text-light uppercase mb-6">Contact Info</h3>
            
            <div className="flex items-start">
              <MapPin className="text-primary mr-4 mt-1 flex-shrink-0" size={24} />
              <div>
                <h4 className="font-bold text-light mb-1">Location</h4>
                <a href="https://maps.app.goo.gl/RouH1bvbP5xfpfy16" target="_blank" rel="noreferrer" className="text-silver hover:text-primary transition-colors block">View on Google Maps</a>
              </div>
            </div>
            
            <div className="flex items-start">
              <Phone className="text-primary mr-4 mt-1 flex-shrink-0" size={24} />
              <div>
                <h4 className="font-bold text-light mb-1">Phone</h4>
                <p className="text-silver">+91 8430333367</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <Mail className="text-primary mr-4 mt-1 flex-shrink-0" size={24} />
              <div>
                <h4 className="font-bold text-light mb-1">Email</h4>
                <p className="text-silver">info@d3fitness.com</p>
              </div>
            </div>

            <div className="pt-6">
              <a 
                href="https://wa.me/918430333367" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center px-6 py-3 bg-[#25D366] hover:bg-[#1ebd5a] text-white font-bold rounded-md transition-colors"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="w-full lg:w-2/3 contact-animate">
            <form className="bg-darker p-8 rounded-lg border border-gray-800">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-silver text-sm font-bold mb-2" htmlFor="name">Name</label>
                  <input className="w-full bg-dark text-light border border-gray-800 rounded py-3 px-4 focus:outline-none focus:border-primary transition-colors" id="name" type="text" placeholder="Your Name" />
                </div>
                <div>
                  <label className="block text-silver text-sm font-bold mb-2" htmlFor="email">Email</label>
                  <input className="w-full bg-dark text-light border border-gray-800 rounded py-3 px-4 focus:outline-none focus:border-primary transition-colors" id="email" type="email" placeholder="Your Email" />
                </div>
              </div>
              <div className="mb-6">
                <label className="block text-silver text-sm font-bold mb-2" htmlFor="subject">Subject</label>
                <input className="w-full bg-dark text-light border border-gray-800 rounded py-3 px-4 focus:outline-none focus:border-primary transition-colors" id="subject" type="text" placeholder="Subject" />
              </div>
              <div className="mb-6">
                <label className="block text-silver text-sm font-bold mb-2" htmlFor="message">Message</label>
                <textarea className="w-full bg-dark text-light border border-gray-800 rounded py-3 px-4 focus:outline-none focus:border-primary transition-colors h-32 resize-none" id="message" placeholder="Your Message"></textarea>
              </div>
              <button className="w-full flex items-center justify-center py-4 bg-primary text-white font-bold rounded-md uppercase tracking-wide hover:bg-red-600 transition-colors" type="button">
                <span>Send Message</span>
                <Send size={18} className="ml-2" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
