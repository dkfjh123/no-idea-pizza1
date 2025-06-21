import { motion } from "framer-motion";
import orderHistoryImage from "@assets/image_1750472409345.png";
import pizzaShowcaseImage from "@assets/menu_1750482132001.png";
import appMockupImage from "@assets/mockup_nip_1750482132002.png";
import reviewImage1 from "@assets/다운로드 (1)_1750482260907.jpeg";
import reviewImage2 from "@assets/다운로드 (2)_1750482260906.jpeg";
import reviewImage3 from "@assets/다운로드 (3)_1750482260906.jpeg";

export default function ReviewSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-noidea-dark mb-6">
            "72번 시켜 먹은 피자, <br className="md:hidden" />말 다 했죠?"
          </h2>
          
          <div className="max-w-4xl mx-auto glass-effect rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 bg-[#5942ce]">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1 text-left">
                <div className="mb-4">
                  <span className="bg-noidea-yellow px-4 py-2 rounded-full text-sm font-medium text-noidea-dark">
                    고객 1UFLSL – 총 주문 횟수 72회
                  </span>
                </div>
                
                <div className="bg-white rounded-lg p-4 shadow-md border-l-4 border-noidea-blue">
                  <img 
                    src={orderHistoryImage}
                    alt="실제 고객 주문내역 - 1UFLSL 고객 72회 주문"
                    className="w-full max-w-sm mx-auto rounded-lg shadow-sm"
                  />
                </div>
                
                <div className="flex items-center mt-4">
                  <div className="flex text-noidea-yellow text-2xl">
                    ★★★★★
                  </div>
                  <span className="ml-3 text-noidea-light-gray">5.0/5.0</span>
                </div>
              </div>
              
              <div className="flex-shrink-0">
                <div className="glass-effect rounded-lg p-6 shadow-md text-center">
                  <div className="text-xs text-noidea-light-gray mb-2">배달앱 주문내역</div>
                  <div className="text-5xl font-bold text-noidea-blue mb-2">72</div>
                  <div className="text-lg font-semibold text-noidea-dark mb-1">회 주문</div>
                  <div className="text-xs text-noidea-light-gray">2023.03 ~ 현재</div>
                  <div className="mt-3 px-3 py-1 bg-noidea-yellow rounded-full text-xs font-medium text-noidea-dark">
                    진짜 고객
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 추가 증거 이미지들 */}
        <motion.div 
          className="mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-noidea-dark text-center mb-8">
            실제 모습이 더 궁금하다면?
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* 피자 쇼케이스 */}
            <motion.div 
              className="glass-effect rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="mb-4">
                <h4 className="text-lg font-bold text-noidea-dark mb-2">진짜 이만큼 만들어요</h4>
                <p className="text-noidea-light-gray text-sm">매일 새벽부터 준비하는 노아이디어 피자의 실제 모습</p>
              </div>
              <img 
                src={pizzaShowcaseImage}
                alt="노아이디어 피자 실제 제조 현장"
                className="w-full h-64 object-cover rounded-xl shadow-md"
              />
              <div className="mt-3 text-center">
                <span className="inline-block bg-noidea-yellow px-3 py-1 rounded-full text-xs font-medium text-noidea-dark">
                  📺 실제 제작 영상
                </span>
              </div>
            </motion.div>

            {/* 앱 화면 */}
            <motion.div 
              className="glass-effect rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="mb-4">
                <h4 className="text-lg font-bold text-noidea-dark mb-2">이미 SNS에서 화제</h4>
                <p className="text-noidea-light-gray text-sm">인스타그램, 네이버 지도에서 확인하는 실제 후기들</p>
              </div>
              <img 
                src={appMockupImage}
                alt="노아이디어 피자 SNS 및 앱 화면"
                className="w-full h-64 object-contain rounded-xl"
              />
              <div className="mt-3 text-center">
                <span className="inline-block bg-noidea-blue text-white px-3 py-1 rounded-full text-xs font-medium">
                  📱 실제 고객 후기
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* 후기가 넘쳐나는 브랜드 */}
        <motion.div 
          className="mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-noidea-dark text-center mb-4">
            후기가 넘쳐나는 그 브랜드
          </h3>
          <p className="text-xl text-noidea-light-gray text-center mb-10">
            진짜 맛있다는 증거는 계속해서 쌓여갑니다
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <motion.div 
              className="glass-effect rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
            >
              <img 
                src={reviewImage1}
                alt="노아이디어 피자 고객 후기 1"
                className="w-full h-48 object-cover rounded-xl shadow-md mb-3"
              />
              <div className="text-center">
                <span className="inline-block bg-noidea-yellow px-3 py-1 rounded-full text-xs font-medium text-noidea-dark">
                  💬 실제 후기
                </span>
              </div>
            </motion.div>

            <motion.div 
              className="glass-effect rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              viewport={{ once: true }}
            >
              <img 
                src={reviewImage2}
                alt="노아이디어 피자 고객 후기 2"
                className="w-full h-48 object-cover rounded-xl shadow-md mb-3"
              />
              <div className="text-center">
                <span className="inline-block bg-noidea-blue text-white px-3 py-1 rounded-full text-xs font-medium">
                  📸 고객 인증
                </span>
              </div>
            </motion.div>

            <motion.div 
              className="glass-effect rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              viewport={{ once: true }}
            >
              <img 
                src={reviewImage3}
                alt="노아이디어 피자 고객 후기 3"
                className="w-full h-48 object-cover rounded-xl shadow-md mb-3"
              />
              <div className="text-center">
                <span className="inline-block bg-gradient-to-r from-noidea-blue to-noidea-yellow bg-clip-text text-transparent px-3 py-1 rounded-full text-xs font-bold">
                  ⭐ 만족도 100%
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* 신뢰성 강조 */}
        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-4 bg-gradient-to-r from-noidea-blue/10 to-noidea-yellow/10 px-8 py-4 rounded-2xl border border-noidea-blue/20">
            <div className="text-2xl">✓</div>
            <div className="text-left">
              <div className="font-bold text-noidea-dark">모든 증거는 실제입니다</div>
              <div className="text-sm text-noidea-light-gray">가짜 리뷰, 조작된 사진은 없습니다</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
