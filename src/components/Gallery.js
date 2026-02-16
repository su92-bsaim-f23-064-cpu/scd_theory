import React from 'react';
import Image from "next/image";

function Gallery() {
  const galleryImages = [
    { src: "/1.jpg", alt: "John Wick artwork 1" },
    { src: "/2.jpg", alt: "John Wick artwork 2" },
    { src: "/3.jpg", alt: "John Wick artwork 3" },
  ];

  return (
    <section className="mt-10 px-6 md:px-12 pb-20 max-w-7xl mx-auto">
      <h3 className="text-2xl font-bold font-serif mb-4">Gallery</h3>
      <div className="grid grid-cols-1 gap-6">
        {galleryImages.map((image) => (
          <div
            key={image.src}
            className="bg-[#020214] border border-[#1b1b3a] rounded shadow-lg overflow-hidden"
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={600}
              height={600}
              className="w-full h-auto object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;
