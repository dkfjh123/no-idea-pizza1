import { motion } from "framer-motion";

export default function FranchiseSection() {
  const franchiseSteps = [
    {
      number: 1,
      title: "낮은 초기비용",
      description: "부담 없는 창업비용으로 안정적인 사업 시작"
    },
    {
      number: 2,
      title: "체계적인 교육",
      description: "전문적인 운영 노하우와 지속적인 지원"
    },
    {
      number: 3,
      title: "마케팅 지원",
      description: "본사 차원의 브랜드 마케팅과 홍보 지원"
    }
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="franchise" className="py-20 bg-noidea-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-noidea-dark mb-4">
            가맹점 창업 안내
          </h2>
          <p className="text-xl text-noidea-light-gray">
            성공하는 피자 사업의 새로운 기준
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {franchiseSteps.map((step, index) => (
            <motion.div 
              key={step.number}
              className="glass-effect rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 bg-noidea-blue rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                {step.number}
              </div>
              <h3 className="text-xl font-bold text-noidea-dark mb-4">{step.title}</h3>
              <p className="text-noidea-light-gray">{step.description}</p>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="glass-effect rounded-2xl p-8 shadow-lg max-w-2xl mx-auto hover:shadow-xl transition-all duration-300">
            <h3 className="text-2xl font-bold text-noidea-dark mb-4">지금 시작하세요</h3>
            <p className="text-noidea-light-gray mb-6">
              상세한 가맹 정보를 확인하고 무료 상담을 받아보세요
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-noidea-blue text-white px-8 py-4 rounded-lg font-medium text-lg hover:bg-blue-700 transition-colors">
                가맹안내서 다운로드
              </button>
              <button 
                onClick={scrollToContact}
                className="border-2 border-noidea-blue text-noidea-blue px-8 py-4 rounded-lg font-medium text-lg hover:bg-noidea-blue hover:text-white transition-colors"
              >
                무료 상담 신청
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
