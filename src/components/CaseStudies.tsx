import React from "react";
import { Check, ArrowRight, Minus } from "lucide-react";

interface CaseProps {
  key?: any;
  id: string;
  category: string;
  title: string;
  beforeText: string;
  afterText: string;
  afterStat: string;
  afterStatLabel: string;
  summaryList: string[];
}

function CaseCard({ id, category, title, beforeText, afterText, afterStat, afterStatLabel, summaryList }: CaseProps) {
  return (
    <div className="bg-white border border-[#E5ECF5] rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col group">
      {/* Visual Accent Overlay Area */}
      <div className="bg-gradient-to-r from-[#0F4FA8] to-[#1D75D8] p-6 text-white flex justify-between items-center group-hover:from-[#0A1F44] group-hover:to-[#0F4FA8] transition-all duration-300">
        <div>
          <span className="text-[10px] font-bold tracking-widest text-blue-200 uppercase">
            SUCCESS SCENARIO
          </span>
          <p className="text-xl font-black tracking-tight mt-1">{id}</p>
        </div>
        <span className="text-xs bg-white/10 border border-white/20 px-3 py-1 rounded-full font-medium">
          {category}
        </span>
      </div>

      <div className="p-8 flex-1 flex flex-col justify-between">
        <div>
          {/* Large Title */}
          <h3 className="text-lg md:text-xl font-bold text-[#0A1F44] tracking-tight mb-6 leading-semibold border-b border-[#E5ECF5] pb-4">
            {title}
          </h3>

          {/* Before & After comparison columns */}
          <div className="grid grid-cols-2 gap-4 mb-6 bg-[#F7F9FC] p-4 rounded-2xl border border-[#E5ECF5]/40">
            {/* Before Segment */}
            <div className="border-r border-dashed border-[#E5ECF5] pr-2">
              <span className="text-[10px] font-bold text-[#0A1F44]/55 tracking-wider uppercase block mb-1">
                BEFORE
              </span>
              <p className="text-xs text-red-500 font-medium leading-relaxed">
                {beforeText}
              </p>
            </div>
            
            {/* After Segment */}
            <div className="pl-2">
              <span className="text-[10px] font-bold text-[#1D75D8] tracking-wider uppercase block mb-1">
                AFTER
              </span>
              <p className="text-xs text-emerald-600 font-extrabold leading-relaxed">
                {afterText}
              </p>
            </div>
          </div>

          {/* Bullet achievements */}
          <ul className="space-y-2 mb-8">
            {summaryList.map((item, i) => (
              <li key={i} className="flex gap-2.5 items-start text-xs text-gray-600">
                <Check className="w-4 h-4 text-[#1D75D8] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Dynamic Big Stat display */}
        <div className="mt-auto bg-gradient-to-br from-[#F7F9FC] to-blue-50/20 p-4 rounded-2xl border border-[#E5ECF5] flex items-center justify-between group-hover:border-blue-300 transition-colors duration-300">
          <div>
            <span className="text-[10px] text-gray-400 font-semibold block uppercase">
              {afterStatLabel}
            </span>
            <span className="text-2xl font-black text-[#0F4FA8] tracking-tight">
              {afterStat}
            </span>
          </div>
          <div className="w-8 h-8 rounded-full bg-white text-[#0F4FA8] border border-[#E5ECF5] flex items-center justify-center group-hover:bg-[#1D75D8] group-hover:text-white group-hover:scale-110 transition-all duration-300">
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CaseStudies() {
  const cases: CaseProps[] = [
    {
      id: "CASE 01",
      category: "블로그 마케팅",
      title: "블로그 운영 3개월 만에 입소 문의 2.8배 증가",
      beforeText: "일방적인 정보 나열, 월 방문자 120명대, 6개월간 온라인 유입 및 입소 문의 0건",
      afterText: "정성적 가치 기반 발행 3개월 차, 지역 맘카페 및 블로그 유입 월 4,000명 돌파 최다 만실 기록!",
      afterStat: "입소 문의 +280%",
      afterStatLabel: "3개월 누적 증가율",
      summaryList: [
        "보호자 실 검색 타겟 키워드 15개 지역 최상단 점입",
        "시설의 투명한 운영 상태를 담은 감동 스토리 기법 적용",
        "상담으로 직접 전환되는 유입 최적화 배너 패키지 탑재",
      ],
    },
    {
      id: "CASE 02",
      category: "웹 프로덕션",
      title: "홈페이지 프리미엄 리뉴얼 및 실시간 상담 동선 최적화",
      beforeText: "플래시 플러그인 탑재된 구형 웹, 모바일 깨짐 현상 극심, 클릭 유발 부재",
      afterText: "시니어 친화적 고품격 원스토어 빌딩, 체류 시간 3.2배 향상 및 즉각 예약 기능 탑재",
      afterStat: "중요상담률 3.2X",
      afterStatLabel: "리뉴얼 직후 유입 분석",
      summaryList: [
        "모든 기기 모바일 완전 호환 반응형 UI 구축",
        "보호자가 가장 가려워하는 입소비용 및 프로그램 배치",
        "원클릭 간편상담 신청 기능 구현으로 문의 유실율 0%",
      ],
    },
    {
      id: "CASE 03",
      category: "비주얼 촬영 및 브랜딩",
      title: "미디어 연출 촬영 콘텐츠 진행 이후 어르신 자녀 신뢰지수 급상승",
      beforeText: "공실 사진 위주, 어둡고 침침한 구형 스마트폰 불투명 촬영, 차가운 분위기",
      afterText: "따뜻한 자연광 기반 어르신 활동 및 종사자 헌신 촬영 진행 후 온라인 신뢰도 대폭 증가",
      afterStat: "신뢰도 급증 브랜드",
      afterStatLabel: "보호자 설문조사 기반",
      summaryList: [
        "밝고 정갈한 청결 위생상태와 전문적 재활 장비 조명 촬영",
        "노노케어 및 주간 활동의 행복하고 생생한 순간 포착",
        "다양한 온라인 마케팅 채널에 상시 활용 가능한 고화질 에셋화",
      ],
    },
  ];

  return (
    <section className="py-24 bg-[#F7F9FC] relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Block with elegant centered configuration */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs uppercase bg-[#0F4FA8]/5 text-[#0F4FA8] font-bold tracking-[0.25em] px-3.5 py-1.5 rounded-full border border-[#0F4FA8]/10 inline-block mb-3">
            SUCCESS CASES
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-[#0A1F44] tracking-tight leading-snug">
            채움과 함께 성장한 실제 성공 사례
          </h2>
          <p className="text-gray-600 text-sm md:text-base mt-4 font-normal leading-relaxed max-w-2xl">
            단순히 조회수가 늘어난 것에 가치를 두지 않습니다. <strong className="text-[#0F4FA8] font-bold">오직 실제 보호자의 입소 문의 증가, 비어 있던 대기순번 점입</strong>이 라온시니어채움 파트너스의 명확한 성과 기준입니다.
          </p>
        </div>

        {/* Dynamic Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cases.map((cs) => (
            <CaseCard
              key={cs.id}
              id={cs.id}
              category={cs.category}
              title={cs.title}
              beforeText={cs.beforeText}
              afterText={cs.afterText}
              afterStat={cs.afterStat}
              afterStatLabel={cs.afterStatLabel}
              summaryList={cs.summaryList}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
