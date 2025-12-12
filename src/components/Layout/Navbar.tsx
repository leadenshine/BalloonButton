import React from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed w-full z-50 bg-black/80 backdrop-blur-md text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <span className="text-xl font-bold tracking-wider">CORP<span className="text-blue-500">VISION</span></span>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#hero" className="hover:text-blue-500 transition-colors px-3 py-2 rounded-md text-sm font-medium">Home</a>
              <a href="#services" className="hover:text-blue-500 transition-colors px-3 py-2 rounded-md text-sm font-medium">Services</a>
              <a href="#about" className="hover:text-blue-500 transition-colors px-3 py-2 rounded-md text-sm font-medium">About</a>
              <a href="#contact" className="hover:text-blue-500 transition-colors px-3 py-2 rounded-md text-sm font-medium">Contact</a>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-black">
            <a href="#hero" onClick={() => setIsOpen(false)} className="block hover:bg-gray-800 px-3 py-2 rounded-md text-base font-medium">Home</a>
            <a href="#services" onClick={() => setIsOpen(false)} className="block hover:bg-gray-800 px-3 py-2 rounded-md text-base font-medium">Services</a>
            <a href="#about" onClick={() => setIsOpen(false)} className="block hover:bg-gray-800 px-3 py-2 rounded-md text-base font-medium">About</a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="block hover:bg-gray-800 px-3 py-2 rounded-md text-base font-medium">Contact</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
