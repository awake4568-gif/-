import React, { useState } from "react";
import { CheckCircle2, ChevronRight, HelpCircle, Loader2 } from "lucide-react";
import { Consultation } from "../types";

export default function ConsultationForm() {
  const [formData, setFormData] = useState({
    institutionName: "",
    contactName: "",
    phoneNumber: "",
    brief: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Client-side validations
    if (!formData.institutionName.trim()) {
      setErrorMessage("기관명을 입력해주세요.");
      return;
    }
    if (!formData.contactName.trim()) {
      setErrorMessage("담당자명을 입력해주세요.");
      return;
    }
    if (!formData.phoneNumber.trim()) {
      setErrorMessage("연락처를 입력해주세요.");
      return;
    }

    setIsLoading(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/consultations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "상담 접수 중 문제가 발생했습니다.");
      }

      // Success state
      setIsSuccess(true);
      setFormData({
        institutionName: "",
        contactName: "",
        phoneNumber: "",
        brief: "",
      });
    } catch (error: any) {
      setErrorMessage(error.message || "서버 통신 중 장기 오류가 나타났습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="consultation" className="py-24 bg-white relative scroll-mt-10">
      {/* Visual glowing highlights around the container outer */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-50/40 rounded-full filter blur-[150px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="bg-white border border-[#E5ECF5] rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
          
          {/* Form Brief Left Column */}
          <div className="md:col-span-5 bg-gradient-to-br from-[#0A1F44] to-[#0F4FA8] p-8 md:p-10 text-white flex flex-col justify-between">
            <div>
              <span className="text-[10px] bg-white/10 text-[#38B6FF] font-bold tracking-[0.2em] px-3 py-1.5 rounded-full border border-white/10 uppercase inline-block mb-6">
                Consulting Request
              </span>
              <h2 className="text-2xl md:text-3.5xl font-black tracking-tight leading-tight mb-4">
                우리 기관의 강점,<br className="hidden md:inline" />
                제대로 전달되고 있나요?
              </h2>
              <p className="text-blue-100 text-xs md:text-sm leading-relaxed font-light mb-8">
                무료 기관 정밀 진단 분석 리포트를 통해 현재 운영 중이신 홈페이지, 블로그 주소, 네이버 플레이스 순위와 입소 상담 인입 흐름을 냉철하게 분석하여 드립니다.
              </p>
            </div>

            {/* Quick trust checklist */}
            <div className="space-y-4 pt-4 border-t border-white/10 mt-auto">
              <div className="flex gap-2.5 items-center text-xs text-blue-200">
                <CheckCircle2 className="w-4 h-4 text-[#38B6FF]" />
                <span>3영업일 이내 정량적 분석 보고서 증정</span>
              </div>
              <div className="flex gap-2.5 items-center text-xs text-blue-200">
                <CheckCircle2 className="w-4 h-4 text-[#38B6FF]" />
                <span>전문 시니어 컨설턴트 1:1 디렉트 배정</span>
              </div>
            </div>
          </div>

          {/* Form Inputs Right Column */}
          <div className="md:col-span-7 p-8 md:p-10 flex flex-col justify-center">
            {isSuccess ? (
              /* Submission Success State Banner with custom transition */
              <div className="text-center py-10 px-4 animate-fade-in flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 border border-emerald-100 flex items-center justify-center mb-6 shadow-inner animate-pulse">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-xl md:text-2xl font-black text-[#0A1F44] tracking-tight mb-3">
                  문의가 접수되었습니다
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
                  정상적으로 예약 처리가 종료되었습니다. 라온시니어채움 파트너 전담 기술팀이 연락처를 확인하여 유선 연락드리겠습니다.
                </p>
                <div className="flex items-center gap-1.5 mt-8 border border-blue-100 bg-blue-50/50 text-[#0F4FA8] text-xs font-semibold px-4 py-2 rounded-xl">
                  <span>접수 일자: 2026-05-25 (현지 표준 처리)</span>
                </div>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="mt-8 text-xs font-bold text-gray-400 hover:text-[#0F4FA8] underline transition-colors"
                >
                  새로운 상담 신청하기
                </button>
              </div>
            ) : (
              /* Regular Input Form layout */
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="text-lg font-bold text-[#0A1F44] tracking-tight mb-1">
                    무료 기관 분석 진단 신청
                  </h3>
                  <p className="text-xs text-gray-400">
                    전담 기술 컨설팅 팀이 세심히 대조해 작성합니다.
                  </p>
                </div>

                {errorMessage && (
                  <div className="p-3 bg-red-50 border border-red-200 text-xs text-red-600 rounded-xl font-medium">
                    {errorMessage}
                  </div>
                )}

                {/* Institution Name */}
                <div>
                  <label htmlFor="institutionName" className="block text-xs font-bold text-[#0A1F44] mb-1.5 uppercase tracking-wide">
                    기관명 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="institutionName"
                    name="institutionName"
                    value={formData.institutionName}
                    onChange={handleChange}
                    placeholder="예: 다정요양원 양주점, 행복노인복지센터"
                    className="w-full text-sm px-4 py-3 bg-[#F7F9FC] border border-[#E5ECF5] rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D75D8]/30 focus:border-[#1D75D8] transition-all placeholder-gray-400"
                  />
                </div>

                {/* Contact Person Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contactName" className="block text-xs font-bold text-[#0A1F44] mb-1.5 uppercase tracking-wide">
                      담당자명 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="contactName"
                      name="contactName"
                      value={formData.contactName}
                      onChange={handleChange}
                      placeholder="예: 김채움 센터장"
                      className="w-full text-sm px-4 py-3 bg-[#F7F9FC] border border-[#E5ECF5] rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D75D8]/30 focus:border-[#1D75D8] transition-all placeholder-gray-400"
                    />
                  </div>

                  {/* Phone number */}
                  <div>
                    <label htmlFor="phoneNumber" className="block text-xs font-bold text-[#0A1F44] mb-1.5 uppercase tracking-wide">
                      연락처 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="phoneNumber"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      placeholder="예: 010-1234-5678"
                      className="w-full text-sm px-4 py-3 bg-[#F7F9FC] border border-[#E5ECF5] rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D75D8]/30 focus:border-[#1D75D8] transition-all placeholder-gray-400"
                    />
                  </div>
                </div>

                {/* Brief of concerns */}
                <div>
                  <label htmlFor="brief" className="block text-xs font-bold text-[#0A1F44] mb-1.5 uppercase tracking-wide">
                    현재 고민 <span className="text-xs text-gray-400 font-normal">(선택)</span>
                  </label>
                  <textarea
                    id="brief"
                    name="brief"
                    rows={3}
                    value={formData.brief}
                    onChange={handleChange}
                    placeholder="예: 블로그 방문자가 늘지 않습니다, 홈페이지 신규 제작을 기획 중입니다, 네이버 스마트 지도 순위를 최상위권으로 올리고 싶습니다."
                    className="w-full text-sm px-4 py-3 bg-[#F7F9FC] border border-[#E5ECF5] rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D75D8]/30 focus:border-[#1D75D8] transition-all placeholder-gray-400 resize-none"
                  ></textarea>
                </div>

                {/* GDPR Note */}
                <p className="text-[10px] text-gray-400 leading-normal">
                  * 입력하신 정보는 무료 사전 진단 및 연락 목적 외에 어떠한 제3자 전송이나 불법 광고 용도로도 활용되지 않으며, 안전하게 무단 탈취를 예방하여 처리됩니다.
                </p>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 bg-gradient-to-r from-[#0F4FA8] to-[#1D75D8] text-white hover:from-[#0A1F44] hover:to-[#0F4FA8] font-bold rounded-xl text-sm transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-blue-500/10 active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-50 disabled:pointer-events-none"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>신청 접수 처리 중...</span>
                    </>
                  ) : (
                    <>
                      <span>무료 기관 분석 신청하기</span>
                      <ChevronRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
