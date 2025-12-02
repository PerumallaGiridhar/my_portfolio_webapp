import React from 'react';
import { Github, Linkedin, Mail, ChevronDown } from 'lucide-react';

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-6 flex items-center justify-center text-white shadow-2xl">
            <span className="text-5xl">GP</span>
          </div>
        </div>
        
        <h1 className="text-white mb-4">
          Giridhar Perumalla
        </h1>
        
        <p className="text-xl text-blue-400 mb-6 max-w-3xl mx-auto">
          Innovative Software Engineer | 7+ years | Web3.0 | Solana | Python | Rust | Go | NodeJS | Fullstack | Kubernetes Specialist
        </p>
        
        <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
          Senior Software Engineer crafting scalable blockchain solutions and distributed systems. 
          Specializing in Web3 infrastructure, smart contracts, and cloud-native architectures.
        </p>
        
        <div className="flex gap-4 justify-center mb-12">
          <a
            href="https://www.linkedin.com/in/giridhar-perumalla-930582124/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors"
          >
            <Linkedin className="w-5 h-5" />
            LinkedIn
          </a>
          <button
            onClick={() => scrollToSection('contact')}
            className="bg-slate-700 hover:bg-slate-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors"
          >
            <Mail className="w-5 h-5" />
            Contact
          </button>
        </div>
        
        <button
          onClick={() => scrollToSection('about')}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-slate-400 hover:text-white transition-colors animate-bounce"
        >
          <ChevronDown className="w-8 h-8" />
        </button>
      </div>
    </section>
  );
}
