import logoPath from "@assets/Logo_noidea_1750470298243.png";

export default function Footer() {

  return (
    <footer className="bg-noidea-dark text-white py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Brand Section */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center justify-center mb-4">
            <img src={logoPath} className="h-12 w-12 sm:h-16 sm:w-16 mr-2 sm:mr-3" alt="No Idea Pizza Logo" />
            <span className="text-lg sm:text-xl font-bold">노아이디어피자</span>
          </div>
          <p className="text-gray-400 mb-2 sm:mb-4 text-sm sm:text-base">No Idea. Just real pizza.</p>
          <p className="text-gray-400 text-xs sm:text-sm">아무 생각 없을 때, 진짜가 보인다.</p>
        </div>
        
        {/* Contact Info */}
        <div className="mb-6 sm:mb-8">
          <h4 className="text-base sm:text-lg font-bold mb-3 sm:mb-4">고객센터</h4>
          <div className="text-gray-400 space-y-1 sm:space-y-2 text-sm sm:text-base">
            <p>전화: 070 8880 7942 / 0507-1422-5898</p>
            <p>이메일: noideacompany2024@gmail.com</p>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-4 sm:pt-8 text-gray-400">
          <p className="text-xs sm:text-sm">&copy; 2024 노아이디어컴퍼니</p>
        </div>
      </div>
    </footer>
  );
}
