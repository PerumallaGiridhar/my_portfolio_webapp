import React from 'react';
import { Code2, Database, Cloud, Blocks } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-white text-center mb-12">About Me</h2>
        
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 mb-12 border border-slate-700">
          <p className="text-slate-300 mb-6">
            As a Senior Software Engineer with over 7 years of experience, I specialize in building scalable, innovative solutions 
            at the intersection of blockchain technology and cloud infrastructure. Currently at io.net, I design and develop 
            sophisticated backend architectures for decentralized compute networks.
          </p>
          <p className="text-slate-300 mb-6">
            My expertise spans across blockchain development (Solana smart contracts), distributed systems, and cloud-native 
            technologies. I've successfully deployed Kubernetes clusters, built microservices architectures processing hundreds 
            of millions of documents daily, and developed Web3 payment systems handling multi-currency transactions.
          </p>
          <p className="text-slate-300">
            I hold a B.Tech in Electronics and Communication from the National Institute of Technology Agartala, and I'm 
            passionate about leveraging cutting-edge technology to solve complex real-world problems.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-blue-500 transition-colors">
            <div className="bg-blue-500/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Blocks className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-white mb-2">Blockchain</h3>
            <p className="text-slate-400">Solana smart contracts, Web3 infrastructure, and DeFi solutions</p>
          </div>
          
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-purple-500 transition-colors">
            <div className="bg-purple-500/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Code2 className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-white mb-2">Backend Development</h3>
            <p className="text-slate-400">Rust, Python, Go, Node.js for high-performance systems</p>
          </div>
          
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-green-500 transition-colors">
            <div className="bg-green-500/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Cloud className="w-6 h-6 text-green-400" />
            </div>
            <h3 className="text-white mb-2">Cloud Native</h3>
            <p className="text-slate-400">Kubernetes, AWS, microservices architecture</p>
          </div>
          
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-orange-500 transition-colors">
            <div className="bg-orange-500/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Database className="w-6 h-6 text-orange-400" />
            </div>
            <h3 className="text-white mb-2">Data Systems</h3>
            <p className="text-slate-400">PostgreSQL, Clickhouse, Aerospike at scale</p>
          </div>
        </div>
      </div>
    </section>
  );
}
