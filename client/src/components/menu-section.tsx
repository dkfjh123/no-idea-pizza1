import { motion } from "framer-motion";
import pizza1Image from "@assets/youtue_nip_1750470653764.png";
import pizza2Image from "@assets/menu_noidea_1750470796335.png";
import pizza3Image from "@assets/pizza_1750470796335.png";
import drinkImage from "@assets/ex_1750426908584.jpg";

export default function MenuSection() {
  const pizzaItems = [
    {
      id: 1,
      name: "시그니처 피자",
      description: "노아이디어피자만의 특별한 레시피",
      price: "₩19,900",
      image: pizza1Image
    },
    {
      id: 2,
      name: "클래식 피자",
      description: "정통 이탈리안 스타일의 맛",
      price: "₩17,900",
      image: pizza2Image
    },
    {
      id: 3,
      name: "프리미엄 피자",
      description: "최고급 재료로 만든 특선 피자",
      price: "₩22,900",
      image: pizza3Image
    }
  ];

  const beverages = [
    {
      name: "아이스 그린티",
      description: "시원하고 깔끔한 맛",
      price: "₩3,900",
      image: drinkImage
    },
    {
      name: "아이스 밀크티",
      description: "부드럽고 진한 풍미",
      price: "₩4,500",
      image: drinkImage
    },
    {
      name: "아이스 초콜릿",
      description: "달콤하고 진한 초콜릿",
      price: "₩4,900",  
      image: drinkImage
    }
  ];

  return (
    <section id="menu" className="py-20 bg-noidea-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-noidea-dark mb-4">
            진짜 맛있는 피자
          </h2>
          <p className="text-xl text-noidea-light-gray">
            생각보다 훨씬 맛있어서 놀라게 될 거예요
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pizzaItems.map((item, index) => (
            <motion.div 
              key={item.id}
              className="glass-effect rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <img 
                src={item.image} 
                className="w-full h-72 object-cover" 
                alt={item.name}
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-noidea-dark mb-2">{item.name}</h3>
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

        {/* Beverage Section */}
        <motion.div 
          className="mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-noidea-dark text-center mb-8">완벽한 조합의 음료</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {beverages.map((beverage, index) => (
              <motion.div 
                key={index}
                className="glass-effect rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <img 
                  src={beverage.image} 
                  className="w-20 h-24 mx-auto mb-4 rounded-lg object-cover" 
                  alt={beverage.name}
                />
                <h4 className="font-bold text-noidea-dark mb-2">{beverage.name}</h4>
                <p className="text-noidea-light-gray text-sm mb-3">{beverage.description}</p>
                <span className="text-lg font-bold text-noidea-blue">{beverage.price}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
