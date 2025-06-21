import heroVideo from "@assets/social_yunjihwan_94747_httpss.mj.runeofUYNTqw3s_slow_rotate_--ar_128_4edc86cb-2dad-4b86-b839-6bdf323e7c91_3_1750499172259.mp4";

export default function HeroSection() {
  return (
    <section className="relative h-screen overflow-hidden bg-gradient-to-br from-noidea-blue/10 to-noidea-yellow/10">
      {/* 전체 화면 영상만 */}
      <video
        src={heroVideo}
        autoPlay
        muted
        loop
        playsInline
        className="w-full h-full object-cover"
        style={{ 
          width: '100vw', 
          height: '100vh',
        }}
      />
    </section>
  );
}
