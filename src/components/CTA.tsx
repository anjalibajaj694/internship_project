import React from 'react';

const CTA: React.FC = () => {
  return (
    <section className="py-20 bg-green-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your E-commerce Business?</h2>
        <p className="text-green-100 max-w-2xl mx-auto mb-10">Join thousands of successful businesses using our platform to sell online.</p>
        <div className="flex justify-center space-x-4">
          <button className="bg-white text-green-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
            Start Free Trial
          </button>
          <button className="border border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors">
            Contact Sales
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;