import { motion } from "framer-motion";

export default function HeroSection() {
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
        
        {/* Right Content - YouTube Shorts */}
        <motion.div 
          className="flex justify-center lg:justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <div className="relative w-full max-w-md mx-auto">
            <div className="glass-effect rounded-2xl p-4 shadow-2xl">
              <iframe
                src="https://www.youtube.com/embed/R0sv5TMAwtA"
                title="노아이디어 피자 YouTube Shorts"
                className="w-full h-80 rounded-xl"
                allowFullScreen
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              />
              <div className="mt-4 text-center">
                <span className="inline-block bg-gradient-to-r from-noidea-blue to-noidea-yellow text-white px-4 py-2 rounded-full text-sm font-bold">
                  YouTube Shorts
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
