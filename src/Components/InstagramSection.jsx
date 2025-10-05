import React from "react";

const InstagramSection = () => {
  const images = [
    "public/images/cups/Rectangle 9.png",
    "public/images/cups/Rectangle 10.png",
    "public/images/cups/Rectangle 11.png",
    "public/images/cups/Rectangle 12.png",
    "public/images/cups/Rectangle 13.png",
    "public/images/cups/Rectangle 14.png",
    "public/images/cups/Rectangle 15.png",
    "public/images/cups/Rectangle 16.png",
  ];

  return (
    <div className="text-center py-10 px-4 md:px-16 bg-white">
      <p className="text-lg text-[#1B1A1A] mb-2">Follow Us Now</p>
      <h2 className="text-4xl md:text-5xl font-bold text-[#331A15] mb-8">
        <span className="font-cursive">Follow on Instagram</span>
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {images.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`Instagram ${index + 1}`}
            className="w-full h-auto object-cover rounded"
          />
        ))}
      </div>
    </div>
  );
};

export default InstagramSection;
