import { motion } from "framer-motion";
import mascotImage from "@assets/image 1_1750470796337.png";

export default function AboutSection() {
  const features = [
    "100% 천연 재료 사용",
    "매일 만드는 신선한 도우",
    "정직한 가격, 변하지 않는 맛"
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-noidea-dark mb-6 text-center">
              이 도우, 이 토핑, 이 감성.<br />내 동네에서 시작하세요.
            </h2>
            
            <div className="text-lg text-noidea-light-gray mb-8 leading-relaxed text-center space-y-4">
              <div className="flex items-start justify-center">
                <span className="text-noidea-blue mr-3">✔️</span>
                <div>
                  <span className="font-bold text-noidea-dark">도우는 다르게.</span><br />
                  과일에서 발효한 천연 폴리쉬 도우, 부드럽고 소화도 편합니다.
                </div>
              </div>
              
              <div className="flex items-start justify-center">
                <span className="text-noidea-blue mr-3">✔️</span>
                <div>
                  <span className="font-bold text-noidea-dark">토핑은 푸짐하게.</span><br />
                  한 조각이 묵직한 노아이디어의 시그니처. 아낌없이 올렸습니다.
                </div>
              </div>
              
              <div className="flex items-start justify-center">
                <span className="text-noidea-blue mr-3">✔️</span>
                <div>
                  <span className="font-bold text-noidea-dark">감성은 힙하게.</span><br />
                  단골이 찍어 올리는 그 매장, 그 비주얼, 그 브랜드.
                </div>
              </div>
            </div>
            
            <div className="space-y-4 flex flex-col items-center">
              {features.map((feature, index) => (
                <motion.div 
                  key={index}
                  className="flex items-center"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="w-3 h-3 bg-noidea-blue rounded-full mr-4"></div>
                  <span className="text-noidea-gray">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          {/* Right Content - Mascot */}
          <motion.div 
            className="flex justify-center"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <motion.img 
                src={mascotImage} 
                className="w-96 h-96 object-contain"
                alt="No Idea Pizza mascot character with pizza"
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-noidea-yellow px-6 py-2 rounded-full">
                <span className="font-bold text-noidea-dark">NO IDEA!</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
