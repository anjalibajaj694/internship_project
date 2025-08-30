import React from 'react';

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Everything You Need to Succeed</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">Our platform provides all the tools and features to create, manage, and grow your online store.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Add your feature cards here */}
          <div className="bg-gray-50 rounded-xl p-6 feature-card section-hidden">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Product Management</h3>
            <p className="text-gray-600">Easily add, edit, and organize your products with our intuitive management system.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;