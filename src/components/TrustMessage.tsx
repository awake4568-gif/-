import React from "react";
import { Sparkles, Shield, Heart, HeartHandshake, Eye, MapPin } from "lucide-react";

interface BadgeProps {
  text: string;
  icon: React.ReactNode;
  delayClass: string;
}

function TrustBadge({ text, icon, delayClass }: BadgeProps) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 px-5 py-3.5 bg-white/10 border border-white/15 rounded-2xl backdrop-blur-md shadow-lg text-white hover:bg-white/20 hover:border-blue-400/40 hover:scale-105 transition-all duration-300 transform cursor-default animate-bounce duration-1000 ${delayClass}`}
      style={{ animationDuration: "3s" }}
    >
      <div className="p-1.5 bg-blue-500/20 text-[#38B6FF] rounded-lg border border-blue-500/10">
        {icon}
      </div>
      <span className="text-sm font-semibold tracking-wide">{text}</span>
    </div>
  );
}

export default function TrustMessage() {
  return (
    <section className="relative py-28 bg-[#0A1F44] overflow-hidden text-center select-none">
      {/* Curved top/bottom stylized borders matching the reference layout concept */}
      <div className="absolute top-0 left-0 right-0 h-10 bg-[#F7F9FC] rounded-b-[40px] pointer-events-none"></div>

      {/* Abstract light/blue shapes for high-end feel */}
      <div className="absolute -left-20 top-1/4 w-[400px] h-[400px] bg-blue-600/10 rounded-full filter blur-[120px] pointer-events-none"></div>
      <div className="absolute -right-20 bottom-1/4 w-[400px] h-[400px] bg-cyan-500/10 rounded-full filter blur-[120px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <span className="text-xs uppercase bg-white/10 text-[#38B6FF] font-bold tracking-[0.25em] px-3.5 py-1.5 rounded-full border border-white/15 inline-block mb-6">
          OUR SINCERE PROMISE
        </span>

        {/* Large Premium Main Headline */}
        <h2 className="text-2xl md:text-3.5xl lg:text-4.5xl font-black text-white tracking-tight leading-snug mb-6">
          우리는 광고대행사가 아닙니다. <br className="sm:hidden" />
          <span className="bg-gradient-to-r from-[#38B6FF] via-blue-200 to-white bg-clip-text text-transparent">
            센터장님의 든든한 파트너
          </span>
          입니다.
        </h2>

        {/* Sub-description with warm but authoritative tone */}
        <p className="text-blue-100/80 text-sm md:text-base leading-relaxed max-w-2xl mx-auto font-light mb-12">
          대다수의 일반 마케팅 업체는 키워드 복사나 매뉴얼 매칭으로 끝납니다. 
          라온시니어채움 파트너스는 수년간 장기요양 시설을 직접 현안하며 체감한
          공단 평가 지침, 어르신 요양 환경, 수급자 보호자 자녀 분들의 간절한 심경을 깊이 이해하고 있습니다.
        </p>

        {/* Interactive Responsive Badges Showcase representing the specified requirements */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-6 mt-10">
          <TrustBadge
            text="보호자 신뢰 확보"
            icon={<Heart className="w-4 h-4" />}
            delayClass=""
          />
          <TrustBadge
            text="요양원 프리미엄 브랜딩"
            icon={<Shield className="w-4 h-4" />}
            delayClass="[animation-delay:400ms]"
          />
          <TrustBadge
            text="장기요양 전문성 도출"
            icon={<HeartHandshake className="w-4 h-4" />}
            delayClass="[animation-delay:800ms]"
          />
          <TrustBadge
            text="상담전환 중심 설계"
            icon={<Eye className="w-4 h-4" />}
            delayClass="[animation-delay:1200ms]"
          />
          <TrustBadge
            text="지역 노출 및 플레이스 최적화"
            icon={<MapPin className="w-4 h-4" />}
            delayClass="[animation-delay:1600ms]"
          />
        </div>
      </div>
    </section>
  );
}
