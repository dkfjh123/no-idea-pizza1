export default function HeroSection() {
  return (
    <section className="relative h-screen overflow-hidden bg-gradient-to-br from-noidea-blue/10 to-noidea-yellow/10">
      {/* 전체 화면 영상만 */}
      <iframe
        src="https://www.youtube.com/embed/R0sv5TMAwtA?controls=1&rel=0&modestbranding=1"
        title="노아이디어 피자 브랜드 영상"
        className="w-full h-full object-cover"
        style={{ 
          width: '100vw', 
          height: '100vh',
          transform: 'scale(1.05)',
        }}
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        loading="lazy"
      />
    </section>
  );
}
