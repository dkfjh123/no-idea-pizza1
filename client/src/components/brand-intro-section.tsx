import { motion } from "framer-motion";
import logoImage from "@assets/전통적인 폴리쉬 방식으로 만든 도우를 사용해 쫄깃하고 바삭한 식감을 제공합니다._1750501810612.png";

export default function BrandIntroSection() {
  return (
    <section className="py-12 bg-gradient-to-br from-blue-900 via-blue-700 to-yellow-400 relative overflow-hidden">
      {/* 고급스러운 배경 오버레이 */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-800/40 via-indigo-600/30 to-yellow-500/40"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/20 to-yellow-600/20"></div>
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="flex justify-center mb-1"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img 
              src={logoImage} 
              alt="노아이디어 피자 로고"
              className="w-64 h-64 md:w-80 md:h-80 object-contain"
            />
          </motion.div>
          
          <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold text-white mb-4">
            <span className="block">아무 생각 없을 때,</span>
            <span className="block text-yellow-200">진짜가 보인다.</span>
          </h1>
          
          <motion.p 
            className="text-xl sm:text-3xl md:text-4xl font-bebas text-blue-100 mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
          >
            No Idea. Just real pizza.
          </motion.p>
          
          <motion.p 
            className="text-base sm:text-xl md:text-2xl text-blue-50 mb-8 leading-relaxed max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            viewport={{ once: true }}
          >
            광고보다 맛을 연구한 피자 브랜드.<br />
            겉멋은 뺐고, 진심만 남겼습니다.
          </motion.p>

          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9 }}
            viewport={{ once: true }}
          >
            <button 
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 px-8 sm:px-10 py-3 sm:py-4 rounded-full text-base sm:text-lg font-bold hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl hover:from-yellow-300 hover:to-yellow-400"
            >
              문의신청하기
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}