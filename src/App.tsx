import React, { useState, useEffect } from "react";
import {
  Heart,
  Sparkles,
  ArrowRight,
  Shield,
  MessageSquare,
  Lock,
  PhoneCall,
  Mail,
  MapPin,
  CheckCircle2,
  Calendar,
  AlertCircle,
  Menu,
  X
} from "lucide-react";

import Logo from "./components/Logo";
import TrustStats from "./components/TrustStats";
import WhyDifferent from "./components/WhyDifferent";
import CoreServices from "./components/CoreServices";
import CaseStudies from "./components/CaseStudies";
import TrustMessage from "./components/TrustMessage";
import Testimonials from "./components/Testimonials";
import IndustryUnderstanding from "./components/IndustryUnderstanding";
import ConsultationForm from "./components/ConsultationForm";
import AdminDashboard from "./components/AdminDashboard";

export default function App() {
  const [activeTab, setActiveTab] = useState<"home" | "admin">("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hash route listener to allow bookmarking /#admin directly
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === "#admin") {
        setActiveTab("admin");
      } else {
        setActiveTab("home");
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    // Initial check
    if (window.location.hash === "#admin") {
      setActiveTab("admin");
    }

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const navigateTo = (tab: "home" | "admin") => {
    setActiveTab(tab);
    if (tab === "admin") {
      window.location.hash = "admin";
    } else {
      window.location.hash = "";
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  if (activeTab === "admin") {
    return <AdminDashboard onBackToHome={() => navigateTo("home")} />;
  }

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-neutral-800 font-sans selection:bg-blue-100 selection:text-[#0F4FA8] scroll-smooth">
      
      {/* 🚀 STICKY HEADER NAVIGATION */}
      <nav id="header-nav" className="bg-white/95 border-b border-[#E5ECF5] sticky top-0 z-40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Brand Logo Lockup */}
          <a href="#" className="hover:opacity-90 transition-opacity">
            <Logo type="horizontal" />
          </a>

          {/* Center Links (Smooth Scroll Anchor Navigation) */}
          <div className="hidden lg:flex items-center gap-8">
            <a href="#why-different" className="text-lg font-semibold text-gray-600 hover:text-[#0F4FA8] transition-colors">
              차별성
            </a>
            <a href="#core-services" className="text-[#0F4FA8] font-bold text-lg hover:text-[#0F4FA8] transition-colors">
              핵심 서비스
            </a>
            <a href="#case-studies" className="text-lg font-semibold text-gray-600 hover:text-[#0F4FA8] transition-colors">
              성공 사례
            </a>
            <a href="#industry-fit" className="text-lg font-semibold text-gray-600 hover:text-[#0F4FA8] transition-colors">
              요양업 이해도
            </a>
          </div>

          {/* Right Action Trigger Buttons */}
          <div className="flex items-center gap-3">
            {/* Kakao Consulting simulation link (Professional) */}
            <a
              href="https://pf.kakao.com"
              target="_blank"
              referrerPolicy="no-referrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#F7EB1E]/15 hover:bg-[#F7EB1E]/25 text-[#3C1E1E] text-xs font-bold rounded-xl border border-[#F7EB1E]/20 transition-all"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#3C1E1E]" />
              <span>카카오 비대면 상담</span>
            </a>

            {/* Main Action CTAs Button */}
            <a
              href="#consultation"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-gradient-to-r from-[#0F4FA8] to-[#1D75D8] text-white hover:from-[#0A1F44] hover:to-[#0F4FA8] text-xs font-bold rounded-xl shadow-xs hover:shadow-md transition-all duration-300"
            >
              <span>무료 진단 리포트 신청하기</span>
              <ArrowRight className="w-3 h-3" />
            </a>

            {/* Mobile Hamburger Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-gray-600 hover:text-[#0F4FA8] hover:bg-gray-100 rounded-xl transition-all"
              aria-label="메뉴 토글"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 animate-pulse" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

        </div>

        {/* Elegant Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E5ECF5] bg-white divide-y divide-[#E5ECF5] shadow-lg animate-fadeIn">
            <div className="px-6 py-4 flex flex-col gap-4">
              <a
                href="#why-different"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-gray-600 hover:text-[#0F4FA8] transition-colors py-1"
              >
                차별성
              </a>
              <a
                href="#core-services"
                onClick={() => setMobileMenuOpen(false)}
                className="text-[#0F4FA8] font-bold text-base hover:text-[#0F4FA8] transition-colors py-1"
              >
                핵심 서비스
              </a>
              <a
                href="#case-studies"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-gray-600 hover:text-[#0F4FA8] transition-colors py-1"
              >
                성공 사례
              </a>
              <a
                href="#industry-fit"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-gray-600 hover:text-[#0F4FA8] transition-colors py-1"
              >
                요양업 이해도
              </a>
            </div>
            <div className="px-6 py-4 flex flex-col gap-3">
              <a
                href="https://pf.kakao.com"
                target="_blank"
                referrerPolicy="no-referrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 px-4 py-3 bg-[#F7EB1E]/15 hover:bg-[#F7EB1E]/25 text-[#3C1E1E] text-sm font-bold rounded-xl border border-[#F7EB1E]/20 transition-all"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#3C1E1E]" />
                <span>카카오 비대면 상담</span>
              </a>
              <a
                href="#consultation"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 px-5 py-3 bg-gradient-to-r from-[#0F4FA8] to-[#1D75D8] text-white hover:from-[#0A1F44] hover:to-[#0F4FA8] text-sm font-bold rounded-xl transition-all"
              >
                <span>무료 진단 리포트 신청하기</span>
                <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* 🌟 SECTION 1 — HERO SECTION */}
      <header className="relative py-20 lg:py-28 bg-[#F7F9FC] border-b border-[#E5ECF5] overflow-hidden">
        
        {/* Soft floating background abstract graphic designs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-[#0F4FA8]/5 rounded-full filter blur-[130px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10 items-center">
          
          {/* Left Block — Headline, Copy and Actions with Bold Typography Theme */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Theme design premium consulting badge */}
            <div className="inline-flex items-center px-4 py-1.5 bg-[#0F4FA8]/5 border border-[#0F4FA8]/10 rounded-full">
              <span className="text-xs font-bold text-[#0F4FA8] tracking-widest uppercase">PREMIUM CONSULTING FOR SENIORS</span>
            </div>

            {/* Bold Typography theme headline */}
            <h1 className="text-4xl md:text-5xl lg:text-[52px] font-black leading-[1.1] tracking-tight text-[#0A1F44]">
              센터 운영의 빈틈,<br/>
              <span className="text-[#0F4FA8]">라온시니어채움</span>이<br/>
              함께 채웁니다.
            </h1>

            {/* Context Narrative */}
            <p className="text-lg text-[#0A1F44]/60 leading-relaxed max-w-md font-medium">
              장기요양기관 전문 마케팅 · 브랜딩 · 상담전환 솔루션. <br/>
              좋은 기관이 보호자에게 제대로 닿을 수 있도록.
            </p>

            {/* Primary Action Buttons corresponding to free diagnostic requests */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <a
                href="#consultation"
                className="px-8 py-4 bg-[#0A1F44] text-white rounded-2xl font-bold hover:bg-[#0A1F44]/90 text-sm tracking-wide text-center transition-all duration-200"
              >
                무료 기관 분석 받기
              </a>
              <a
                href="#case-studies"
                className="px-8 py-4 bg-white border border-[#E5ECF5] text-[#0A1F44] rounded-2xl font-bold hover:bg-[#F7F9FC] text-sm tracking-wide text-center transition-all duration-200 shadow-sm"
              >
                실제 사례 보기
              </a>
            </div>

          </div>

          {/* Right Block — Premium Dark CRM Live Database snapshot representing the dashboard */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex justify-center">
            
            <div className="w-full max-w-md bg-[#0A1F44] p-8 rounded-3xl shadow-2xl border border-white/10 flex flex-col text-left">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-white text-base font-bold tracking-tight">상담 현황 (Live Database)</h2>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-green-400 font-extrabold uppercase animate-pulse">● Live Tracking</span>
                  <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse shadow-lg shadow-green-500/50"></div>
                </div>
              </div>

              <div className="space-y-4 flex-1">
                {/* CRM ROW 1 */}
                <div className="bg-white/5 border border-white/10 p-4.5 rounded-xl hover:bg-white/10 transition-all cursor-default">
                  <div className="flex justify-between items-start mb-1.5">
                    <div className="text-white text-[13px] font-bold">행복한 노인요양센터</div>
                    <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 text-[9px] font-black uppercase rounded tracking-wider">신규 접수</span>
                  </div>
                  <div className="text-white/50 text-[11px] mb-2.5 font-medium">담당자: 김현수 원장님</div>
                  <div className="flex items-center justify-between text-[10px] font-bold">
                    <span className="text-white/40">방금 전</span>
                    <span className="text-[#38B6FF]">분석 리포트 요청</span>
                  </div>
                </div>

                {/* CRM ROW 2 */}
                <div className="bg-white/5 border border-white/10 p-4.5 rounded-xl hover:bg-white/10 transition-all cursor-default">
                  <div className="flex justify-between items-start mb-1.5">
                    <div className="text-white text-[13px] font-bold">사랑채 주야간보호센터</div>
                    <span className="px-2 py-0.5 bg-orange-500/20 text-orange-400 text-[9px] font-black uppercase rounded tracking-wider">상담중</span>
                  </div>
                  <div className="text-white/50 text-[11px] mb-2.5 font-medium">담당자: 박지혜 팀장</div>
                  <div className="flex items-center justify-between text-[10px] font-bold">
                    <span className="text-white/40">12분 전</span>
                    <span className="text-[#38B6FF]">블로그 마케팅 전환</span>
                  </div>
                </div>

                {/* CRM ROW 3 */}
                <div className="bg-white/5 border border-white/10 p-4.5 rounded-xl opacity-60">
                  <div className="flex justify-between items-start mb-1.5">
                    <div className="text-white text-[13px] font-bold">참조은 실버홈</div>
                    <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-[9px] font-black uppercase rounded tracking-wider">완료</span>
                  </div>
                  <div className="text-white/50 text-[11px] mb-2.5 font-medium">담당자: 이정민 대표</div>
                  <div className="flex items-center justify-between text-[10px] font-bold">
                    <span className="text-white/40">1시간 전</span>
                    <span className="text-[#38B6FF]">홈페이지 패키지 계약</span>
                  </div>
                </div>
              </div>

              {/* CRM Live notice alert */}
              <div className="mt-6 p-4 bg-gradient-to-br from-[#1D75D8] to-[#0F4FA8] rounded-2xl">
                <h3 className="text-white text-xs font-bold mb-1">관리자 전용 알림</h3>
                <p className="text-white/70 text-[10px] leading-relaxed">
                  오늘 총 12건의 새로운 상담 요청이 접수되었습니다. <br/>하단 무료 상담 신청 완료 데이터도 이곳에 바인딩됩니다.
                </p>
              </div>
            </div>

          </div>

        </div>
      </header>

      {/* 📊 SECTION 2 — TRUST STATISTICS */}
      <TrustStats />

      {/* 🤔 SECTION 3 — WHY DIFFERENT */}
      <div id="why-different" className="scroll-mt-20">
        <WhyDifferent />
      </div>

      {/* 💼 SECTION 4 — CORE SERVICES */}
      <div id="core-services" className="scroll-mt-20">
        <CoreServices />
      </div>

      {/* 🏆 SECTION 5 — REAL CASE STUDIES */}
      <div id="case-studies" className="scroll-mt-20">
        <CaseStudies />
      </div>

      {/* 🤝 SECTION 6 — TRUST MESSAGE SECTION */}
      <TrustMessage />

      {/* 💬 SECTION 7 — TESTIMONIALS */}
      <Testimonials />

      {/* 🎯 SECTION 8 — INDUSTRY UNDERSTANDING */}
      <div id="industry-fit" className="scroll-mt-20">
        <IndustryUnderstanding />
      </div>

      {/* 📝 SECTION 9 — CONSULTATION FORM */}
      <ConsultationForm />

      {/* 📌 FOOTER */}
      <footer className="bg-[#0A1F44] text-white py-16 px-6 relative z-10 border-t border-white/5 overflow-hidden">
        
        {/* Soft abstract dark background elements */}
        <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-blue-600/5 rounded-full filter blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-start border-b border-white/10 pb-12">
          
          {/* Logo & Slogan Column */}
          <div className="md:col-span-4 space-y-4">
            <Logo type="horizontal" textColor="light" />
            <p className="text-sm font-light text-blue-100/70 max-w-sm leading-relaxed">
              장기요양기관(요양원, 주야간보호, 데이케어)의 세련된 브랜딩 확보 및 
              수급자 자녀들의 온라인 입소 문의 신뢰 연결점 1등급 최적화 솔루션.
            </p>
          </div>

          {/* Quick Info Contact columns */}
          <div className="md:col-span-5 space-y-3">
            <h4 className="text-xs font-bold tracking-widest text-slate-300 uppercase pb-2 border-b border-white/5">
              INSTITUTION COMPANY INFO
            </h4>
            <div className="space-y-2.5 text-xs text-blue-100/70">
              <div className="flex gap-2 items-center">
                <MapPin className="w-3.5 h-3.5 text-[#38B6FF] shrink-0" />
                <span>주소 : 경기도 동탄첨단산업1로27 금강펜테리움ix타워 A-1301</span>
              </div>
              <div className="flex gap-2 items-center">
                <PhoneCall className="w-3.5 h-3.5 text-[#38B6FF] shrink-0" />
                <span>직통문의전화 : 1533-2094(가맹 컨설팅 전담)</span>
              </div>
              <div className="flex gap-2 items-center">
                <Mail className="w-3.5 h-3.5 text-[#38B6FF] shrink-0" />
                <span>이메일 : awake4568@gmail.com</span>
              </div>
              <div className="flex gap-2 items-center">
                <span className="text-[#38B6FF] font-semibold">사업자등록번호 :</span>
                <span>576-54-00650</span>
              </div>
            </div>
          </div>

          {/* Fast Link and Social column */}
          <div className="md:col-span-3 space-y-4 md:text-right">
            <h4 className="text-xs font-bold tracking-widest text-slate-300 uppercase pb-2 border-b border-white/5">
              FAST CONTACTS
            </h4>
            <div className="flex flex-col gap-2 md:items-end">
              <a
                href="https://pf.kakao.com"
                target="_blank"
                referrerPolicy="no-referrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-[#F7EB1E] text-[#3C1E1E] rounded-xl hover:bg-[#F7EB1E]/90 transition-all shadow-sm"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#3C1E1E]" />
                <span>카카오 원클릭 채널 추가</span>
              </a>
              
              <button
                onClick={() => navigateTo("admin")}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-blue-300 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl transition-all"
              >
                <Lock className="w-3 h-3 text-blue-300" />
                <span>파트너 전용 CRM 대시보드</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom standard copyright line */}
        <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 라온시니어채움 파트너스 (RAON SENIOR CHAEUM PARTNERS) All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">이용약관</a>
            <span>|</span>
            <a href="#" className="hover:text-white transition-colors font-bold">개인정보처리방침</a>
          </div>
        </div>

      </footer>

    </div>
  );
}
