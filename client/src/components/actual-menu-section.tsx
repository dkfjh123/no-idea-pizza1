import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X } from "lucide-react";
import headerMenuImage from "@assets/상단_1750481246584.png";
import mainMenuImage from "@assets/화면 캡처 2025-06-21 133853_1750481246584.png";
import signatureMenuImage from "@assets/스크린샷 2025-06-21 133822_1750481246585.png";
import fullMenuImage from "@assets/whole_1750499720866.png";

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
        
        {/* 섹션 타이틀 */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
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
          <div className="glass-effect rounded-3xl p-12 max-w-4xl mx-auto bg-gradient-to-r from-noidea-blue/10 to-noidea-yellow/10 border border-noidea-blue/20">
            <h3 className="text-3xl md:text-4xl font-bold text-noidea-dark mb-6 font-bebas">
              Let's eat pizzzzza! 🍕
            </h3>
            <p className="text-xl text-noidea-light-gray mb-8 leading-relaxed">
              Hey guys! 진짜 맛있는 피자가 기다리고 있어요.<br />
              배달, 포장, 매장에서 모두 주문 가능합니다.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-4 rounded-2xl bg-white/50">
                <div className="text-3xl mb-2">📞</div>
                <h4 className="font-bold text-noidea-dark mb-1">전화 주문</h4>
                <p className="text-sm text-noidea-light-gray">빠르고 간편하게</p>
              </div>
              <div className="text-center p-4 rounded-2xl bg-white/50">
                <div className="text-3xl mb-2">🏪</div>
                <h4 className="font-bold text-noidea-dark mb-1">매장 방문</h4>
                <p className="text-sm text-noidea-light-gray">갓 구운 피자를</p>
              </div>
              <div className="text-center p-4 rounded-2xl bg-white/50">
                <div className="text-3xl mb-2">🚚</div>
                <h4 className="font-bold text-noidea-dark mb-1">배달 주문</h4>
                <p className="text-sm text-noidea-light-gray">최소 15,000원</p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-noidea-blue text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all duration-300 hover:scale-105 shadow-lg">
                지금 주문하기
              </button>
              <button className="border-3 border-noidea-yellow bg-noidea-yellow/20 text-noidea-dark px-10 py-4 rounded-2xl font-bold text-lg hover:bg-noidea-yellow transition-all duration-300 hover:scale-105 shadow-lg">
                매장 찾기
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
    </>
  );
}