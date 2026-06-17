import React from "react";
import { BookOpen, Camera, Globe, PhoneCall, Award } from "lucide-react";

interface ServiceProps {
  key?: any;
  num: string;
  title: string;
  desc: string;
  bullets: string[];
  icon: React.ReactNode;
  imageUrl: string;
}

function ServiceCard({ num, title, desc, bullets, icon, imageUrl }: ServiceProps) {
  return (
    <div className="bg-white border border-[#E5ECF5] rounded-3xl p-8 relative shadow-sm hover:shadow-xl hover:border-blue-400/40 transition-all duration-300 flex flex-col justify-between group overflow-hidden">
      {/* Decorative colored glow on hover */}
      <div className="absolute top-0 left-0 w-2 h-0 bg-[#1D75D8] group-hover:h-full transition-all duration-300"></div>

      <div>
        <div className="flex items-center justify-between mb-6">
          {/* Service number code */}
          <span className="text-xs font-bold font-mono text-[#1D75D8] bg-blue-50/50 px-3 py-1 rounded-full border border-blue-100/30">
            {num}
          </span>
          {/* Icon */}
          <div className="p-3 bg-blue-50 text-[#0F4FA8] rounded-2xl group-hover:bg-[#0F4FA8] group-hover:text-white transition-all duration-300">
            {icon}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-black text-[#0A1F44] tracking-tight mb-2.5">
          {title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed mb-5">
          {desc}
        </p>

        {/* Uniform Aspect-Ratio Sample Image */}
        <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden mb-6 border border-[#E5ECF5] bg-gray-50">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
          {/* Subtle elegant hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
        </div>
      </div>

      {/* Bullet Items */}
      <div className="border-t border-[#E5ECF5] pt-5 mt-auto">
        <ul className="space-y-2.5">
          {bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-2.5 text-xs text-[#0A1F44]/80">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38B6FF] mt-1.5 shrink-0"></span>
              <span className="leading-snug">{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function CoreServices() {
  const servicesData: ServiceProps[] = [
    {
      num: "SERVICE 01",
      title: "정교한 블로그 운영 관리",
      desc: "지엽 지역 기반 검색 노출과 자녀들의 신뢰 획득을 한 번에 설계하는 브랜드 밀착 블로그 채널을 대행합니다.",
      bullets: [
        "지역 키워드 노출 세팅 (OO구 요양원, OO동 주간보호)",
        "공단 평가 지침 및 신뢰 프로세스 가시화 콘텐츠",
        "보호자의 감정적 장벽을 허무는 휴머니즘 소통",
      ],
      icon: <BookOpen className="w-6 h-6" />,
      imageUrl: "/src/assets/images/service_blog_naver_1779707864363.png",
    },
    {
      num: "SERVICE 02",
      title: "기관 촬영 및 미디어 제작",
      desc: "어둡고 침침한 구형 스마트폰 사진을 벗어납니다. 밝고, 깨끗하며 신뢰할 수 있는 시설 전문 인물 및 공간 연출 촬영을 진행합니다.",
      bullets: [
        "전문 사진 작가의 감성 공간 및 활동 촬영",
        "인터뷰, 어르신 프로그램 진행 현역 숏폼 및 하이라이트 영상",
        "시설의 투명한 청결 상태와 프리미엄 급 내부 촬영",
      ],
      icon: <Camera className="w-6 h-6" />,
      imageUrl: "/src/assets/images/service_film_real_1779707885100.png",
    },
    {
      num: "SERVICE 03",
      title: "프리미엄 홈페이지 제작",
      desc: "다양한 디바이스에 완벽히 호환되며, 어르신을 모시는 따스한 철학과 실시간 상담이 부드럽게 이뤄지는 원스톱 웹사이트를 빌딩합니다.",
      bullets: [
        "모바일 최적화 반응형 프리미엄 인터페이스",
        "입소 안내, 대기자 신청 및 실시간 유도 버튼 설계",
        "가시성 높은 가독형 시니어 친화적 타이포그래피 탑재",
      ],
      icon: <Globe className="w-6 h-6" />,
      imageUrl: "/src/assets/images/service_website_1779682694095.png",
    },
    {
      num: "SERVICE 04",
      title: "입소문의 극대화 솔루션",
      desc: "단순 트래픽에서 멈추지 않고, 상담 문의 링크, 카카오톡 실시간 상담, 그리고 네이버 예약을 이용해 유입을 예약 완성으로 승화합니다.",
      bullets: [
        "네이버 스마트플레이스 위치 최적화 및 허가 등록",
        "전화 콜 카운트 증설 및 문의 동선 트래킹 장치",
        "카카오 채널 연결 최적화 및 24시간 간이 응대 시나리오",
      ],
      icon: <PhoneCall className="w-6 h-6" />,
      imageUrl: "/src/assets/images/service_inquiry_conv_1779682715292.png",
    },
    {
      num: "SERVICE 05",
      title: "시니어 기관 브랜딩 컨설팅",
      desc: "타 기관과의 심한 난립 출혈 경쟁에서 독보적인 시그니처 정체성을 도출해 내 원의 고유 프리미엄 브랜딩 아이덴티티를 확립시킵니다.",
      bullets: [
        "보완이 절실한 원의 특장점 패키징 전략 (예: 프리미엄 재활 특수 원)",
        "신설 개원 예정지 인근 수요 분석과 마케팅 로드맵 공급",
        "온라인 인프라 총괄 진단 및 개선 레포트 제공",
      ],
      icon: <Award className="w-6 h-6" />,
      imageUrl: "/src/assets/images/service_branding_consult_1779682740641.png",
    },
  ];

  return (
    <section id="core-services" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Title with Subtitle */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase bg-[#38B6FF]/10 text-[#0F4FA8] font-bold tracking-[0.25em] px-3.5 py-1.5 rounded-full inline-block mb-3 border border-blue-200">
            OUR CORE VALUE
          </span>
          <h2 className="text-3xl md:text-4.5xl font-black text-[#0A1F44] tracking-tight leading-snug">
            5가지 핵심 서비스로 장기요양기관의 빈틈을 채웁니다.
          </h2>
          <p className="text-gray-600 text-sm md:text-base mt-4 leading-relaxed">
            단기성 광고 상품의 단순 판매가 아닙니다. 장기요양 전문 대행팀의 협력으로<br className="hidden sm:inline" />
            기본적인 네이버 검색 노출부터 사진 미디어 촬영, 세련된 웹 구축까지 종합 성장을 책임집니다.
          </p>
        </div>

        {/* Multi-column layout structure with asymmetrical elements to feel premium */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((svc, idx) => (
            <ServiceCard
              key={idx}
              num={svc.num}
              title={svc.title}
              desc={svc.desc}
              bullets={svc.bullets}
              icon={svc.icon}
              imageUrl={svc.imageUrl}
            />
          ))}

          {/* Eye-catching premium CTA Block placed neatly in the 6th grid spot */}
          <div className="bg-gradient-to-br from-[#0A1F44] via-[#0F4FA8] to-[#1D75D8] rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between text-white shadow-xl min-h-[350px] lg:min-h-[auto] hover:shadow-2xl hover:scale-[1.01] transition-all duration-300">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full filter blur-2xl pointer-events-none"></div>
            <div className="absolute -bottom-10 -left-10 w-44 h-44 bg-[#38B6FF]/20 rounded-full filter blur-3xl pointer-events-none"></div>

            <div>
              <span className="text-[10px] font-bold tracking-widest bg-white/10 px-3 py-1 rounded-full border border-white/20 inline-block mb-6 uppercase">
                Free Evaluation Offer
              </span>
              <h3 className="text-2xl font-black tracking-tight leading-snug mb-3">
                현재 운영 중이신 장기요양기관의 마케팅 경쟁력을 알고 계신가요?
              </h3>
              <p className="text-blue-100 text-sm leading-relaxed font-light mb-6">
                현재 장기요양 기관들이 겪는 블로그 운영 지수 저하, 가독성 나쁜 구형 웹사이트, 지도 검색 부재를 라온시니어채움 파트너스가 분석해 드립니다.
              </p>
            </div>

            <a
              href="#consultation"
              className="inline-flex items-center justify-center gap-2 w-full py-4 px-6 bg-white text-[#0F4FA8] font-bold rounded-2xl text-sm transition-all duration-300 hover:bg-neutral-50 shadow-md hover:shadow-white/10"
            >
              무료 진단 분석 리포트 받아보기
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
