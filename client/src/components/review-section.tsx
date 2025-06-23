import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import orderHistoryImage from "@assets/image_1750472409345.png";
import pizzaShowcaseImage from "@assets/menu_1750482132001.png";
import appMockupImage from "@assets/mockup_nip_1750482132002.png";
import reviewImage1 from "@assets/다운로드 (1)_1750482260907.jpeg";
import reviewImage2 from "@assets/다운로드 (2)_1750482260906.jpeg";
import reviewImage3 from "@assets/다운로드 (3)_1750482260906.jpeg";

// 11개 리뷰 슬라이더 이미지들
import reviewSlide1 from "@assets/스크린샷 2025-06-21 201351_1750505470944.png";
import reviewSlide2 from "@assets/스크린샷 2025-06-21 201415_1750505470944.png";
import reviewSlide3 from "@assets/스크린샷 2025-06-21 201433_1750505470944.png";
import reviewSlide4 from "@assets/스크린샷 2025-06-21 201448_1750505470943.png";
import reviewSlide5 from "@assets/스크린샷 2025-06-21 201501_1750505470943.png";
import reviewSlide6 from "@assets/스크린샷 2025-06-21 201532_1750505470943.png";
import reviewSlide7 from "@assets/스크린샷 2025-06-21 201549_1750505470943.png";
import reviewSlide8 from "@assets/스크린샷 2025-06-21 201618_1750505470942.png";
import reviewSlide9 from "@assets/스크린샷 2025-06-21 201701_1750505470942.png";
import reviewSlide10 from "@assets/스크린샷 2025-06-21 202758_1750505470942.png";
import reviewSlide11 from "@assets/스크린샷 2025-06-21 202956_1750505470941.png";

// 리뷰 슬라이더 데이터
const reviewSlides = [
  {
    image: reviewSlide1,
    alt: "노아이디어 피자 고객 후기 - 할라피노 마요 주문",
    title: "할라피노 마요 왕 주문했어요!"
  },
  {
    image: reviewSlide2,
    alt: "노아이디어 피자 고객 후기 - 파리불고기 노아이디어 컴비네이션",
    title: "R 사이즈 반반 (파리불고기, 노아이디어컴비네이션)"
  },
  {
    image: reviewSlide3,
    alt: "노아이디어 피자 고객 후기 - 아이랑 저희 가족이 제일 좋아하는 피자",
    title: "아이랑 저희 가족이 제일 좋아하는 피자에요"
  },
  {
    image: reviewSlide4,
    alt: "노아이디어 피자 고객 후기 - 명변팬인지 몰라요",
    title: "명변팬인지 몰라요 진짜맛있어요"
  },
  {
    image: reviewSlide5,
    alt: "노아이디어 피자 고객 후기 - 핑크색 피자가 있다",
    title: "핑크색 피자가 있다?!? 한강에 들고가면 주목 받는 피자"
  },
  {
    image: reviewSlide6,
    alt: "노아이디어 피자 고객 후기 - 인사동 구경하다가 들렸는데",
    title: "인사동 구경하다가 들렸는데 진짜 세상 이게 무슨일이야!!!!"
  },
  {
    image: reviewSlide7,
    alt: "노아이디어 피자 고객 후기 - 평범한 피자만 기대하고 갔는데",
    title: "평범한 피자만 기대하고 갔는데 기대 이상으로 너무너무 맛있었어요"
  },
  {
    image: reviewSlide8,
    alt: "노아이디어 피자 고객 후기 - 솔직히 2시간 웨이팅해서 기다린 이*모피자보다",
    title: "솔직히 2시간 웨이팅해서 기다린 이*모피자보다 훨씬 맛있어요"
  },
  {
    image: reviewSlide9,
    alt: "노아이디어 피자 고객 후기 - 달로만 들던 노아이디어 피자를 드디어 먹어보네요",
    title: "달로만 들던 노아이디어 피자를 드디어 먹어보네요"
  },
  {
    image: reviewSlide10,
    alt: "노아이디어 피자 고객 후기 - 오목교 근처에 이렇게 힙한 피자집 매우 반갑네요",
    title: "오목교 근처에 이렇게 힙한 피자집 매우 반갑네요"
  },
  {
    image: reviewSlide11,
    alt: "노아이디어 피자 고객 후기 - 저녁에 방문 예약 없이 이용",
    title: "저녁에 방문 예약 없이 이용 | 대기 시간 바로 입장"
  }
];

