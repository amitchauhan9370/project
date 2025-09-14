import React from 'react';
import { Play } from 'lucide-react';
import DoctorSearch from '../components/DoctorSearch';
import Statistics from '../components/Statistics';
import Services from '../components/Services';
import TeamMembers from '../components/TeamMembers';
import Testimonials from '../components/Testimonials';
import AppointmentForm from '../components/AppointmentForm';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-teal-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900">
                Providing Quality{' '}
                <span className="text-teal-600">Healthcare</span> For A{' '}
                <span className="text-green-600">Brighter</span> And{' '}
                <span className="text-blue-600">Healthy</span> Future
              </h1>
              <p className="text-lg text-gray-600 max-w-lg">
                At our hospital, we are dedicated to providing exceptional medical care with compassion and expertise. 
                Your health and well-being are our top priorities, and we're committed to delivering personalized 
                healthcare solutions that meet your unique needs.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-teal-600 text-white px-6 py-3 rounded-md hover:bg-teal-700 transition-colors duration-200 font-medium">
                  Appointments
                </button>
                <button className="flex items-center space-x-2 text-teal-600 hover:text-teal-700 transition-colors duration-200">
                  <Play className="w-5 h-5" />
                  <span className="font-medium">Watch Video</span>
                </button>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Healthcare Professional"
                className="rounded-lg shadow-xl w-full max-w-md mx-auto"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-lg shadow-lg">
                <div className="text-2xl font-bold text-teal-600">24/7</div>
                <div className="text-sm text-gray-600">Available</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Doctor Search */}
      <DoctorSearch />

      {/* Statistics */}
      <Statistics />

      {/* Why Choose Us */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-teal-600 mb-4">
                You have lots of reasons to choose us
              </h2>
              <p className="text-gray-600 text-lg">
                Get the world's best medical care at your convenience and from the convenience of your home. 
                Our experienced doctors provide quality healthcare services using the latest medical technology 
                and treatment methods.
              </p>
              <button className="bg-teal-600 text-white px-6 py-3 rounded-md hover:bg-teal-700 transition-colors duration-200">
                Get started
              </button>
            </div>
            
            <div>
              <img
                src="https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Medical Team"
                className="rounded-lg shadow-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <Services />

      {/* Team Members */}
      <TeamMembers />

      {/* Testimonials */}
      <Testimonials />

      {/* Trusted Companies */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Trusted by 10,000+ companies around the world
          </h2>
          <div className="flex justify-center items-center space-x-8 opacity-60">
            <div className="text-2xl font-bold">Google</div>
            <div className="text-2xl font-bold">facebook</div>
            <div className="text-2xl font-bold text-red-600">YouTube</div>
            <div className="text-2xl font-bold">Pinterest</div>
            <div className="text-2xl font-bold">twitch</div>
            <div className="text-2xl font-bold">webflow</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;