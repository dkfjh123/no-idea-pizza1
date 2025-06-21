import { motion } from "framer-motion";
import polishDoughImage from "@assets/yunjihwan_94747_A_close-up_artistic_illustration_of_a_polishe_78bb2d71-7ee0-4478-a3f3-f17ea9b28794_0_1750482635557.png";

export default function PolishDoughSection() {
  return (
    <section id="polish-dough" className="py-20 bg-gradient-to-br from-noidea-blue/5 via-white to-noidea-yellow/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-noidea-dark mb-4">
            폴리쉬 도우 사용
          </h2>
          <p className="text-xl text-noidea-light-gray max-w-3xl mx-auto">
            전통적인 폴리쉬 방식으로 만든 도우를 사용해 쫄깃하고 바삭한 식감을 제공합니다
          </p>
          <div className="w-32 h-1 bg-noidea-yellow mx-auto rounded-full mt-6"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* 정보 */}
          <motion.div 
            className="order-1 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="glass-effect rounded-3xl p-8 shadow-xl">
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 bg-noidea-yellow/20 px-4 py-2 rounded-full mb-4">
                  <span className="text-2xl">💡</span>
                  <span className="font-bold text-noidea-dark">폴리쉬 도우란?</span>
                </div>
                <p className="text-noidea-light-gray leading-relaxed">
                  폴리쉬 도우(Polish Dough)는 사전 발효종(Pre-ferment)을 사용하는 빵 제조 방식의 한 종류로 
                  빵 반죽의 일부를 미리 발효시킨 후, 나중에 주 반죽과 혼합하는 간접 발효 방식을 사용합니다.
                </p>
              </div>

              <div className="space-y-4">
                <motion.div 
                  className="flex items-start gap-3 p-4 bg-white/50 rounded-xl border-l-4 border-noidea-blue"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  viewport={{ once: true }}
                >
                  <span className="text-noidea-blue text-xl font-bold">✓</span>
                  <div>
                    <h4 className="font-bold text-noidea-dark mb-1">독특한 식감</h4>
                    <p className="text-sm text-noidea-light-gray">겉은 바삭하고 속은 쫄깃한 차별화된 도우 식감을 제공합니다</p>
                  </div>
                </motion.div>

                <motion.div 
                  className="flex items-start gap-3 p-4 bg-white/50 rounded-xl border-l-4 border-noidea-yellow"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  viewport={{ once: true }}
                >
                  <span className="text-noidea-yellow text-xl font-bold">✓</span>
                  <div>
                    <h4 className="font-bold text-noidea-dark mb-1">깊은 맛</h4>
                    <p className="text-sm text-noidea-light-gray">장시간 발효를 통해 깊고 풍부한 맛을 구현합니다</p>
                  </div>
                </motion.div>

                <motion.div 
                  className="flex items-start gap-3 p-4 bg-white/50 rounded-xl border-l-4 border-green-500"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  viewport={{ once: true }}
                >
                  <span className="text-green-500 text-xl font-bold">✓</span>
                  <div>
                    <h4 className="font-bold text-noidea-dark mb-1">건강한 이미지</h4>
                    <p className="text-sm text-noidea-light-gray">전통적인 방식의 느린 발효는 더 건강한 제품이라는 인식을 줍니다</p>
                  </div>
                </motion.div>

                <motion.div 
                  className="flex items-start gap-3 p-4 bg-white/50 rounded-xl border-l-4 border-purple-500"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.9 }}
                  viewport={{ once: true }}
                >
                  <span className="text-purple-500 text-xl font-bold">✓</span>
                  <div>
                    <h4 className="font-bold text-noidea-dark mb-1">브랜드 차별화</h4>
                    <p className="text-sm text-noidea-light-gray">대부분의 프랜차이즈 피자가 사용하지 않는 방식으로 독자적인 포지셔닝을 구축했습니다</p>
                  </div>
                </motion.div>

                <motion.div 
                  className="flex items-start gap-3 p-4 bg-white/50 rounded-xl border-l-4 border-rose-500"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1.0 }}
                  viewport={{ once: true }}
                >
                  <span className="text-rose-500 text-xl font-bold">✓</span>
                  <div>
                    <h4 className="font-bold text-noidea-dark mb-1">프리미엄 이미지</h4>
                    <p className="text-sm text-noidea-light-gray">수제 제작 과정을 통해 프리미엄 이미지를 강화합니다</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* 이미지 */}
          <motion.div 
            className="order-2 lg:order-2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="glass-effect rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
              <img 
                src={polishDoughImage}
                alt="폴리쉬 도우 - 전통 발효 방식"
                className="w-full h-80 object-cover rounded-2xl shadow-lg"
              />
              <div className="mt-4 text-center">
                <span className="inline-block bg-gradient-to-r from-noidea-blue to-noidea-yellow text-white px-4 py-2 rounded-full text-sm font-bold">
                  Traditional Polish Dough
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 하단 강조 */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          viewport={{ once: true }}
        >
          <div className="glass-effect rounded-2xl p-8 max-w-4xl mx-auto shadow-lg">
            <h3 className="text-2xl font-bold text-noidea-dark mb-4">
              이것이 노아이디어 피자만의 차별점입니다
            </h3>
            <p className="text-noidea-light-gray text-lg leading-relaxed">
              일반 피자와는 다른 <span className="font-bold text-noidea-blue">폴리쉬 도우</span>의 깊은 풍미와 
              <span className="font-bold text-noidea-yellow"> 독특한 식감</span>을 경험해보세요. 
              시간과 정성을 들인 전통 발효 방식이 만들어내는 특별한 맛을 느끼실 수 있습니다.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}