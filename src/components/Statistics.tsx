import React, { useEffect, useState } from 'react';

const Statistics: React.FC = () => {
  const [counters, setCounters] = useState({
    satisfaction: 0,
    onlinePatients: 0,
    recovered: 0,
    growth: 0
  });

  useEffect(() => {
    const animateCounters = () => {
      const targets = {
        satisfaction: 99,
        onlinePatients: 15000,
        recovered: 12000,
        growth: 240
      };

      const duration = 2000; // 2 seconds
      const steps = 60; // 60 fps
      const stepDuration = duration / steps;

      let step = 0;
      const interval = setInterval(() => {
        step++;
        const progress = step / steps;
        
        setCounters({
          satisfaction: Math.floor(targets.satisfaction * progress),
          onlinePatients: Math.floor(targets.onlinePatients * progress),
          recovered: Math.floor(targets.recovered * progress),
          growth: Math.floor(targets.growth * progress)
        });

        if (step >= steps) {
          clearInterval(interval);
          setCounters(targets);
        }
      }, stepDuration);

      return () => clearInterval(interval);
    };

    const timer = setTimeout(animateCounters, 500);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    {
      number: `${counters.satisfaction}%`,
      label: 'Customer Satisfaction',
      color: 'text-green-600'
    },
    {
      number: `${counters.onlinePatients.toLocaleString()}+`,
      label: 'Online Patients',
      color: 'text-blue-600'
    },
    {
      number: `${counters.recovered.toLocaleString()}+`,
      label: 'Patients Recovered',
      color: 'text-purple-600'
    },
    {
      number: `${counters.growth}%`,
      label: 'Company Growth',
      color: 'text-orange-600'
    }
  ];

  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our results in numbers</h2>
          <p className="text-gray-600">Trusted by thousands of patients worldwide</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className={`text-4xl font-bold ${stat.color} mb-2`}>
                {stat.number}
              </div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Statistics;