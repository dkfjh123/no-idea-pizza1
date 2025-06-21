import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

import youtubeImage from "@assets/youtue_nip_1750472593136.png";
import logoImage from "@assets/화면 캡처 2025-06-17 232626_1750472611046.png";
import pizza1Image from "@assets/pizza1_1750472637464.png";
import pizza2Image from "@assets/pizza2_1750472632218.png";
import chefImage from "@assets/yunjihwan_94747_An_illustration_of_a_young_Korean_pizza_chef__0f54ccdd-924f-429b-ab9e-e423adfe7f17_1_1750472870593.png";

export default function HeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const images = [
    { src: pizza1Image, alt: "프리미엄 피자 메뉴" },
    { src: pizza2Image, alt: "시그니처 피자 메뉴" },
    { src: youtubeImage, alt: "노아이디어 피자 유튜브" },
    { src: logoImage, alt: "노아이디어 피자 브랜드 로고" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000); // 4초마다 슬라이드 변경

    return () => clearInterval(interval);
  }, [images.length]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-bg min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-[30px] mb-[30px] relative z-10">
        
        {/* Left Content */}
        <motion.div 
          className="text-center lg:text-left"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-noidea-dark mb-4">
            <span className="block">아무 생각 없을 때,</span>
            <span className="block text-noidea-blue">진짜가 보인다.</span>
          </h1>
          
          <p className="text-2xl md:text-3xl font-bebas text-noidea-gray mb-6">
            No Idea. Just real pizza.
          </p>
          
          <p className="text-lg text-noidea-light-gray mb-8 leading-relaxed">
            광고보다 맛을 연구한 피자 브랜드.<br />
            겉멋은 뺐고, 진심만 남겼습니다.
          </p>
        </motion.div>
        
        {/* Right Content - Image Slider */}
        <motion.div 
          className="flex justify-center lg:justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <div className="relative w-full">
            <AnimatePresence mode="wait">
              <motion.img 
                key={currentImageIndex}
                src={images[currentImageIndex].src}
                className="rounded-2xl shadow-2xl w-full h-96 object-contain bg-white"
                alt={images[currentImageIndex].alt}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              />
            </AnimatePresence>

            {/* 슬라이드 인디케이터 */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentImageIndex 
                      ? 'bg-noidea-yellow scale-125' 
                      : 'bg-white/50 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>

            {/* NEW 배지 - 첫 번째 이미지일 때만 표시 */}
            {currentImageIndex === 0 && (
              <motion.div 
                className="absolute -top-4 -right-4 bg-noidea-yellow text-noidea-dark px-4 py-2 rounded-full font-bold"
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                NEW!
              </motion.div>
            )}

            {/* 네비게이션 화살표 */}
            <button
              onClick={() => setCurrentImageIndex(
                currentImageIndex === 0 ? images.length - 1 : currentImageIndex - 1
              )}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
            >
              <span className="text-noidea-dark text-xl">‹</span>
            </button>
            
            <button
              onClick={() => setCurrentImageIndex(
                currentImageIndex === images.length - 1 ? 0 : currentImageIndex + 1
              )}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
            >
              <span className="text-noidea-dark text-xl">›</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
