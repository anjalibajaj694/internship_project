import React from 'react';

const Stats: React.FC = () => {
  return (
    <section className="py-16 bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="section-hidden">
            <div className="stat-number">97%</div>
            <p className="text-gray-200 mt-2">Customer Satisfaction Rate</p>
          </div>
          <div className="section-hidden">
            <div className="stat-number">15K+</div>
            <p className="text-gray-200 mt-2">Active Stores</p>
          </div>
          <div className="section-hidden">
            <div className="stat-number">$4.2B+</div>
            <p className="text-gray-200 mt-2">Processed Last Year</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;