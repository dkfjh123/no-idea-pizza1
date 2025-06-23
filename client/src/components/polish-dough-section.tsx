import { motion } from "framer-motion";
import polishDoughImage from "@assets/yunjihwan_94747_A_close-up_artistic_illustration_of_a_polishe_78bb2d71-7ee0-4478-a3f3-f17ea9b28794_0_1750482635557.png";
import logoImage from "@assets/전통적인 폴리쉬 방식으로 만든 도우를 사용해 쫄깃하고 바삭한 식감을 제공합니다._1750501810612.png";
import backgroundDoughImage from "@assets/image_1750648498751.png";
import fruitDoughImage from "@assets/image_1750648765845.png";

export default function PolishDoughSection() {
  return (
    <section id="polish-dough" className="py-20 bg-gradient-to-br from-noidea-blue/5 via-white to-noidea-yellow/5 relative overflow-hidden">
      {/* 배경 이미지 - 은은하게 */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5"
        style={{ backgroundImage: `url(${backgroundDoughImage})` }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-br from-white/90 via-white/80 to-white/90"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-noidea-dark mb-4">
            <span className="text-noidea-blue">초격차</span> 폴리쉬 도우 기술
          </h2>
          <p className="text-xl text-noidea-light-gray max-w-3xl mx-auto">
            단순한 이스트로 만든 폴리쉬가 아닌 <span className="font-bold text-noidea-blue">과일액종으로 만든 폴리쉬 방식</span>으로 
            도우 자체에서 압도적인 차이를 만들어냅니다. <span className="font-bold text-[#1c1c10] bg-[#ffe564]">그 차이가 곧 경쟁력</span>입니다.
          </p>
          <div className="w-32 h-1 bg-noidea-yellow mx-auto rounded-full mt-6"></div>
        </motion.div>

        {/* 과일 도우 이미지 - 중앙 배치 */}
        <motion.div 
          className="flex justify-center mb-16"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="glass-effect rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 max-w-md">
            <img 
              src={fruitDoughImage}
              alt="과일액종 폴리쉬 도우 - 천연 발효 과정"
              className="w-full h-64 object-cover rounded-2xl shadow-lg"
            />
            <div className="mt-4 text-center">
              <span className="inline-block bg-gradient-to-r from-noidea-blue to-noidea-yellow text-white px-4 py-2 rounded-full text-sm font-bold">
                과일에서 도우까지 - 72시간 발효
              </span>
            </div>
          </div>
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
                <div className="inline-flex items-center gap-3 bg-gradient-to-r from-noidea-blue/20 to-noidea-yellow/20 px-4 py-2 rounded-full mb-4">
                  <span className="text-2xl">👑</span>
                  <span className="font-bold text-noidea-dark">노아이디어만의 도우</span>
                </div>
                <p className="text-noidea-light-gray leading-relaxed">
                  <span className="font-bold text-noidea-blue">과일액종 폴리쉬 도우</span>는 일반적인 이스트 발효와는 완전히 다른 차원의 기술입니다. 
                  과일에서 추출한 천연 발효균을 활용해 72시간 이상 숙성시킨 도우는 
                  <span className="font-bold text-noidea-yellow">타 브랜드가  모방할 수 없는 독창적 제조법</span>으로 만들어집니다.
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
                    <h4 className="font-bold text-noidea-dark mb-1">따라할 수 없는 식감</h4>
                    <p className="text-sm text-noidea-light-gray">과일액종만이 만들어내는 독특한 탄성과 바삭함의 조화</p>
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
                    <h4 className="font-bold text-noidea-dark mb-1">초격차 풍미</h4>
                    <p className="text-sm text-noidea-light-gray">과일액종 72시간 발효가 만드는 절대 모방 불가능한 깊은 맛</p>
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
                    <h4 className="font-bold text-noidea-dark mb-1">천연 발효</h4>
                    <p className="text-sm text-noidea-light-gray">천연 과일액종 발효 시스템</p>
                  </div>
                </motion.div>

                {/* 노아이디어만의 도우 이미지 - 중간 배치 */}
                <motion.div 
                  className="my-6"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.9 }}
                  viewport={{ once: true }}
                >
                  <div className="glass-effect rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300">
                    <img 
                      src={fruitDoughImage}
                      alt="노아이디어만의 도우 - 과일액종 발효"
                      className="w-full h-48 object-cover rounded-xl shadow-md"
                    />
                    <div className="mt-3 text-center">
                      <span className="inline-block bg-gradient-to-r from-noidea-blue to-noidea-yellow text-white px-3 py-1 rounded-full text-xs font-bold">
                        노아이디어만의 도우
                      </span>
                    </div>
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
                    <h4 className="font-bold text-noidea-dark mb-1">압도적 품질</h4>
                    <p className="text-sm text-noidea-light-gray">타 브랜드가 절대 따라올 수 없는 프리미엄 도우 품질</p>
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
                  과일액종 폴리쉬 도우 - 독점기술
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
            <h3 className="text-2xl md:text-3xl font-bold text-noidea-dark mb-4">
              <span className="text-noidea-blue">절대 따라할 수 없는</span> 노아이디어만의 독점 기술
            </h3>
            <p className="text-noidea-light-gray text-lg leading-relaxed">
              단순한 이스트가 아닌 <span className="font-bold text-noidea-blue">과일액종으로 만든 폴리쉬 도우</span>는 
              72시간 이상의 천연 발효를 통해 <span className="font-bold text-noidea-yellow">타 브랜드가 절대 모방할 수 없는 
              초격차 맛과 식감</span>을 구현합니다. 이것이 바로 노아이디어 피자가 웨이팅 맛집이 된 핵심 비밀입니다.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}