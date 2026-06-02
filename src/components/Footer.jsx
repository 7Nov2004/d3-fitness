import React from 'react';
import { Dumbbell, Share2, MessageCircle, Link, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-darker pt-16 pb-8 border-t border-gray-800">
      <div className="container mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 text-2xl font-heading font-black text-light mb-6">
              <Dumbbell className="text-primary w-8 h-8" />
              <span className="tracking-wider">D3 <span className="text-primary">FITNESS</span></span>
            </div>
            <p className="text-silver mb-6">
              Empowering your fitness journey with premium facilities, expert trainers, and a thriving community. Push your limits with us.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-dark rounded-full flex items-center justify-center text-silver hover:bg-primary hover:text-white transition-colors"><Share2 size={18} /></a>
              <a href="#" className="w-10 h-10 bg-dark rounded-full flex items-center justify-center text-silver hover:bg-primary hover:text-white transition-colors"><MessageCircle size={18} /></a>
              <a href="#" className="w-10 h-10 bg-dark rounded-full flex items-center justify-center text-silver hover:bg-primary hover:text-white transition-colors"><Link size={18} /></a>
              <a href="#" className="w-10 h-10 bg-dark rounded-full flex items-center justify-center text-silver hover:bg-primary hover:text-white transition-colors"><Mail size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-light font-bold uppercase mb-6 tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-silver hover:text-primary transition-colors">Home</a></li>
              <li><a href="#about" className="text-silver hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#services" className="text-silver hover:text-primary transition-colors">Services</a></li>
              <li><a href="#plans" className="text-silver hover:text-primary transition-colors">Membership Plans</a></li>
              <li><a href="#trainers" className="text-silver hover:text-primary transition-colors">Our Trainers</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-light font-bold uppercase mb-6 tracking-wider">Services</h4>
            <ul className="space-y-3">
              <li className="text-silver">Strength Training</li>
              <li className="text-silver">Cardio Fitness</li>
              <li className="text-silver">Personal Training</li>
              <li className="text-silver">Diet & Nutrition</li>
              <li className="text-silver">Group Classes</li>
            </ul>
          </div>

          {/* Working Hours */}
          <div>
            <h4 className="text-light font-bold uppercase mb-6 tracking-wider">Working Hours</h4>
            <ul className="space-y-3">
              <li className="flex justify-between border-b border-gray-800 pb-2">
                <span className="text-silver">Mon - Fri</span>
                <span className="text-primary font-medium">24 Hours</span>
              </li>
              <li className="flex justify-between border-b border-gray-800 pb-2">
                <span className="text-silver">Saturday</span>
                <span className="text-primary font-medium">6:00 AM - 10:00 PM</span>
              </li>
              <li className="flex justify-between pb-2">
                <span className="text-silver">Sunday</span>
                <span className="text-primary font-medium">8:00 AM - 8:00 PM</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-8 text-center flex flex-col md:flex-row justify-between items-center">
          <p className="text-silver text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} D3 Fitness Gym. Owned by Sachiel Fitness. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-silver hover:text-light transition-colors">Privacy Policy</a>
            <a href="#" className="text-silver hover:text-light transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
