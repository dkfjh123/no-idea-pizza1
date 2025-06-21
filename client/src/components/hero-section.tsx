import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 전체 화면 영상 배경 */}
      <div className="absolute inset-0 z-0">
        <iframe
          src="https://www.youtube.com/embed/R0sv5TMAwtA?autoplay=1&mute=1&loop=1&playlist=R0sv5TMAwtA&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1"
          title="노아이디어 피자 배경 영상"
          className="w-full h-full object-cover"
          style={{ 
            width: '100vw', 
            height: '100vh',
            transform: 'scale(1.1)', // 영상 테두리 제거를 위한 약간의 확대
          }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        />
        {/* 어두운 오버레이로 텍스트 가독성 향상 */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* 텍스트 콘텐츠 */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-2xl">
            <span className="block">아무 생각 없을 때,</span>
            <span className="block text-noidea-yellow">진짜가 보인다.</span>
          </h1>
          
          <motion.p 
            className="text-3xl md:text-4xl font-bebas text-white/90 mb-8 drop-shadow-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            No Idea. Just real pizza.
          </motion.p>
          
          <motion.p 
            className="text-xl md:text-2xl text-white/80 mb-12 leading-relaxed drop-shadow-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.1 }}
          >
            광고보다 맛을 연구한 피자 브랜드.<br />
            겉멋은 뺐고, 진심만 남겼습니다.
          </motion.p>

          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.4 }}
          >
            <button 
              onClick={() => {
                const element = document.getElementById('reviews');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="bg-gradient-to-r from-noidea-blue to-noidea-yellow text-white px-8 py-4 rounded-full text-lg font-bold hover:scale-105 transition-all duration-300 shadow-2xl"
            >
              진짜 후기 확인하기
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* 스크롤 다운 인디케이터 */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-6 h-10 border-2 border-white/60 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2"></div>
        </div>
      </motion.div>
    </section>
  );
}
