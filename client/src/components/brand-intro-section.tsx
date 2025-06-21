import { motion } from "framer-motion";
import logoImage from "@assets/전통적인 폴리쉬 방식으로 만든 도우를 사용해 쫄깃하고 바삭한 식감을 제공합니다._1750501810612.png";

export default function BrandIntroSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-gray-100 to-blue-50 relative overflow-hidden">
      {/* 고급스러운 배경 오버레이 */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-50/30 via-white/60 to-amber-50/30"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-gray-50/50"></div>
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="flex justify-center mb-8"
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
          
          <h1 className="text-5xl md:text-7xl font-bold text-noidea-dark mb-6">
            <span className="block">아무 생각 없을 때,</span>
            <span className="block text-noidea-blue">진짜가 보인다.</span>
          </h1>
          
          <motion.p 
            className="text-3xl md:text-4xl font-bebas text-noidea-gray mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
          >
            No Idea. Just real pizza.
          </motion.p>
          
          <motion.p 
            className="text-xl md:text-2xl text-noidea-light-gray mb-12 leading-relaxed max-w-3xl mx-auto"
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
                const element = document.getElementById('reviews');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="bg-gradient-to-r from-noidea-blue to-noidea-yellow text-white px-10 py-4 rounded-full text-lg font-bold hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl"
            >
              진짜 후기 확인하기
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}