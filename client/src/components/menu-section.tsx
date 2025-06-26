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
            <blockquote className="md:text-3xl text-noidea-dark font-medium mb-8 text-[18px]">
              "바쁜 현대사회에서 맛있는 피자로 식사 한끼 정도는 <br className="hidden md:block" />
              소중한 사람들과 아무 생각없이 즐기자."
            </blockquote>
            
            {/* 임팩트 브랜드 메시지 */}
            <motion.div 
              className="mt-12 mb-12"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="relative">
                {/* 배경 글로우 효과 */}
                <div className="absolute inset-0 bg-gradient-to-r from-noidea-blue/20 to-noidea-yellow/20 rounded-2xl blur-lg"></div>
                
                <div className="relative bg-gradient-to-r from-noidea-blue/10 to-noidea-yellow/10 rounded-2xl p-8 border-2 border-noidea-yellow/30 shadow-xl pt-[1px] pb-[1px] pl-[20px] pr-[20px]">
                  <p className="text-2xl md:text-4xl font-bold text-center leading-relaxed">
                    <span className="text-noidea-dark text-[18px]">그때 떠오르는 피자.</span>
                    <br className="md:hidden" />
                    <span className="text-3xl md:text-5xl font-black bg-gradient-to-r from-noidea-blue to-noidea-yellow text-transparent bg-clip-text ml-2 drop-shadow-lg">
                      노아이디어피자
                    </span>
                  </p>
                </div>
              </div>
            </motion.div>
            
            <div className="w-24 h-1 bg-noidea-yellow mx-auto mb-8"></div>
            
            <p className="md:text-xl text-noidea-light-gray text-[14px]">
              라는 브랜드 슬로건으로 시작되어, 독특한 브랜드 컨셉과 높은 품질의 피자로 
              짧은 시간 내에 <span className="font-bold text-noidea-blue">MZ세대를 중심으로 인기</span>를 얻어 
              빠르게 성장하고 있는 브랜드입니다.
            </p>
          </motion.div>
        </motion.div>
        
        {/* 임팩트 메시지 - 강화된 강조 */}
        <motion.div 
          className="mt-24 text-center relative"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, delay: 0.4 }}
          viewport={{ once: true }}
        >
          {/* 배경 그라디언트 효과 */}
          <div className="absolute inset-0 bg-gradient-to-r from-noidea-blue/10 via-noidea-yellow/10 to-noidea-blue/10 rounded-3xl blur-xl"></div>
          
          <div className="relative glass-effect rounded-3xl p-16 max-w-7xl mx-auto shadow-2xl border border-noidea-yellow/20">
            {/* 메인 텍스트 */}
            <motion.h3 
              className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight mb-8"
              style={{
                background: 'linear-gradient(135deg, #1446A0 0%, #FFE867 50%, #1446A0 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundSize: '200% 200%',
                animation: 'gradientShift 3s ease-in-out infinite'
              }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.6 }}
              viewport={{ once: true }}
            >
              도우는 다르니까,<br />
              토핑은 더 특별하고,<br />
              가게는 더 힙해진다.
            </motion.h3>
            
            {/* 브랜드명 강조 */}
            <motion.div 
              className="mt-12 mb-8"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              viewport={{ once: true }}
            >
              <span className="inline-block text-2xl md:text-4xl font-bold bg-gradient-to-r from-noidea-blue to-noidea-yellow text-transparent bg-clip-text px-8 py-4 border-2 border-noidea-yellow/30 rounded-full shadow-lg">
                노아이디어피자
              </span>
            </motion.div>
            
            {/* 강조 효과 */}
            <motion.div 
              className="mt-10 flex justify-center space-x-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              viewport={{ once: true }}
            >
              <div className="w-12 h-3 bg-noidea-blue rounded-full animate-pulse shadow-lg"></div>
              <div className="w-12 h-3 bg-noidea-yellow rounded-full animate-pulse delay-75 shadow-lg"></div>
              <div className="w-12 h-3 bg-noidea-blue rounded-full animate-pulse delay-150 shadow-lg"></div>
            </motion.div>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}
