

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const heroImages = [
  {
    src: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1400&q=75&fm=webp",
    alt: "Laptop on a clean wooden desk",
  },
  {
    src: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1400&q=75&fm=webp",
    alt: "Neutral fashion clothing on a rail",
  },
  {
    src: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=1400&q=75&fm=webp",
    alt: "White and orange sneaker on a neutral background",
  },
  {
    src: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1400&q=75&fm=webp",
    alt: "Open book with coffee and glasses",
  },
];

const HeroSection = () => {
  const [textIndex, setTextIndex] = useState(0);
  const [currentImage, setCurrentImage] = useState(0);

  const texts = [
    "Order a phone or laptop today. Pay cash when it reaches your door.",
    "Shirts, suits and shoes in one place. Check the price, add to cart, done.",
    "Books for study and reading, delivered anywhere in Pakistan.",
    "Pay with Cash on Delivery, JazzCash or Easypaisa. No card needed.",
  ];

  const images = heroImages;

  // Text slider
  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % texts.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [texts.length]);

  // Image slider
  useEffect(() => {
    const slide = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(slide);
  }, [images.length]);

  const handleScroll = () => {
    const section = document.getElementById("category");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="w-full flex flex-col lg:flex-row items-center justify-center bg-paper px-5 sm:px-8 lg:px-16 py-8 lg:py-14 gap-8 overflow-hidden">
      {/* Left Side: Text */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full lg:w-1/2 flex flex-col justify-center text-left"
      >
        <h1 className="text-4xl lg:text-5xl font-extrabold text-ink mb-4 leading-tight">
          Phones, laptops, clothes and books, in one shop
        </h1>

        <motion.p
          key={textIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="text-gray-700 text-base lg:text-lg mb-6"
        >
          {texts[textIndex]}
        </motion.p>

        <button
          onClick={handleScroll}
          className="bg-accent hover:bg-[#D19400] text-ink py-3 px-6 rounded-lg w-max transition-all text-base font-medium shadow-md"
        >
          Shop Now
        </button>
      </motion.div>

      {/* Right Side: Image Slider */}
      <div className="w-full lg:w-1/2 flex justify-center items-center mt-8 lg:mt-0">
        <div className="relative aspect-[4/3] w-full lg:w-[85%] max-h-[400px] flex items-center justify-center bg-gray-100 rounded-2xl shadow-lg overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentImage}
              src={images[currentImage].src}
              alt={images[currentImage].alt} width="1400" height="1050" decoding="async" loading={currentImage === 0 ? "eager" : "lazy"}
              className="absolute inset-0 w-full h-full object-cover object-[center_35%]"
              initial={{ x: 200, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -200, opacity: 0 }}
              transition={{ duration: 0.8 }}
            />
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
