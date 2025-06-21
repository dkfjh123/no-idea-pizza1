import { motion } from "framer-motion";
import pizza1Image from "@assets/pizza1_1750472637464.png";
import pizza2Image from "@assets/pizza2_1750472632218.png";
import logoImage from "@assets/화면 캡처 2025-06-17 232626_1750472611046.png";

export default function ActualMenuSection() {
  const pizzaMenu = [
    {
      id: 1,
      name: "노아이디어 시그니처",
      description: "브랜드를 대표하는 특별한 피자",
      price: "₩19,900",
      image: pizza1Image,
      badge: "BEST"
    },
    {
      id: 2,
      name: "클래식 마르게리타",
      description: "정통 이탈리안 스타일의 심플한 맛",
      price: "₩16,900",
      image: pizza2Image,
      badge: ""
    },
    {
      id: 3,
      name: "프리미엄 콤비네이션",
      description: "최고급 재료가 만나는 완벽한 조화",
      price: "₩22,900",
      image: pizza1Image,
      badge: "NEW"
    },
    {
      id: 4,
      name: "스페셜 페퍼로니",
      description: "진짜 맛을 느낄 수 있는 페퍼로니 피자",
      price: "₩18,900",
      image: pizza2Image,
      badge: ""
    },
    {
      id: 5,
      name: "치즈 러버스",
      description: "치즈 마니아를 위한 진짜 치즈 피자",
      price: "₩20,900",
      image: pizza1Image,
      badge: ""
    },
    {
      id: 6,
      name: "베지테리안 스페셜",
      description: "신선한 야채의 건강한 맛",
      price: "₩17,900",
      image: pizza2Image,
      badge: ""
    }
  ];

  const beverages = [
    { name: "콜라", price: "₩2,500" },
    { name: "사이다", price: "₩2,500" },
    { name: "오렌지 주스", price: "₩3,000" },
    { name: "아이스 아메리카노", price: "₩3,500" },
    { name: "아이스 라떼", price: "₩4,000" }
  ];

  const sides = [
    { name: "치킨 윙", price: "₩8,900" },
    { name: "감자튀김", price: "₩4,900" },
    { name: "치즈 스틱", price: "₩6,900" },
    { name: "갈릭 브레드", price: "₩5,900" }
  ];

  return (
    <section id="actual-menu" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-noidea-dark mb-4">
            노아이디어 피자 메뉴
          </h2>
          <p className="text-xl text-noidea-light-gray">
            진짜 맛있는 피자를 만나보세요
          </p>
        </motion.div>
        
        {/* 피자 메뉴 */}
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-noidea-dark text-center mb-8">피자 메뉴</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pizzaMenu.map((item, index) => (
              <motion.div 
                key={item.id}
                className="glass-effect rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105 relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                {item.badge && (
                  <div className={`absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-sm font-bold ${
                    item.badge === 'BEST' ? 'bg-noidea-blue text-white' : 'bg-noidea-yellow text-noidea-dark'
                  }`}>
                    {item.badge}
                  </div>
                )}
                <img 
                  src={item.image} 
                  className="w-full h-56 object-cover" 
                  alt={item.name}
                />
                <div className="p-6">
                  <h4 className="text-xl font-bold text-noidea-dark mb-2">{item.name}</h4>
                  <p className="text-noidea-light-gray mb-4">{item.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-noidea-blue">{item.price}</span>
                    <button className="bg-noidea-yellow text-noidea-dark px-4 py-2 rounded-lg font-medium hover:bg-yellow-400 transition-colors">
                      주문하기
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* 사이드 메뉴 & 음료 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* 사이드 메뉴 */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-noidea-dark mb-6 text-center">사이드 메뉴</h3>
            <div className="glass-effect rounded-2xl p-6">
              {sides.map((item, index) => (
                <div key={index} className="flex justify-between items-center py-3 border-b border-gray-200 last:border-b-0">
                  <span className="text-noidea-dark font-medium">{item.name}</span>
                  <span className="text-noidea-blue font-bold">{item.price}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 음료 */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-noidea-dark mb-6 text-center">음료</h3>
            <div className="glass-effect rounded-2xl p-6">
              {beverages.map((item, index) => (
                <div key={index} className="flex justify-between items-center py-3 border-b border-gray-200 last:border-b-0">
                  <span className="text-noidea-dark font-medium">{item.name}</span>
                  <span className="text-noidea-blue font-bold">{item.price}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* 주문 안내 */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="glass-effect rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-noidea-dark mb-4">주문 안내</h3>
            <p className="text-noidea-light-gray mb-6">
              전화 주문 또는 매장 방문을 통해 주문하실 수 있습니다.<br />
              배달 주문은 최소 주문금액 15,000원 이상입니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-noidea-blue text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                전화 주문하기
              </button>
              <button className="border-2 border-noidea-yellow text-noidea-dark px-8 py-3 rounded-lg font-medium hover:bg-noidea-yellow transition-colors">
                매장 찾기
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}