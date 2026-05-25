export interface Consultation {
  id: string;
  institutionName: string;
  contactName: string;
  phoneNumber: string;
  brief: string;
  status: "신규" | "상담중" | "완료";
  createdAt: string;
}

export type ActiveTab = "home" | "admin";
