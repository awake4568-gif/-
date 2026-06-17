import React from "react";
import { Heart, Search, Award, ShieldCheck, PhoneForwarded } from "lucide-react";

interface InfoItemProps {
  key?: any;
  num: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

function InfoStep({ num, title, description, icon }: InfoItemProps) {
  return (
    <div className="relative flex flex-col items-center text-center p-6 bg-white border border-[#E5ECF5] rounded-3xl shadow-xs hover:shadow-lg hover:border-blue-300 transition-all duration-300">
      {/* Visual top bar of step */}
      <span className="text-[10px] font-bold font-mono bg-[#1D75D8]/10 text-[#0F4FA8] px-2.5 py-1 rounded-full mb-4">
        STEP {num}
      </span>

      {/* Circle Icon and Frame */}
      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-50 to-blue-100/50 border border-blue-200 text-[#0F4FA8] flex items-center justify-center mb-4 shrink-0 shadow-inner">
        {icon}
      </div>

      {/* Heading */}
      <h3 className="text-[17px] font-bold text-[#0A1F44] tracking-tight mb-2">
        {title}
      </h3>

      {/* Detail description */}
      <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
}

export default function IndustryUnderstanding() {
  const steps: InfoItemProps[] = [
    {
      num: "01",
      title: "보호자 심리 기반 설계",
      description: "어르신 유치 결정권자인 '자녀들의 죄책감·안심 욕구' 전면 해소",
      icon: <Heart className="w-5 h-5" />,
    },
    {
      num: "02",
      title: "지역 검색 흐름 분석",
      description: "인접 지역의 실제 통학·보호 인구수 및 플레이스 정교한 세팅",
      icon: <Search className="w-5 h-5" />,
    },
    {
      num: "03",
      title: "공단 지침 고려 콘텐츠",
      description: "국민건강보험공단 3색 평가 지표에 완전 부합하는 검증된 홍보",
      icon: <Award className="w-5 h-5" />,
    },
    {
      num: "04",
      title: "신뢰 중심 브랜딩",
      description: "저가형 후킹 배제, 장기적 프리미엄 정량 가치 확립",
      icon: <ShieldCheck className="w-5 h-5" />,
    },
    {
      num: "05",
      title: "상담 실 흐름 최적화",
      description: "단순 통화 유입 넘어 방문 및 실제 입소 계약 양식 피드백",
      icon: <PhoneForwarded className="w-5 h-5" />,
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-blue-50/50 via-[#F7F9FC] to-blue-50/30 relative">
      {/* Decorative center element */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-[#38B6FF]/5 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase bg-[#0F4FA8]/5 text-[#0F4FA8] font-bold tracking-[0.25em] px-3.5 py-1.5 rounded-full border border-[#0F4FA8]/10 inline-block mb-3">
            INDUSTRY FIT
          </span>
          <h2 className="text-3xl md:text-3.5xl font-black text-[#0A1F44] tracking-tight leading-snug">
            우리는 요양업계의 내부 사정을 완벽히 이해합니다.
          </h2>
          <p className="text-gray-600 text-xs md:text-sm mt-3.5 leading-relaxed">
            장기요양기관 마케팅은 지자체 신고제, 불법 유인행위 규정, 공단 시설 평가지표 등 수많은 규제가 존재합니다.<br className="hidden sm:inline" />
            라온시니어채움 파트너스는 이러한 실질적 장벽을 합법적이고 영리하게 돌파하는 정통 전문 솔루션을 가동합니다.
          </p>
        </div>

        {/* Minimal Infographic Grid with connecting lines feel */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-5">
          {steps.map((st) => (
            <InfoStep
              key={st.num}
              num={st.num}
              title={st.title}
              description={st.description}
              icon={st.icon}
            />
          ))}
        </div>

        {/* Quality Seal Footer inside the Infographic */}
        <div className="mt-12 p-6 bg-white border border-[#E5ECF5] rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 max-w-4xl mx-auto shadow-sm">
          <div className="flex items-center gap-3">
            <span className="flex w-2.5 h-2.5 rounded-full bg-[#1D75D8]"></span>
            <span className="text-xs md:text-sm font-semibold text-[#0A1F44]">
              라온시니어채움 파트너스는 합법적인 의료법 및 노인복지법 가이드라인을 철저히 준수합니다.
            </span>
          </div>
          <span className="text-[11px] font-bold text-[#0F4FA8] bg-blue-50/50 px-3 py-1 rounded-md border border-blue-100">
            준법 가이드 적용 필
          </span>
        </div>
      </div>
    </section>
  );
}
