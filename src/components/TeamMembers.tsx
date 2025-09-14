import React from 'react';
import { Linkedin, Twitter, Facebook } from 'lucide-react';

const TeamMembers: React.FC = () => {
  const team = [
    {
      name: 'John Carter',
      role: 'CEO & CO-FOUNDER',
      image: 'https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'Experienced healthcare leader with 15+ years in medical administration and patient care excellence.',
      social: { linkedin: '#', twitter: '#', facebook: '#' }
    },
    {
      name: 'Sophie Moore',
      role: 'DENTAL SPECIALIST',
      image: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'Board-certified dentist specializing in cosmetic dentistry and oral surgery with 10+ years experience.',
      social: { linkedin: '#', twitter: '#', facebook: '#' }
    },
    {
      name: 'Matt Cannon',
      role: 'ORTHOPEDIC SURGEON',
      image: 'https://images.pexels.com/photos/6749772/pexels-photo-6749772.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'Expert orthopedic surgeon specializing in joint replacement and sports medicine procedures.',
      social: { linkedin: '#', twitter: '#', facebook: '#' }
    },
    {
      name: 'Andy Smith',
      role: 'BRAIN SURGEON',
      image: 'https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'Renowned neurosurgeon with expertise in complex brain procedures and minimally invasive techniques.',
      social: { linkedin: '#', twitter: '#', facebook: '#' }
    },
    {
      name: 'Lily Woods',
      role: 'HEART SPECIALIST',
      image: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'Cardiologist specializing in preventive care and advanced treatment of cardiovascular diseases.',
      social: { linkedin: '#', twitter: '#', facebook: '#' }
    },
    {
      name: 'Patrick Meyer',
      role: 'EYE SPECIALIST',
      image: 'https://images.pexels.com/photos/6749772/pexels-photo-6749772.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'Ophthalmologist with expertise in cataract surgery, retinal disorders, and vision correction.',
      social: { linkedin: '#', twitter: '#', facebook: '#' }
    }
  ];

  return (
    <div className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet our team members</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our experienced medical professionals are dedicated to providing exceptional healthcare services with compassion and expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div key={index} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300">
              <div className="aspect-w-3 aspect-h-4">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-teal-600 font-medium text-sm mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm mb-4">{member.description}</p>
                
                <div className="flex justify-center space-x-3">
                  <a
                    href={member.social.linkedin}
                    className="p-2 bg-gray-100 rounded-full hover:bg-teal-100 hover:text-teal-600 transition-colors duration-200"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={member.social.twitter}
                    className="p-2 bg-gray-100 rounded-full hover:bg-teal-100 hover:text-teal-600 transition-colors duration-200"
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                  <a
                    href={member.social.facebook}
                    className="p-2 bg-gray-100 rounded-full hover:bg-teal-100 hover:text-teal-600 transition-colors duration-200"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamMembers;