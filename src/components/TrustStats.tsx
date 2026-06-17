import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Award, TrendingUp, FileText, CheckCircle } from "lucide-react";

interface StatItemProps {
  label: string;
  targetValue: number;
  suffix: string;
  icon: React.ReactNode;
  duration?: number;
}

function StatItem({ label, targetValue, suffix, icon, duration = 1500 }: StatItemProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Smooth easeOutQuad function for nice decelerating counts
      const easeProgress = progress * (2 - progress);
      setCount(Math.floor(easeProgress * targetValue));

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(targetValue);
      }
    };
    requestAnimationFrame(step);
  }, [targetValue, duration]);

  return (
    <div className="flex flex-col items-center p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm shadow-xl transition-all duration-300 hover:border-blue-400/30 hover:bg-white/10 group">
      {/* Icon frame with smooth hover glow */}
      <div className="p-3 mb-4 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 group-hover:bg-blue-500/20 group-hover:scale-110 transition-all duration-300">
        {icon}
      </div>
      
      {/* Number with soft glow */}
      <div className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-none mb-2">
        <span className="bg-gradient-to-r from-blue-300 via-blue-100 to-white bg-clip-text text-transparent group-hover:drop-shadow-[0_0_8px_rgba(56,182,255,0.4)] transition-all duration-300">
          {targetValue % 1 === 0 ? count : (count / 10).toFixed(1)}
        </span>
        <span className="text-[#38B6FF] ml-1">{suffix}</span>
      </div>

      {/* Label */}
      <p className="text-sm font-medium text-gray-400 text-center tracking-wide mt-2">
        {label}
      </p>
    </div>
  );
}

export default function TrustStats() {
  return (
    <section className="relative py-20 bg-[#0A1F44] overflow-hidden">
      {/* Soft abstract blue glowing background overlays */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[350px] h-[350px] bg-[#1D75D8]/10 rounded-full filter blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#38B6FF]/5 rounded-full filter blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase bg-blue-500/10 text-blue-300 font-semibold tracking-[0.2em] px-3 py-1.5 rounded-full border border-blue-500/20 inline-block mb-3">
            TRUST BY THE NUMBERS
          </span>
          <h2 className="text-2xl md:text-3.5xl font-extrabold text-white tracking-tight leading-snug">
            숫자로 증명하는 압도적인 마케팅 성과
          </h2>
          <p className="text-gray-400 text-sm md:text-base mt-4 font-normal leading-relaxed">
            라온시니어채움 파트너스는 장기요양 시장에 대한 오랜 노하우와 데이터 분석을 바탕으로<br className="hidden sm:inline" />
            단순 대행이 아닌 실제 센터장님들이 체감하는 확실한 원생 충원 및 신뢰도 마케팅 성과를 만들어 냅니다.
          </p>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <StatItem
            label="누적 상담 장기요양기관"
            targetValue={142}
            suffix="+"
            icon={<Award className="w-6 h-6" />}
          />
          <StatItem
            label="평균 온·오프라인 문의 증가"
            targetValue={35} // Target computed as 3.5 (so 35/10)
            suffix="배"
            icon={<TrendingUp className="w-6 h-6" />}
          />
          <StatItem
            label="누적 제작 신뢰 콘텐츠수"
            targetValue={850}
            suffix="+"
            icon={<FileText className="w-6 h-6" />}
          />
          <StatItem
            label="고객 장기 유지율"
            targetValue={91}
            suffix="%"
            icon={<CheckCircle className="w-6 h-6" />}
          />
        </div>
      </div>
    </section>
  );
}
