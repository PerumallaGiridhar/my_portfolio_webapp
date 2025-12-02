import React from 'react';
import { Briefcase, Calendar } from 'lucide-react';

export function Experience() {
  const experiences = [
    {
      company: 'io.net',
      role: 'Senior Software Engineer',
      period: 'April 2024 - Present',
      location: 'Dubai, United Arab Emirates',
      highlights: [
        'Developed backend architecture for multi-currency payment system enabling cluster bookings with USDC/IOCOIN',
        'Designed and implemented refund logic accounting for fluctuating token values',
        'Built automated earnings calculations for hardware suppliers with downtime penalties',
        'Developed and audited Solana smart contracts for staking mechanisms',
        'Created staking marketplace for multi-participant co-staking with revenue sharing',
        'Implemented structured reward distribution system for hardware suppliers',
        'Designed on-chain escrow mechanism for secure, trustless settlements',
        'Integrated smart contract logic with backend services for seamless off-chain/on-chain interaction'
      ]
    },
    {
      company: 'CloudSEK',
      role: 'Senior Backend Engineer - AIDE',
      period: 'April 2021 - May 2024',
      location: 'Bengaluru, Karnataka, India',
      highlights: [
        'Created platform for threat researchers with DNS information filtering using React and ChakraUI',
        'Designed highly scalable tagging system with microservices architecture',
        'Developed Asset-Extractor for asynchronous tagging of hundreds of millions of daily documents',
        'Engineered read-through cache handling 1000+ requests/second with 3ms hit times using Aerospike',
        'Built Cert-Stream logs ingestion pipeline for Fake Domain Finder product',
        'Architected Clickhouse-based filtration service for brand protection',
        'Implemented comprehensive DNS follow-up pipeline with reverse DNS lookup support'
      ]
    },
    {
      company: 'CloudSEK',
      role: 'ML Backend Engineer',
      period: 'January 2020 - April 2021',
      location: 'Bengaluru, Karnataka, India',
      highlights: [
        'Deployed Kubernetes to production with AWS spot instances for cost optimization',
        'Single-handedly deployed Prometheus-operator monitoring system for 50+ microservices',
        'Developed complex PromQL queries and Grafana dashboards for system analysis',
        'Deployed Prometheus adapter for Kubernetes HPA with custom metrics',
        'Implemented central logging system with Grafana Loki for 500+ services',
        'Designed Model Inventory project as REST interface for AI/ML models',
        'Maintained ML-Infra processing 10,000 documents per hour',
        'Built CI pipelines and migrated services to Kubernetes incrementally'
      ]
    },
    {
      company: 'Wipro Limited',
      role: 'Project Engineer',
      period: 'July 2018 - January 2020',
      location: 'Bengaluru, Karnataka, India',
      highlights: [
        'Python Development'
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-white text-center mb-12">Professional Experience</h2>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-blue-500 via-purple-500 to-transparent"></div>
          
          {experiences.map((exp, index) => (
            <div key={index} className="mb-12 relative">
              <div className={`md:flex ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 items-center`}>
                {/* Timeline dot */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-slate-900 z-10"></div>
                
                {/* Content */}
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
                  <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-blue-500 transition-all">
                    <div className="flex items-center gap-2 mb-2 justify-start md:justify-end">
                      <Briefcase className="w-5 h-5 text-blue-400" />
                      <h3 className="text-white">{exp.company}</h3>
                    </div>
                    
                    <p className="text-blue-400 mb-2">{exp.role}</p>
                    
                    <div className="flex items-center gap-2 text-slate-400 mb-1 justify-start md:justify-end">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.period}</span>
                    </div>
                    
                    <p className="text-slate-400 mb-4">{exp.location}</p>
                    
                    <ul className="space-y-2 text-slate-300 text-left">
                      {exp.highlights.map((highlight, hIndex) => (
                        <li key={hIndex} className="flex gap-2">
                          <span className="text-blue-400 mt-1">•</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
