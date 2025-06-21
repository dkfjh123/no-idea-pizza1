import { motion } from "framer-motion";

export default function MenuSection() {
  return (
    <section id="menu" className="brand-story-bg py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-5xl md:text-7xl font-bold text-noidea-blue mb-8 font-bebas"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            I want Simple Life !
          </motion.h2>
          
          <motion.div 
            className="glass-effect rounded-3xl p-12 max-w-5xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <blockquote className="text-2xl md:text-3xl text-noidea-dark font-medium leading-relaxed mb-8">
              "바쁜 현대사회에서 맛있는 피자로 식사 한끼 정도는 <br className="hidden md:block" />
              소중한 사람들과 아무 생각없이 즐기자. <br className="hidden md:block" />
              심플하게 생각하면서 인생을 즐기자"
            </blockquote>
            
            <div className="w-24 h-1 bg-noidea-yellow mx-auto mb-8"></div>
            
            <p className="text-lg md:text-xl text-noidea-light-gray leading-relaxed">
              라는 브랜드 슬로건으로 시작되어, 독특한 브랜드 컨셉과 높은 품질의 피자로 
              짧은 시간 내에 <span className="font-bold text-noidea-blue">MZ세대를 중심으로 인기</span>를 얻어 
              빠르게 성장하고 있는 브랜드입니다.
            </p>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <motion.div 
              className="glass-effect rounded-2xl p-8 text-center"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 bg-noidea-blue rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🍕</span>
              </div>
              <h3 className="text-xl font-bold text-noidea-dark mb-3">진짜 맛</h3>
              <p className="text-noidea-light-gray">광고보다 맛을 연구한 진정성</p>
            </motion.div>
            
            <motion.div 
              className="glass-effect rounded-2xl p-8 text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 bg-noidea-yellow rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-noidea-dark text-2xl">❤️</span>
              </div>
              <h3 className="text-xl font-bold text-noidea-dark mb-3">심플 라이프</h3>
              <p className="text-noidea-light-gray">복잡함을 버리고 소중한 순간에 집중</p>
            </motion.div>
            
            <motion.div 
              className="glass-effect rounded-2xl p-8 text-center"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 bg-noidea-blue rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🚀</span>
              </div>
              <h3 className="text-xl font-bold text-noidea-dark mb-3">MZ 트렌드</h3>
              <p className="text-noidea-light-gray">젊은 세대가 선택한 새로운 피자 문화</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
