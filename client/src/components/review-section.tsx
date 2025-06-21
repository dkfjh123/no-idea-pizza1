import { motion } from "framer-motion";
import orderHistoryImage from "@assets/image_1750472409345.png";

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
          
          <div className="max-w-4xl mx-auto glass-effect rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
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
      </div>
    </section>
  );
}
