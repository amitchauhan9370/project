import React from 'react';

const Services: React.FC = () => {
  const services = [
    {
      image: 'https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=400',
      title: 'Dental treatments',
      description: 'Comprehensive dental care services including cleanings, fillings, crowns, and oral surgery for optimal oral health.'
    },
    {
      image: 'https://images.pexels.com/photos/4099467/pexels-photo-4099467.jpeg?auto=compress&cs=tinysrgb&w=400',
      title: 'Bones treatments',
      description: 'Specialized orthopedic care for fractures, joint problems, and musculoskeletal conditions with advanced treatment methods.'
    },
    {
      image: 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400',
      title: 'Diagnosis',
      description: 'State-of-the-art diagnostic services including imaging, laboratory tests, and comprehensive health screenings.'
    },
    {
      image: 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400',
      title: 'Cardiology',
      description: 'Complete cardiovascular care including preventive cardiology, diagnostic testing, and treatment of heart conditions.'
    },
    {
      image: 'https://images.pexels.com/photos/4099467/pexels-photo-4099467.jpeg?auto=compress&cs=tinysrgb&w=400',
      title: 'Surgery',
      description: 'Advanced surgical procedures performed by expert surgeons using minimally invasive techniques when possible.'
    },
    {
      image: 'https://images.pexels.com/photos/5752242/pexels-photo-5752242.jpeg?auto=compress&cs=tinysrgb&w=400',
      title: 'Eye care',
      description: 'Comprehensive eye care services including routine exams, vision correction, and treatment of eye diseases.'
    }
  ];

  return (
    <div className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Services we provide</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We offer comprehensive healthcare services with state-of-the-art facilities and experienced medical professionals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 group"
            >
              <div className="aspect-w-16 aspect-h-10 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <button className="text-teal-600 font-medium hover:text-teal-700 transition-colors duration-200">
                  Learn more →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;