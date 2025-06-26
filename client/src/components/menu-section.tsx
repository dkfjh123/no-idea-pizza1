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
              <br className="hidden md:block" />
              그때 떠오르는 피자 브랜드. 노아이디어피자."
            </blockquote>
            
            <div className="w-24 h-1 bg-noidea-yellow mx-auto mb-8"></div>
            
            <p className="text-lg md:text-xl text-noidea-light-gray leading-relaxed">
              라는 브랜드 슬로건으로 시작되어, 독특한 브랜드 컨셉과 높은 품질의 피자로 
              짧은 시간 내에 <span className="font-bold text-noidea-blue">MZ세대를 중심으로 인기</span>를 얻어 
              빠르게 성장하고 있는 브랜드입니다.
            </p>
          </motion.div>
        </motion.div>
        
        {/* 임팩트 메시지 */}
        <motion.div 
          className="mt-20 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="glass-effect rounded-3xl p-12 max-w-6xl mx-auto shadow-2xl">
            <motion.h3 
              className="text-3xl md:text-5xl lg:text-6xl font-black bg-clip-text bg-gradient-to-r from-noidea-blue via-noidea-yellow to-noidea-blue leading-tight text-[#383b42]"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
            >
              도우는 다르니까,<br />
              토핑은 더 특별하고,<br />
              가게는 더 힙해진다.
            </motion.h3>
            
            {/* 강조 효과 */}
            <motion.div 
              className="mt-8 flex justify-center space-x-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="w-8 h-2 bg-noidea-blue rounded-full animate-pulse"></div>
              <div className="w-8 h-2 bg-noidea-yellow rounded-full animate-pulse delay-75"></div>
              <div className="w-8 h-2 bg-noidea-blue rounded-full animate-pulse delay-150"></div>
            </motion.div>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}
