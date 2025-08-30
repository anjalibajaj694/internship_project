import React from 'react'

const Header: React.FC = () => {
  return (
    <nav className="fixed w-full bg-white bg-opacity-90 backdrop-blur-sm z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <span className="text-xl font-bold text-green-600">CommercePro</span>
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#features" className="text-gray-600 hover:text-green-500 transition-colors">Features</a>
            <a href="#solutions" className="text-gray-600 hover:text-green-500 transition-colors">Solutions</a>
            <a href="#testimonials" className="text-gray-600 hover:text-green-500 transition-colors">Testimonials</a>
            <a href="#pricing" className="text-gray-600 hover:text-green-500 transition-colors">Pricing</a>
          </div>
          <button className="bg-green-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-600 transition-colors">
            Get Started
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Header