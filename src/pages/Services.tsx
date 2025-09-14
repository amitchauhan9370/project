import React from 'react';
import { Stethoscope, Heart, Brain, Eye, Bone, Zap } from 'lucide-react';
import Services from '../components/Services';

const ServicesPage: React.FC = () => {
  const featuredServices = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Cardiology',
      description: 'Comprehensive heart care with advanced diagnostic and treatment options.',
      features: ['EKG & Stress Testing', 'Cardiac Catheterization', 'Heart Surgery', 'Preventive Care']
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'Neurology',
      description: 'Expert neurological care for brain and nervous system conditions.',
      features: ['Brain Imaging', 'Stroke Treatment', 'Epilepsy Management', 'Memory Disorders']
    },
    {
      icon: <Bone className="w-8 h-8" />,
      title: 'Orthopedics',
      description: 'Specialized bone and joint treatments for optimal mobility.',
      features: ['Joint Replacement', 'Sports Medicine', 'Spine Surgery', 'Physical Therapy']
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: 'Ophthalmology',
      description: 'Complete eye care services from routine exams to surgery.',
      features: ['Cataract Surgery', 'Retinal Care', 'LASIK', 'Glaucoma Treatment']
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-600 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">Our Medical Services</h1>
          <p className="text-xl text-teal-100 max-w-3xl mx-auto">
            We provide comprehensive healthcare services with state-of-the-art facilities and experienced medical professionals committed to your well-being.
          </p>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Specialties</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our specialized departments offer world-class medical care with the latest technology and treatment methods.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredServices.map((service, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
                <div className="text-teal-600 mb-4">{service.icon}</div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <div className="w-2 h-2 bg-teal-600 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="mt-6 text-teal-600 font-semibold hover:text-teal-700 transition-colors duration-200">
                  Learn More →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Services */}
      <Services />

      {/* Emergency Care */}
      <section className="bg-red-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Zap className="w-8 h-8 text-red-600" />
                <h2 className="text-3xl font-bold text-gray-900">24/7 Emergency Care</h2>
              </div>
              <p className="text-gray-600 text-lg mb-6">
                Our emergency department is staffed 24/7 with experienced healthcare professionals ready to handle any medical emergency. We're equipped with the latest medical technology to provide immediate, life-saving care when you need it most.
              </p>
              <div className="space-y-3">
                <div className="flex items-center text-gray-700">
                  <div className="w-2 h-2 bg-red-600 rounded-full mr-3"></div>
                  Trauma Care & Surgery
                </div>
                <div className="flex items-center text-gray-700">
                  <div className="w-2 h-2 bg-red-600 rounded-full mr-3"></div>
                  Critical Care Medicine
                </div>
                <div className="flex items-center text-gray-700">
                  <div className="w-2 h-2 bg-red-600 rounded-full mr-3"></div>
                  Emergency Diagnostics
                </div>
                <div className="flex items-center text-gray-700">
                  <div className="w-2 h-2 bg-red-600 rounded-full mr-3"></div>
                  Pediatric Emergency Care
                </div>
              </div>
              <div className="mt-8">
                <div className="bg-red-600 text-white inline-block px-4 py-2 rounded-md font-semibold text-lg">
                  Emergency: 911
                </div>
              </div>
            </div>
            <div>
              <img
                src="https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Emergency Care"
                className="rounded-lg shadow-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;