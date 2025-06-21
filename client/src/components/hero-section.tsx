export default function HeroSection() {
  return (
    <section className="relative h-screen overflow-hidden bg-gradient-to-br from-noidea-blue/10 to-noidea-yellow/10">
      {/* 자연스러운 배경 영상 */}
      <iframe
        src="https://www.youtube.com/embed/R0sv5TMAwtA?autoplay=1&mute=1&loop=1&playlist=R0sv5TMAwtA&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&disablekb=1&fs=0"
        title="노아이디어 피자 브랜드 영상"
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ 
          width: '100vw', 
          height: '100vh',
          transform: 'scale(1.1)',
          border: 'none'
        }}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        loading="eager"
      />
      
      {/* 영상 위 오버레이 (선택적) */}
      <div className="absolute inset-0 bg-black/10 pointer-events-none"></div>
    </section>
  );
}
