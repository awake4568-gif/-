import React from "react";
import { Quote, Star } from "lucide-react";

interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  facility: string;
  badge: string;
}

export default function Testimonials() {
  const reviews: TestimonialItem[] = [
    {
      quote: "단순히 블로그에 글 몇 개 올리는 대행사들과는 정말 결이 다릅니다. 우리 원의 프로그램과 따뜻한 내부 위생 상태를 사진과 정성 어린 글에 고스란히 담아 보내주시니, 자녀분들의 첫 상담 방문 때 이미 원에 대한 신뢰가 꽉 찬 채로 들어오십니다. 덕분에 공실 해결했습니다.",
      author: "조연희 원장",
      role: "대표 원장",
      facility: "사랑가득 프리미엄 요양원 일산본점",
      badge: "블로그+촬영 패키지",
    },
    {
      quote: "구형 홈페이지를 모바일 반응형으로 바꾼 후 모바일 문의량이 급증했습니다. 특히, 전면 배치해둔 '간편 비용 상담 신청' 기능 덕에 매주 온라인으로 지속적인 신규 DB가 안전하게 확보되는 걸 시스템 대시보드로 보고 감탄했습니다. 장기요양 전담 웹제작 답은 채움입니다.",
      author: "송강수 대표",
      role: "지정제 개원장",
      facility: "해피드림 주야간보호지원센터 부천",
      badge: "홈페이지 리뉴얼",
    },
    {
      quote: "기존 일반 마케팅 회사에 의뢰했을 땐 공단 평가 기준이나 노인복지법 용어도 제대로 모르더군요. 반면 라온시니어채움 파트너스는 장기요양수가, 인지지원등급 신청 등 복잡한 업계 구조를 손바닥 보듯 꿰뚫고 있어서 별다른 설명 없이도 필요한 부분을 알아서 다 채워주었습니다.",
      author: "김대호 센터장",
      role: "시설 총괄 센터장",
      facility: "바른케어 실버재활 노인복지센터 용인",
      badge: "종합 마케팅 컨설팅",
    },
  ];

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title Header with Elegant Style */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase bg-[#0F4FA8]/5 text-[#0F4FA8] font-bold tracking-[0.25em] px-3.5 py-1.5 rounded-full border border-[#0F4FA8]/10 inline-block mb-3">
            HERO PARTNERS
          </span>
          <h2 className="text-3xl md:text-3.5xl font-black text-[#0A1F44] tracking-tight leading-snug">
            함께 위기를 극복한 센터장님들의 생생한 증언
          </h2>
          <p className="text-gray-600 text-sm md:text-base mt-4 leading-relaxed">
            마케팅 비용은 단순 소모성 지출이 아니어야 합니다. 원내 어르신 만실을 달성하고<br className="hidden sm:inline" />
            자긍심 넘치는 지역 대표 장기요양기관으로 도약하신 실제 협력 후기를 확인하세요.
          </p>
        </div>

        {/* Testimonials Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rv, idx) => (
            <div
              key={idx}
              className="bg-[#F7F9FC] border border-[#E5ECF5] rounded-3xl p-8 md:p-10 shadow-sm hover:shadow-xl hover:border-blue-400/30 transition-all duration-300 flex flex-col justify-between relative group"
            >
              {/* Premium Quote Icon */}
              <div className="absolute top-8 right-8 text-blue-500/10 group-hover:text-blue-500/15 transition-colors">
                <Quote className="w-10 h-10 rotate-180" />
              </div>

              <div>
                {/* Product Badge & Rating */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[11px] font-bold bg-white text-[#0F4FA8] rounded-full px-3 py-1 border border-[#E5ECF5] shadow-xs">
                    {rv.badge}
                  </span>
                  <div className="flex gap-0.5 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                </div>

                {/* Testimonial Quote */}
                <blockquote className="text-sm md:text-[15px] text-[#0A1F44]/90 font-medium leading-relaxed mb-8 relative z-10">
                  “ {rv.quote} ”
                </blockquote>
              </div>

              {/* Author Info block */}
              <div className="border-t border-[#E5ECF5] pt-6 flex items-center gap-4">
                {/* Elegant Circle Badge instead of missing image */}
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#0F4FA8] to-[#1D75D8] text-white flex items-center justify-center font-bold text-sm shadow-inner shrink-0">
                  {rv.author.substring(0, 1)}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-[#0A1F44] text-sm md:text-base">
                      {rv.author}
                    </span>
                    <span className="text-xs text-gray-400 font-medium">| {rv.role}</span>
                  </div>
                  <p className="text-xs text-[#0F4FA8] font-semibold mt-0.5">
                    {rv.facility}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
