import { useState } from "react";
import { Menu, X } from "lucide-react";
import logoPath from "@assets/자산 2@3x 1_1750471152205.png";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="glass-effect shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          <div className="flex items-center">
            <img src={logoPath} className="h-12 w-auto" alt="No Idea Pizza Logo" />
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <button 
                onClick={() => scrollToSection('about')}
                className="text-noidea-gray hover:text-noidea-blue px-3 py-2 text-sm font-medium transition-colors"
              >
                브랜드 소개
              </button>
              <button 
                onClick={() => scrollToSection('polish-dough')}
                className="text-noidea-gray hover:text-noidea-blue px-3 py-2 text-sm font-medium transition-colors"
              >
                폴리쉬도우
              </button>
              <button 
                onClick={() => scrollToSection('menu')}
                className="text-noidea-gray hover:text-noidea-blue px-3 py-2 text-sm font-medium transition-colors"
              >
                브랜드 스토리
              </button>
              <button 
                onClick={() => scrollToSection('actual-menu')}
                className="text-noidea-gray hover:text-noidea-blue px-3 py-2 text-sm font-medium transition-colors"
              >
                메뉴
              </button>
              <button 
                onClick={() => scrollToSection('franchise')}
                className="text-noidea-gray hover:text-noidea-blue px-3 py-2 text-sm font-medium transition-colors"
              >
                가맹안내
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-noidea-blue text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                상담신청
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-noidea-gray hover:text-noidea-blue"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <button 
                onClick={() => scrollToSection('about')}
                className="text-noidea-gray hover:text-noidea-blue block px-3 py-2 text-base font-medium w-full text-left"
              >
                브랜드 소개
              </button>
              <button 
                onClick={() => scrollToSection('polish-dough')}
                className="text-noidea-gray hover:text-noidea-blue block px-3 py-2 text-base font-medium w-full text-left"
              >
                폴리쉬도우
              </button>
              <button 
                onClick={() => scrollToSection('menu')}
                className="text-noidea-gray hover:text-noidea-blue block px-3 py-2 text-base font-medium w-full text-left"
              >
                브랜드 스토리
              </button>
              <button 
                onClick={() => scrollToSection('actual-menu')}
                className="text-noidea-gray hover:text-noidea-blue block px-3 py-2 text-base font-medium w-full text-left"
              >
                메뉴
              </button>
              <button 
                onClick={() => scrollToSection('franchise')}
                className="text-noidea-gray hover:text-noidea-blue block px-3 py-2 text-base font-medium w-full text-left"
              >
                가맹안내
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-noidea-blue text-white block px-3 py-2 rounded-lg text-base font-medium hover:bg-blue-700 transition-colors w-full text-left"
              >
                상담신청
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