export default function ReviewSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#F9F9F9] via-[#1446A0]/5 to-[#FFE867]/10 relative overflow-hidden">
      {/* 배경 장식 요소들 */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-32 h-32 bg-[#1446A0]/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 right-20 w-48 h-48 bg-[#FFE867]/15 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-[#1446A0]/8 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-28 h-28 bg-[#FFE867]/12 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-noidea-dark mb-4">
            "72번 시켜 먹은 피자, <br className="md:hidden" />말 다 했죠?"
          </h2>
          
          <motion.div 
            className="mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, type: "spring", bounce: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="inline-block bg-gradient-to-r from-noidea-blue to-noidea-yellow px-8 py-4 rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-300">
              <p className="text-xl md:text-2xl font-bold text-center text-[#0d0d0d]">단골고객님들의 주문은 계속됩니다. 🍕</p>
            </div>
          </motion.div>
          
          <div className="max-w-4xl mx-auto relative">
            {/* 메인 카드 배경 그라데이션 */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#1446A0] via-[#1446A0]/90 to-[#FFE867]/20 rounded-2xl shadow-2xl"></div>
            <div className="relative bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-white/20">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1 text-left">
                  <div className="mb-4">
                    <span className="bg-gradient-to-r from-[#FFE867] to-[#FFE867]/90 px-4 py-2 rounded-full text-sm font-medium text-[#1446A0] shadow-lg">
                      고객 1UFLSL – 총 주문 횟수 72회
                    </span>
                  </div>
                
                  <div className="bg-white rounded-lg p-4 shadow-md border-l-4 border-[#1446A0]">
                    <img 
                      src={orderHistoryImage}
                      alt="실제 고객 주문내역 - 1UFLSL 고객 72회 주문"
                      className="w-full max-w-sm mx-auto rounded-lg shadow-sm"
                    />
                  </div>
                
                  <div className="flex items-center mt-4">
                    <div className="flex text-[#FFE867] text-2xl">
                      ★★★★★
                    </div>
                    <span className="ml-3 text-white/80">5.0/5.0</span>
                  </div>
                </div>
              
                <div className="flex-shrink-0">
                  <div className="bg-white/20 backdrop-blur-md rounded-lg p-6 shadow-md text-center border border-white/30">
                    <div className="text-xs text-white/70 mb-2">배달앱 주문내역</div>
                    <div className="text-5xl font-bold text-[#FFE867] mb-2 drop-shadow-lg">72</div>
                    <div className="text-lg font-semibold text-white mb-1">회 주문</div>
                    <div className="text-xs text-white/70">2023년 4월부터 2025년 6월 현재</div>
                    <div className="mt-3 px-3 py-1 bg-gradient-to-r from-[#FFE867] to-[#FFE867]/90 rounded-full text-xs font-medium text-[#1446A0] shadow-lg">
                      진짜 고객
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 노아이디어 피자 이야기 */}
        <motion.div 
          className="mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl md:text-4xl font-bold text-noidea-dark text-center mb-6">
            "모두가 생각하는 피자가 될 필요는 없었어요."
          </h3>
          <div className="text-center mb-10 max-w-4xl mx-auto">
            <p className="text-lg md:text-xl text-noidea-light-gray leading-relaxed mb-6">
              서울 이수의 작은 골목에서<br />
              아무 생각 없이 시작한 한 평짜리 피자 가게.<br />
              하지만 우리 피자는 그렇게 가볍게 만들어지지 않았습니다.
            </p>
          </div>
          
          {/* 스토리 본문 */}
          <motion.div 
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-br from-[#1446A0]/5 to-[#FFE867]/10 rounded-3xl p-8 md:p-12 shadow-lg backdrop-blur-sm border border-white/20">
              <div className="text-center space-y-6">
                <p className="text-lg md:text-xl text-noidea-dark leading-relaxed">
                  처음엔 간판 이름조차 생각하지 않았습니다.
                </p>
                
                <p className="text-lg md:text-xl text-noidea-dark leading-relaxed">
                  광고도 하지 않았고, SNS도 늦게 시작했어요.
                </p>
                
                <motion.p 
                  className="text-xl md:text-2xl font-bold text-[#1446A0] leading-relaxed"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  viewport={{ once: true }}
                >
                  그런데도, 손님들이 줄을 섰어요.
                </motion.p>
                
                <motion.div 
                  className="pt-8 pb-6"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                  viewport={{ once: true }}
                >
                  <div className="relative bg-gradient-to-r from-[#1446A0]/10 via-[#FFE867]/20 to-[#1446A0]/10 rounded-3xl p-8 shadow-2xl border border-[#1446A0]/20 backdrop-blur-sm">
                    {/* 배경 데코레이션 */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#1446A0]/5 to-[#FFE867]/5 rounded-3xl blur-xl"></div>
                    
                    {/* 메인 텍스트 */}
                    <div className="relative text-center">
                      <p className="text-xl md:text-3xl lg:text-4xl font-bold leading-relaxed">
                        <span className="inline-block bg-gradient-to-r from-[#1446A0] to-[#1446A0]/80 bg-clip-text text-transparent px-2 py-1 rounded-lg border-b-4 border-[#FFE867] shadow-lg transform hover:scale-105 transition-transform duration-300">
                          도우와 토핑
                        </span>
                        <span className="text-[#1446A0] mx-3">,</span>
                        <span className="text-[#1446A0]">그리고</span>
                        <br className="md:hidden" />
                        <span className="inline-block bg-gradient-to-r from-[#FFE867] via-[#FFE867]/90 to-[#1446A0] bg-clip-text text-transparent px-2 py-1 rounded-lg border-b-4 border-[#1446A0] shadow-lg transform hover:scale-105 transition-transform duration-300 md:ml-3">
                          우리만의 메뉴
                        </span>
                        <span className="text-[#1446A0]">에</span>
                        <br />
                        <span className="text-2xl md:text-4xl lg:text-5xl font-black bg-gradient-to-r from-[#1446A0] via-[#FFE867] to-[#1446A0] bg-clip-text text-transparent animate-pulse">
                          집중했습니다.
                        </span>
                      </p>
                      
                      {/* 강조 아이콘들 */}
                      <div className="flex justify-center items-center gap-4 mt-6">
                        <div className="bg-gradient-to-r from-[#1446A0] to-[#1446A0]/80 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110">
                          🍕 프리미엄 도우
                        </div>
                        <div className="bg-gradient-to-r from-[#FFE867] to-[#FFE867]/80 text-[#1446A0] px-4 py-2 rounded-full text-sm font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110">
                          🥘 특별한 토핑
                        </div>
                        <div className="bg-gradient-to-r from-[#1446A0] via-[#FFE867] to-[#1446A0] text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110">
                          ⭐ 독창적 메뉴
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="pt-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  viewport={{ once: true }}
                >
                  <div className="inline-block bg-gradient-to-r from-[#1446A0] to-[#FFE867] p-0.5 rounded-2xl">
                    <div className="bg-white rounded-2xl px-6 py-3">
                      <p className="text-lg font-bold text-[#1446A0]">
                        이수본점, 웨이팅 맛집. 그 시작이었습니다.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* 시각적 요소 */}
          <motion.div 
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto mt-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
          >
            {/* 첫 번째 이미지 */}
            <motion.div 
              className="glass-effect rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
            >
              <img 
                src={pizzaShowcaseImage}
                alt="노아이디어 피자 이수본점의 시작"
                className="w-full h-64 object-cover"
              />
              <div className="p-4 text-center">
                <span className="inline-block bg-gradient-to-r from-[#FFE867] to-[#FFE867]/90 px-4 py-2 rounded-full text-sm font-medium text-[#1446A0] shadow-lg">
                  🏪 이수본점의 시작
                </span>
              </div>
            </motion.div>

            {/* 두 번째 이미지 */}
            <motion.div 
              className="glass-effect rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              viewport={{ once: true }}
            >
              <img 
                src={appMockupImage}
                alt="노아이디어 피자 웨이팅 맛집으로의 성장"
                className="w-full h-64 object-contain bg-gradient-to-br from-[#F9F9F9] to-[#1446A0]/5"
              />
              <div className="p-4 text-center">
                <span className="inline-block bg-gradient-to-r from-[#1446A0] to-[#1446A0]/90 px-4 py-2 rounded-full text-sm font-medium text-white shadow-lg">
                  👥 웨이팅 맛집의 탄생
                </span>
              </div>
            </motion.div>
          </motion.div>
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
          <div className="inline-flex items-center gap-4 bg-gradient-to-r from-[#1446A0]/10 to-[#FFE867]/15 px-8 py-4 rounded-2xl border border-[#1446A0]/20 backdrop-blur-sm shadow-lg">
            <div className="text-2xl">✓</div>
            <div className="text-left">
              <div className="font-bold text-noidea-dark">모든 증거는 실제입니다</div>
              <div className="text-sm text-noidea-light-gray">가짜 리뷰, 조작된 사진은 없습니다</div>
            </div>
          </div>
        </motion.div>

        {/* 리뷰 슬라이더 섹션 */}
        <ReviewSlider />
      </div>
    </section>
  );
}

// 리뷰 슬라이더 컴포넌트
function ReviewSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === reviewSlides.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? reviewSlides.length - 1 : prevIndex - 1
    );
  };

  return (
    <motion.div 
      className="mt-20"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      viewport={{ once: true }}
    >
      <div className="text-center mb-12">
        <h3 className="text-3xl md:text-4xl font-bold text-noidea-dark mb-4">
          실제 고객들의 생생한 후기
        </h3>
        <p className="text-xl text-noidea-light-gray">
          직접 경험한 고객들의 솔직한 리뷰를 확인해보세요
        </p>
      </div>

      <div className="relative max-w-4xl mx-auto">
        {/* 슬라이더 컨테이너 */}
        <div className="relative overflow-hidden rounded-2xl shadow-2xl">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {reviewSlides.map((slide, index) => (
              <div key={index} className="w-full flex-shrink-0">
                <div className="relative">
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    className="w-full h-[500px] md:h-[600px] object-contain bg-white"
                  />
                  
                  {/* 하단 제목 오버레이 */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                    <h4 className="text-white text-lg md:text-xl font-bold text-center">
                      {slide.title}
                    </h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 네비게이션 버튼 */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-noidea-dark rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        >
          <ChevronLeft size={24} />
        </button>
        
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-noidea-dark rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        >
          <ChevronRight size={24} />
        </button>

        {/* 인디케이터 */}
        <div className="flex justify-center mt-6 space-x-2">
          {reviewSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-noidea-blue scale-125' 
                  : 'bg-noidea-light-gray hover:bg-noidea-blue/60'
              }`}
            />
          ))}
        </div>

        {/* 슬라이더 정보 */}
        <div className="text-center mt-6">
          <p className="text-noidea-light-gray">
            {currentIndex + 1} / {reviewSlides.length}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
