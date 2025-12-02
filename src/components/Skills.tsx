import React from 'react';

export function Skills() {
  const skillCategories = [
    {
      category: 'Blockchain & Web3',
      skills: ['Solana', 'Smart Contracts', 'Rust', 'Web3.0', 'DeFi', 'Staking Mechanisms']
    },
    {
      category: 'Backend Languages',
      skills: ['Rust', 'Python', 'Go', 'Node.js', 'TypeScript']
    },
    {
      category: 'Databases',
      skills: ['PostgreSQL', 'Clickhouse', 'Aerospike', 'RabbitMQ']
    },
    {
      category: 'Cloud & DevOps',
      skills: ['Kubernetes', 'AWS', 'Docker', 'Prometheus', 'Grafana', 'CI/CD']
    },
    {
      category: 'Architecture',
      skills: ['Microservices', 'Distributed Systems', 'Event-Driven', 'Scalable Systems']
    },
    {
      category: 'Frontend',
      skills: ['React', 'ChakraUI', 'UI/UX Design']
    }
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-slate-800/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-white text-center mb-12">Technical Skills</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-blue-500 transition-all hover:transform hover:scale-105"
            >
              <h3 className="text-blue-400 mb-4">{category.category}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="bg-slate-700/50 text-slate-300 px-3 py-1 rounded-full border border-slate-600"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
