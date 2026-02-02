import React from 'react';
import { RxRulerSquare } from "react-icons/rx"; 
import { FaFirstAid, FaCogs } from "react-icons/fa"; 

function ServiceCard({ icon, title }) {
  return (
    <div className="bg-white text-black rounded-lg p-8 flex flex-col items-center text-center shadow-lg hover:shadow-2xl transition-shadow duration-300">
      <div className="mb-4 text-black">
        {icon}
      </div>
      <h4 className="font-bold text-lg mb-4">{title}</h4>
      <p className="text-xs text-gray-700 leading-relaxed mb-6">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti suscipit iure corporis 
        temporibus ipsa exercitationem nesciunt impedit modi, est quae harum eaque cumque 
        provident sit maiores enim corrupti aspernatur dolores.
      </p>
      <span className="text-xs font-semibold cursor-pointer hover:underline">
        Dummy text
      </span>
    </div>
  );
}

function Services() {
  return (
    <section className="mt-20 px-6 md:px-12 pb-20 max-w-7xl mx-auto">
      <h3 className="text-2xl font-bold font-serif mb-4">Services I Offer</h3>
      <p className="text-xs md:text-sm text-gray-300 mb-12 max-w-5xl leading-relaxed">
        Legendary assassin John Wick (Keanu Reeves) retired from his violent career after marrying the love of his life. 
        Her sudden death leaves John in deep mourning. When sadistic mobster Iosef Tarasov (Alfie Allen) and his thugs 
        steal John's prized car and kill the puppy that was a last gift from his wife, John unleashes the remorseless 
        killing machine within and seeks vengeance. Meanwhile, Iosef's father (Michael Nyqvist) -- John's former colleague -- 
        puts a huge bounty on John's head.
      </p>

      {/* Cards Container */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1 */}
        <ServiceCard 
          icon={<RxRulerSquare className="text-3xl" />} 
          title="Dummy Text" 
        />
        
        {/* Card 2 */}
        <ServiceCard 
          icon={<FaFirstAid className="text-3xl" />} 
          title="Dummy Text" 
        />

        {/* Card 3 */}
        <ServiceCard 
          icon={<FaCogs className="text-3xl" />} 
          title="Dummy Text" 
        />
      </div>
    </section>
  );
}

export default Services;
