import { motion } from "framer-motion";
import logoPath from "@assets/Logo_noidea_1750470298243.png";
import pizzaImage from "@assets/menu_noidea_1750470796335.png";
import drinkImage from "@assets/ex_1750426908584.jpg";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-bg min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <motion.div 
          className="text-center lg:text-left"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-6">
            <motion.img 
              src={logoPath} 
              className="h-32 w-32 mx-auto lg:mx-0"
              alt="No Idea Pizza Character"
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
          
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
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button 
              onClick={() => scrollToSection('franchise')}
              className="bg-noidea-blue text-white px-8 py-4 rounded-lg font-medium text-lg hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              가맹안내서 다운로드
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="border-2 border-noidea-blue text-noidea-blue px-8 py-4 rounded-lg font-medium text-lg hover:bg-noidea-blue hover:text-white transition-all duration-300"
            >
              상담 신청하기
            </button>
          </div>
        </motion.div>
        
        {/* Right Content - Pizza Display */}
        <motion.div 
          className="flex justify-center lg:justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <div className="relative">
            <img 
              src={pizzaImage} 
              className="rounded-2xl shadow-2xl w-full max-w-lg h-80 object-cover" 
              alt="Signature No Idea Pizza with natural lighting" 
            />
            <div className="absolute -bottom-8 -left-8">
              <img 
                src={drinkImage} 
                className="rounded-xl shadow-lg w-24 h-32 object-cover" 
                alt="Iced green tea drink with natural lighting" 
              />
            </div>
            <motion.div 
              className="absolute -top-4 -right-4 bg-noidea-yellow text-noidea-dark px-4 py-2 rounded-full font-bold"
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              NEW!
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
