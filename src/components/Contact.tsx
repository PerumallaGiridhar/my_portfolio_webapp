import React from 'react';
import { Mail, Linkedin, MapPin, GraduationCap } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-20 px-4 bg-slate-800/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-white text-center mb-12">Get In Touch</h2>
        
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700">
          <p className="text-slate-300 text-center mb-8">
            I'm always open to discussing new opportunities, innovative projects, or potential collaborations.
            Feel free to reach out!
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <a
              href="mailto:ravigiridhar786@gmail.com"
              className="flex items-center gap-4 bg-slate-700/50 rounded-lg p-4 hover:bg-slate-700 transition-colors border border-slate-600 hover:border-blue-500"
            >
              <div className="bg-blue-500/20 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <p className="text-slate-400">Email</p>
                <p className="text-white">ravigiridhar786@gmail.com</p>
              </div>
            </a>
            
            <a
              href="https://www.linkedin.com/in/giridhar-perumalla-930582124/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-slate-700/50 rounded-lg p-4 hover:bg-slate-700 transition-colors border border-slate-600 hover:border-blue-500"
            >
              <div className="bg-blue-500/20 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                <Linkedin className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <p className="text-slate-400">LinkedIn</p>
                <p className="text-white">Giridhar Perumalla</p>
              </div>
            </a>
            
            <div className="flex items-center gap-4 bg-slate-700/50 rounded-lg p-4 border border-slate-600">
              <div className="bg-green-500/20 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <p className="text-slate-400">Location</p>
                <p className="text-white">Andhra Pradesh, India</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 bg-slate-700/50 rounded-lg p-4 border border-slate-600">
              <div className="bg-purple-500/20 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <p className="text-slate-400">Education</p>
                <p className="text-white">B.Tech - NIT Agartala</p>
              </div>
            </div>
          </div>
        </div>
        
        <footer className="text-center text-slate-400 mt-12">
          <p>© 2024 Giridhar Perumalla. All rights reserved.</p>
        </footer>
      </div>
    </section>
  );
}
