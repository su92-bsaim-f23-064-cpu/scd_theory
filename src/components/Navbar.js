import React from 'react';

function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-6 md:px-12 max-w-7xl mx-auto">
      <div className="text-lg font-medium tracking-wide">NEXT JS</div>
      <button className="bg-blue-600 hover:bg-blue-700 transition-colors text-white px-8 py-2 rounded shadow-lg text-sm font-medium">
        Cv
      </button>
    </nav>
  );
}

export default Navbar;
