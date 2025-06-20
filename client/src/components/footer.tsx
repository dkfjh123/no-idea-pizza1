import logoPath from "@assets/logo_1750426908584.png";

export default function Footer() {
  const menuLinks = [
    { name: "시그니처 피자", href: "#" },
    { name: "클래식 피자", href: "#" },
    { name: "음료", href: "#" },
    { name: "사이드 메뉴", href: "#" }
  ];

  const franchiseLinks = [
    { name: "창업 절차", href: "#" },
    { name: "창업 비용", href: "#" },
    { name: "상담 신청", href: "#contact" },
    { name: "FAQ", href: "#" }
  ];

  const scrollToSection = (sectionId: string) => {
    if (sectionId.startsWith('#')) {
      const element = document.getElementById(sectionId.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-noidea-dark text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Section */}
          <div>
            <div className="flex items-center mb-4">
              <img src={logoPath} className="h-10 w-10 bg-white rounded-full p-1 mr-3" alt="No Idea Pizza Logo" />
              <span className="text-xl font-bold">노아이디어피자</span>
            </div>
            <p className="text-gray-400 mb-4">No Idea. Just real pizza.</p>
            <p className="text-gray-400 text-sm">아무 생각 없을 때, 진짜가 보인다.</p>
          </div>
          
          {/* Menu Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">메뉴</h4>
            <ul className="space-y-2 text-gray-400">
              {menuLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Franchise Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">가맹안내</h4>
            <ul className="space-y-2 text-gray-400">
              {franchiseLinks.map((link, index) => (
                <li key={index}>
                  {link.href.startsWith('#') ? (
                    <button 
                      onClick={() => scrollToSection(link.href)}
                      className="hover:text-white transition-colors text-left"
                    >
                      {link.name}
                    </button>
                  ) : (
                    <a href={link.href} className="hover:text-white transition-colors">
                      {link.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-4">고객센터</h4>
            <ul className="space-y-2 text-gray-400">
              <li>전화: 1588-0000</li>
              <li>이메일: info@noidea-pizza.com</li>
              <li>평일 09:00 - 18:00</li>
              <li>주말/공휴일 휴무</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 노아이디어피자. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
