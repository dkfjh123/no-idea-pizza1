import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X } from "lucide-react";
import headerMenuImage from "@assets/상단_1750481246584.png";
import mainMenuImage from "@assets/화면 캡처 2025-06-21 133853_1750481246584.png";
import signatureMenuImage from "@assets/스크린샷 2025-06-21 133822_1750481246585.png";
import fullMenuImage from "@assets/whole_1750499720866.png";
import store111Image from "@assets/111_1750501410312.jpeg";
import store222Image from "@assets/222_1750501410311.png";
import store333Image from "@assets/333_1750501410311.jpeg";
import store444Image from "@assets/444_1750501410310.png";

export default function ActualMenuSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      {/* 모달 */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div
              className="relative max-w-4xl max-h-[90vh] overflow-auto bg-white rounded-2xl p-4"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-white text-gray-800 rounded-full p-2 transition-colors duration-200"
              >
                <X size={24} />
              </button>
              <img 
                src={fullMenuImage}
                alt="노아이디어 피자 전체 메뉴"
                className="w-full h-auto rounded-xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <section id="actual-menu" className="py-20 bg-gradient-to-br from-blue-50 via-white to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* 캐치테이블 링크 */}
          <motion.div 
            className="text-center mb-8"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <a 
              href="https://app.catchtable.co.kr/ct/shop/noideapizza?from=share&type=WAITING"
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 from-noidea-blue to-noidea-yellow px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl bg-[#26348b] text-[#ebebd5]"
            >
              <span className="text-2xl">📱</span>
              캐치테이블 메뉴보러가기
              <span className="text-sm opacity-80">(실시간 예약)</span>
            </a>
          </motion.div>

          {/* 섹션 타이틀 */}
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-noidea-dark mb-4">
              노아이디어피자 메뉴
            </h2>
            <div className="w-32 h-1 bg-noidea-yellow mx-auto rounded-full"></div>
          </motion.div>
          
          {/* 상단 헤더 이미지 */}
          <motion.div 
            className="mb-16"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img 
              src={headerMenuImage} 
              className="w-full h-auto rounded-3xl shadow-2xl" 
              alt="노아이디어 피자 메뉴 헤더"
            />
          </motion.div>

          {/* 메인 피자 메뉴 */}
          <motion.div 
            className="mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div 
              className="glass-effect rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105 cursor-pointer"
              onClick={openModal}
            >
              <img 
                src={mainMenuImage} 
                className="w-full h-auto rounded-2xl" 
                alt="노아이디어 피자 메인 메뉴"
              />
              <div className="text-center mt-4">
                <span className="inline-block bg-noidea-blue text-white px-4 py-2 rounded-full text-sm font-medium">
                  📋 전체 메뉴 보기
                </span>
              </div>
            </div>
          </motion.div>

          {/* 시그니처 피자 메뉴 */}
          <motion.div 
            className="mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div 
              className="glass-effect rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105 cursor-pointer"
              onClick={openModal}
            >
              <img 
                src={signatureMenuImage} 
                className="w-full h-auto rounded-2xl" 
                alt="노아이디어 피자 시그니처 메뉴"
              />
              <div className="text-center mt-4">
                <span className="inline-block bg-noidea-yellow text-noidea-dark px-4 py-2 rounded-full text-sm font-medium">
                  📋 전체 메뉴 보기
                </span>
              </div>
            </div>
          </motion.div>

          {/* 히피한 주문 안내 */}
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="glass-effect rounded-3xl p-12 max-w-6xl mx-auto bg-gradient-to-r from-noidea-blue/10 to-noidea-yellow/10 border border-noidea-blue/20">
              <h3 className="text-3xl md:text-4xl font-bold text-noidea-dark mb-6 font-bebas text-center">
                매장 안내 🏪
              </h3>
              <p className="text-xl text-noidea-light-gray mb-8 leading-relaxed text-center">
                노아이디어 피자 매장에서 갓 구운 피자를 만나보세요!<br />
                가장 가까운 매장을 찾아 방문해주세요.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="glass-effect rounded-2xl overflow-hidden bg-white/50 hover:bg-white/70 transition-all duration-300 hover:scale-105 border-3 border-blue-500 hover:border-blue-600 shadow-lg shadow-blue-200">
                  <img 
                    src={store111Image} 
                    alt="이수본점 매장 사진"
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h4 className="text-2xl font-bold text-noidea-dark mb-2">이수본점</h4>
                    <p className="text-noidea-light-gray mb-4">메인 본점으로 모든 메뉴 이용 가능</p>
                    <a 
                      href="https://naver.me/5D8t7hEG" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-block bg-green-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-600 transition-all duration-300 hover:scale-105"
                    >
                      📍 네이버 지도로 보기
                    </a>
                  </div>
                </div>
                
                <div className="glass-effect rounded-2xl overflow-hidden bg-white/50 hover:bg-white/70 transition-all duration-300 hover:scale-105 border-3 border-orange-500 hover:border-orange-600 shadow-lg shadow-orange-200">
                  <img 
                    src={store222Image} 
                    alt="안녕인사동점 매장 사진"
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h4 className="text-2xl font-bold text-noidea-dark mb-2">안녕인사동점</h4>
                    <p className="text-noidea-light-gray mb-4">인사동 핫플레이스의 노아이디어</p>
                    <a 
                      href="https://naver.me/xX75Ih73" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-block bg-green-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-600 transition-all duration-300 hover:scale-105"
                    >
                      📍 네이버 지도로 보기
                    </a>
                  </div>
                </div>
                
                <div className="glass-effect rounded-2xl overflow-hidden bg-white/50 hover:bg-white/70 transition-all duration-300 hover:scale-105 border-3 border-purple-500 hover:border-purple-600 shadow-lg shadow-purple-200">
                  <img 
                    src={store333Image} 
                    alt="목동직영점 매장 사진"
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h4 className="text-2xl font-bold text-noidea-dark mb-2">목동직영점</h4>
                    <p className="text-noidea-light-gray mb-4">목동 지역 최고의 피자 맛집</p>
                    <a 
                      href="https://naver.me/GV2tGHiB" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-block bg-green-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-600 transition-all duration-300 hover:scale-105"
                    >
                      📍 네이버 지도로 보기
                    </a>
                  </div>
                </div>
                
                <div className="glass-effect rounded-2xl overflow-hidden bg-white/50 hover:bg-white/70 transition-all duration-300 hover:scale-105 border-3 border-red-500 hover:border-red-600 shadow-lg shadow-red-200">
                  <img 
                    src={store444Image} 
                    alt="노원점 매장 사진"
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h4 className="text-2xl font-bold text-noidea-dark mb-2">노원점</h4>
                    <p className="text-noidea-light-gray mb-4">노원구 대표 피자 브랜드</p>
                    <a 
                      href="https://naver.me/FTXemVPN" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-block bg-green-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-600 transition-all duration-300 hover:scale-105"
                    >
                      📍 네이버 지도로 보기
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="text-center">
                <p className="text-lg text-noidea-light-gray mb-4">
                  매장별 운영시간 및 연락처는 네이버 지도에서 확인하세요
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="bg-noidea-yellow text-noidea-dark px-10 py-4 rounded-2xl font-bold text-lg hover:bg-yellow-400 transition-all duration-300 hover:scale-105 shadow-lg">
                    전화 주문하기
                  </button>
                  <button className="border-3 border-noidea-blue bg-noidea-blue/20 text-noidea-dark px-10 py-4 rounded-2xl font-bold text-lg hover:bg-noidea-blue/30 transition-all duration-300 hover:scale-105 shadow-lg">
                    배달 주문하기
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}