import React, { useState, useEffect } from "react";
import {
  Search,
  Filter,
  Check,
  Trash2,
  RefreshCw,
  Home,
  Database,
  Users,
  FileText,
  Clock,
  Unlock,
  ChevronsRight,
  Download,
  PhoneCall
} from "lucide-react";
import { Consultation } from "../types";
import Logo from "./Logo";

interface AdminDashboardProps {
  onBackToHome: () => void;
}

export default function AdminDashboard({ onBackToHome }: AdminDashboardProps) {
  // Passcode gate status
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [passcodeError, setPasscodeError] = useState("");

  // CRM DB states
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>("ALL");

  // Fetch from the real Express API
  const fetchConsultations = async () => {
    setIsLoading(true);
    try {
      const resp = await fetch("/api/consultations");
      if (resp.ok) {
        const data = await resp.json();
        setConsultations(data);
      } else {
        console.error("Failed to load consultations from backend");
      }
    } catch (err) {
      console.error("Network error fetching consultations:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchConsultations();
    }
  }, [isAuthenticated]);

  // Handle Passcode Submission
  const handlePasscodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === "1234" || passcode === "admin" || passcode === "chaeum") {
      setIsAuthenticated(true);
      setPasscodeError("");
    } else {
      setPasscodeError("비밀번호가 일치하지 않습니다. (임시번호: 1234)");
    }
  };

  // Update Status via Patch API
  const handleUpdateStatus = async (id: string, newStatus: "신규" | "상담중" | "완료") => {
    try {
      const resp = await fetch(`/api/consultations/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (resp.ok) {
        // Optimistic UI state rewrite
        setConsultations((prev) =>
          prev.map((c) => (c.id === id ? { ...c, status: newStatus } : c))
        );
      } else {
        alert("상태 수정 처리가 정상적으로 완료되지 않았습니다.");
      }
    } catch (err) {
      console.error("Error patching status:", err);
    }
  };

  // Delete Consultation via DELETE API
  const handleDelete = async (id: string) => {
    if (!window.confirm("정말로 해당 신청 데이터를 안전하게 완전 삭제하시겠습니까?")) {
      return;
    }
    try {
      const resp = await fetch(`/api/consultations/${id}`, { method: "DELETE" });
      if (resp.ok) {
        setConsultations((prev) => prev.filter((c) => c.id !== id));
      } else {
        alert("삭제 중 서버 내부 오류가 발생했습니다.");
      }
    } catch (err) {
      console.error("Error deleting consultation:", err);
    }
  };

  // Filter and search computation
  const filteredConsultations = consultations.filter((item) => {
    const matchesQuery =
      item.institutionName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.contactName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.phoneNumber.includes(searchQuery) ||
      item.brief.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      selectedStatusFilter === "ALL" || item.status === selectedStatusFilter;

    return matchesQuery && matchesStatus;
  });

  // KPI calculations
  const totalInquiries = consultations.length;
  const newCount = consultations.filter((c) => c.status === "신규").length;
  const progressCount = consultations.filter((c) => c.status === "상담중").length;
  const completeCount = consultations.filter((c) => c.status === "완료").length;

  const exportCSV = () => {
    // Basic CSV exporter
    const headers = ["접수번호", "기관명", "담당자명", "연락처", "현재고민", "접수상태", "접수시간"];
    const rows = filteredConsultations.map((c) => [
      c.id,
      c.institutionName,
      c.contactName,
      c.phoneNumber,
      `"${c.brief.replace(/"/g, '""')}"`,
      c.status,
      c.createdAt,
    ]);
    const csvContent =
      "data:text/csv;charset=utf-8,\uFEFF" +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `라온시니어채움파트너스_상담접수현황_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Passcode login card if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0A1F44] flex items-center justify-center p-6 relative">
        <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-20">
          <Logo type="horizontal" textColor="light" />
          <button
            onClick={onBackToHome}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-blue-200 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all"
          >
            <Home className="w-3.5 h-3.5" />
            <span>메인 홈페이지로</span>
          </button>
        </div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-blue-500/10 rounded-full filter blur-[80px] pointer-events-none"></div>

        <div className="w-full max-w-md bg-white/10 border border-white/15 rounded-3xl p-8 backdrop-blur-md relative z-10 text-white shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-full bg-blue-500/20 text-[#38B6FF] border border-blue-500/30 flex items-center justify-center mx-auto mb-4">
              <Unlock className="w-6 h-6 animate-pulse" />
            </div>
            <h2 className="text-xl font-bold tracking-tight">
              고객 관리 파트너 대시보드
            </h2>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              본 시스템은 라온시니어채움 파트너 전담 기술팀 및 원장 마케팅 담당자용 보안 CRM 공간입니다.
            </p>
          </div>

          <form onSubmit={handlePasscodeSubmit} className="space-y-4">
            <div>
              <label htmlFor="passcode" className="block text-xs font-bold text-slate-300 mb-2 tracking-wide uppercase">
                관리자 비밀번호 <span className="text-blue-400 font-normal">(데모용: 1234)</span>
              </label>
              <input
                type="password"
                id="passcode"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="비밀번호(1234)를 입력해주십시오"
                className="w-full text-center px-4 py-4 bg-white/5 border border-white/15 rounded-2xl focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[#38B6FF]/40 text-sm tracking-widest placeholder-slate-400 text-white transition-all"
                autoFocus
              />
            </div>

            {passcodeError && (
              <p className="text-xs text-red-400 font-medium text-center bg-red-500/10 border border-red-500/20 py-2 rounded-xl">
                {passcodeError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-4 bg-[#1D75D8] text-white hover:bg-blue-600 font-bold rounded-2xl text-xs transition-all tracking-wider uppercase flex items-center justify-center gap-1.5 shadow-lg shadow-blue-500/10"
            >
              <span>보안 대시보드 잠금해제</span>
              <ChevronsRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-[10px] text-center text-slate-400 mt-6 leading-relaxed">
            * 백엔드(server.ts) Express API와 실시간 동기화되어 영구 제어됩니다.
          </p>
        </div>
      </div>
    );
  }

  // Dashboard Main Render Area
  return (
    <div className="min-h-screen bg-[#F7F9FC] flex flex-col font-sans text-neutral-800">
      
      {/* Upper Global Navigation Bar */}
      <header className="bg-white border-b border-[#E5ECF5] px-6 py-4 sticky top-0 z-30 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-6">
          <Logo type="horizontal" />
          <div className="hidden md:flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-[#0F4FA8] text-xs font-bold rounded-md border border-blue-100">
            <Database className="w-3.5 h-3.5" />
            <span>실시간 보안 DB 활성화</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchConsultations}
            disabled={isLoading}
            className="p-2.5 text-gray-400 hover:text-[#0F4FA8] hover:bg-[#F7F9FC] border border-[#E5ECF5] rounded-xl transition-all disabled:opacity-50"
            title="실시간 데이터 동시 새로고침"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin text-[#0F4FA8]" : ""}`} />
          </button>
          
          <button
            onClick={onBackToHome}
            className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold bg-[#0F4FA8] text-white hover:bg-[#0A1F44] rounded-xl shadow-xs transition-all"
          >
            <Home className="w-3.5 h-3.5" />
            <span>메인 웹사이트로</span>
          </button>
        </div>
      </header>

      {/* Main CRM Body Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8">
        
        {/* KPI Summary Banner */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          
          {/* Card 1 - Total */}
          <div className="bg-white border border-[#E5ECF5] p-5 rounded-2xl flex items-center gap-4 shadow-xs hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0F4FA8] flex items-center justify-center shrink-0 border border-blue-100/40">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <span className="text-gray-400 text-xxs md:text-xs font-semibold block uppercase">
                전체 상담 접수
              </span>
              <span className="text-xl md:text-2xl font-extrabold text-[#0A1F44]">
                {totalInquiries} <span className="text-xs font-medium text-gray-500">건</span>
              </span>
            </div>
          </div>

          {/* Card 2 - New */}
          <div className="bg-white border border-[#E5ECF5] p-5 rounded-2xl flex items-center gap-4 shadow-xs hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center shrink-0 border border-cyan-100/40">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <span className="text-gray-400 text-xxs md:text-xs font-semibold block uppercase">
                새로운 리포트 대기
              </span>
              <span className="text-xl md:text-2xl font-extrabold text-cyan-600">
                {newCount} <span className="text-xs font-medium text-gray-500">건</span>
              </span>
            </div>
          </div>

          {/* Card 3 - Ongoing */}
          <div className="bg-white border border-[#E5ECF5] p-5 rounded-2xl flex items-center gap-4 shadow-xs hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 border border-amber-100/40">
              <Clock className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <span className="text-gray-400 text-xxs md:text-xs font-semibold block uppercase">
                진행중인 정밀 분석
              </span>
              <span className="text-xl md:text-2xl font-extrabold text-amber-600">
                {progressCount} <span className="text-xs font-medium text-gray-500">건</span>
              </span>
            </div>
          </div>

          {/* Card 4 - Finished */}
          <div className="bg-white border border-[#E5ECF5] p-5 rounded-2xl flex items-center gap-4 shadow-xs hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100/40">
              <Check className="w-5 h-5" />
            </div>
            <div>
              <span className="text-gray-400 text-xxs md:text-xs font-semibold block uppercase">
                브랜딩 심사 완료
              </span>
              <span className="text-xl md:text-2xl font-extrabold text-emerald-600">
                {completeCount} <span className="text-xs font-medium text-gray-500">건</span>
              </span>
            </div>
          </div>

        </div>

        {/* Search, Filter & Action controls bar */}
        <div className="bg-white border border-[#E5ECF5] rounded-2xl p-4 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
          
          <div className="flex flex-1 flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="기관명, 담당자, 전화번호, 고민 키워드 검색..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs md:text-sm pl-10 pr-4 py-2.5 bg-[#F7F9FC] border border-[#E5ECF5] rounded-xl focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#1D75D8]"
              />
            </div>

            {/* Status Selector Filter */}
            <div className="relative">
              <select
                value={selectedStatusFilter}
                onChange={(e) => setSelectedStatusFilter(e.target.value)}
                className="text-xs md:text-sm appearance-none pr-10 pl-4 py-2.5 bg-[#F7F9FC] border border-[#E5ECF5] rounded-xl focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#1D75D8] text-gray-600 font-medium"
              >
                <option value="ALL">전체 진행 상태 필터</option>
                <option value="신규">신규 대기목록</option>
                <option value="상담중">상담/분석 진행중</option>
                <option value="완료">분석 컨설팅 완료</option>
              </select>
              <Filter className="absolute right-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Export button */}
          <button
            onClick={exportCSV}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-neutral-100 hover:bg-[#E5ECF5] text-neutral-700 text-xs font-bold rounded-xl border border-[#E5ECF5] transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>CSV 보고서 다운로드</span>
          </button>

        </div>

        {/* Database table list content */}
        <div className="bg-white border border-[#E5ECF5] rounded-2xl overflow-hidden shadow-xs">
          {isLoading ? (
            <div className="py-20 flex flex-col items-center justify-center">
              <RefreshCw className="w-8 h-8 text-[#0F4FA8] animate-spin mb-3" />
              <p className="text-xs text-gray-500 font-medium">데이터를 실시간 불러오고 있습니다...</p>
            </div>
          ) : filteredConsultations.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-[#0A1F44] font-bold text-base mb-2">일치하는 신청 내역이 없습니다</p>
              <p className="text-gray-400 text-xs">검색 조건을 변경하거나, 새로고침을 통해 접수현황을 대조하세요.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F7F9FC] border-b border-[#E5ECF5] text-[10px] md:text-xs font-bold text-gray-500 uppercase tracking-wider">
                    <th className="py-4 px-6 text-center w-12">No</th>
                    <th className="py-4 px-6">장기요양 원명 (기관명)</th>
                    <th className="py-4 px-6">원 관리자 (담당자명)</th>
                    <th className="py-4 px-6">직통 연락처</th>
                    <th className="py-4 px-6">현재 해결할 과제 및 고민</th>
                    <th className="py-4 px-6 text-center w-36">진행 상황 관리</th>
                    <th className="py-4 px-6 text-center w-16">제거</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5ECF5] text-xs md:text-sm">
                  {filteredConsultations.map((c, index) => {
                    return (
                      <tr key={c.id} className="hover:bg-blue-50/10 transition-colors">
                        <td className="py-4 px-6 text-center font-mono text-gray-400 text-xs">
                          {filteredConsultations.length - index}
                        </td>
                        <td className="py-4 px-6 font-semibold text-[#011430]">
                          {c.institutionName}
                        </td>
                        <td className="py-4 px-6 font-medium text-neutral-700">
                          {c.contactName}
                        </td>
                        <td className="py-4 px-6 font-mono text-neutral-600">
                          <a
                            href={`tel:${c.phoneNumber}`}
                            className="inline-flex items-center gap-1 hover:text-[#0F4FA8] underline shrink-0"
                          >
                            <PhoneCall className="w-3 h-3 text-gray-400" />
                            {c.phoneNumber}
                          </a>
                        </td>
                        <td className="py-4 px-6 max-w-xs text-neutral-500 truncate" title={c.brief}>
                          {c.brief || <span className="text-gray-300 italic">미입력</span>}
                        </td>
                        <td className="py-4 px-6 text-center">
                          {/* Rich Status badge toggler */}
                          <div className="inline-block relative">
                            <select
                              value={c.status}
                              onChange={(e) =>
                                handleUpdateStatus(c.id, e.target.value as "신규" | "상담중" | "완료")
                              }
                              className={`text-xxs md:text-xs font-bold px-3 py-1.5 rounded-full border focus:outline-none appearance-none cursor-pointer pr-6 ${
                                c.status === "신규"
                                  ? "bg-cyan-50 text-cyan-700 border-cyan-200"
                                  : c.status === "상담중"
                                  ? "bg-amber-50 text-amber-700 border-amber-200"
                                  : "bg-emerald-50 text-emerald-700 border-emerald-200"
                              }`}
                            >
                              <option value="신규">신규 (New)</option>
                              <option value="상담중">상담중 (In Prep)</option>
                              <option value="완료">완료 (Done)</option>
                            </select>
                            {/* Little indicator light decoration */}
                            <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 scale-75">
                              ▼
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-center">
                          <button
                            onClick={() => handleDelete(c.id)}
                            className="p-1 px-1.5 text-neutral-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                            title="안전 영구제거"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* Admin CRM footer space */}
      <footer className="bg-white border-t border-[#E5ECF5] py-6 text-center text-xs text-gray-400">
        <p>© 2026 (RAON SENIOR CHAEUM PARTNERS) CRM. Powered securely via sandboxed local DB.</p>
      </footer>

    </div>
  );
}
