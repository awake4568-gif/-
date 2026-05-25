import React from "react";
import { Search, Compass, Target } from "lucide-react";

interface DiffCardProps {
  title: string;
  description: string;
  index: string;
  icon: React.ReactNode;
}

function DiffCard({ title, description, index, icon }: DiffCardProps) {
  return (
    <div className="relative p-8 md:p-10 bg-white border border-[#E5ECF5] rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group overflow-hidden">
      {/* Decorative background circle */}
      <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-[#F7F9FC] rounded-full group-hover:bg-blue-50/50 transition-colors duration-300 pointer-events-none"></div>
      
      {/* Index Badge */}
      <div className="absolute top-8 right-8 text-xs font-bold font-mono tracking-wider text-blue-500/20 group-hover:text-[#1D75D8]/30 transition-colors duration-300">
        {index}
      </div>

      {/* Styled Icon */}
      <div className="p-4 rounded-2xl bg-gradient-to-br from-[#F7F9FC] to-blue-50/50 text-[#0F4FA8] w-14 h-14 flex items-center justify-center border border-[#E5ECF5] group-hover:from-blue-50 group-hover:to-blue-100/40 group-hover:scale-105 transition-all duration-300 mb-6">
        {icon}
      </div>

      {/* Card Content */}
      <h3 className="text-xl font-bold text-[#0A1F44] tracking-tight group-hover:text-[#0F4FA8] transition-colors duration-300 mb-4">
        {title}
      </h3>
      <p className="text-[#0A1F44]/75 text-sm md:text-base leading-relaxed">
        {description}
      </p>

      {/* Bottom accent glow bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#1D75D8]/0 via-[#1D75D8]/20 to-[#38B6FF]/0 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center"></div>
    </div>
  );
}

export default function WhyDifferent() {
  return (
    <section className="py-24 bg-[#F7F9FC] relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Block with Apple-style spacing and premium Korean typography */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs uppercase bg-[#0F4FA8]/5 text-[#0F4FA8] font-bold tracking-[0.25em] px-3.5 py-1.5 rounded-full border border-[#0F4FA8]/10 inline-block mb-3">
            Service Difference
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-[#0A1F44] tracking-tight leading-snug">
            일반 웹마케팅과 무엇이 다를까요?
          </h2>
          <p className="text-gray-600 text-sm md:text-base mt-4 max-w-2xl font-normal leading-relaxed">
            장기요양 시장은 단순 상품 판매 대행이 아닙니다. <strong className="text-[#0F4FA8] font-semibold">보호자(가족)의 절실함과 미안함, 그리고 신뢰 중심의 선택 과정</strong>이 필요합니다. 우리는 장기요양 업계 운영 흐름 자체를 완전하게 이해하고 있습니다.
          </p>
        </div>

        {/* Dynamic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <DiffCard
            index="DIFFERENT 01"
            title="보호자 검색 흐름 분석"
            description="어르신의 자녀들이 실제로 검색하는 실재 키워드와 인구 통계 데이터, 그리고 최종 선택을 결심하게 만드는 심리적 신뢰 포인트를 기반으로 정교하게 전략을 설계합니다."
            icon={<Search className="w-6 h-6" />}
          />
          <DiffCard
            index="DIFFERENT 02"
            title="장기요양 업계 특화 콘텐츠"
            description="단순히 기사나 가이드라인을 복사-붙여넣기 하는 무의미한 게시글이 아닙니다. 원 내의 투명한 위생, 따뜻한 일상, 전문 간호 체계를 철저히 보호자 관점에서 감동적인 스토리로 작성합니다."
            icon={<Compass className="w-6 h-6" />}
          />
          <DiffCard
            index="DIFFERENT 03"
            title="상담 및 입소 전환 중심 운영"
            description="상부 노출이나 단순 조회를 넘어서서 실제 요양원 입소 상담 전화, 카카오 채널 문의, 그리고 방문 예약으로 적극 연결될 수 있도록 행동 유도 장치를 정교화하여 운영합니다."
            icon={<Target className="w-6 h-6" />}
          />
        </div>
      </div>
    </section>
  );
}
