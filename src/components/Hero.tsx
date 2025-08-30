import React from 'react'

const Hero: React.FC = () => {
  return (
    <section className="pt-28 pb-20 hero-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
            The Future of <span className="text-green-600">E-commerce</span> is Here
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
            Empower your business with our all-in-one e-commerce platform. Everything you need to start, run, and grow your online store.
          </p>
          <div className="flex justify-center space-x-4">
            <button className="bg-green-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-600 transition-colors">
              Start Free Trial
            </button>
            <button className="border border-green-500 text-green-500 px-6 py-3 rounded-lg font-medium hover:bg-green-50 transition-colors">
              Watch Demo
            </button>
          </div>
        </div>
        
        <div className="mt-16 relative max-w-6xl mx-auto">
          <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-600 rounded-2xl blur-xl opacity-20"></div>
          <div className="relative bg-white rounded-2xl shadow-xl p-2">
            <div className="rounded-xl overflow-hidden">
              <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80" alt="Dashboard preview" className="w-full h-auto" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero