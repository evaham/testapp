export const gradeOptions = [
  { value: "vip", label: "VIP" },
  { value: "gold", label: "골드" },
  { value: "normal", label: "일반" },
];

export const statusOptions = [
  { value: "active", label: "활성" },
  { value: "dormant", label: "휴면" },
  { value: "blocked", label: "차단" },
];

export const members = [
  { id: 1, name: "김민수", email: "minsu.kim@example.com", grade: "vip", status: "active", joinedAt: "2024-01-15", orderCount: 42, lastLoginAt: "2025-05-02 09:12", memo: "대량 구매 고객" },
  { id: 2, name: "이서연", email: "seoyeon.lee@example.com", grade: "gold", status: "active", joinedAt: "2024-02-03", orderCount: 18, lastLoginAt: "2025-05-01 18:40", memo: "-" },
  { id: 3, name: "박지훈", email: "jihun.park@example.com", grade: "normal", status: "dormant", joinedAt: "2024-03-22", orderCount: 3, lastLoginAt: "2024-11-20 11:05", memo: "휴면 전환 예정" },
  { id: 4, name: "최유진", email: "yujin.choi@example.com", grade: "gold", status: "active", joinedAt: "2024-04-09", orderCount: 27, lastLoginAt: "2025-04-30 14:22", memo: "-" },
  { id: 5, name: "정하준", email: "hajun.jung@example.com", grade: "normal", status: "blocked", joinedAt: "2024-05-17", orderCount: 0, lastLoginAt: "2024-06-01 08:30", memo: "결제 사기 의심" },
  { id: 6, name: "강수빈", email: "subin.kang@example.com", grade: "vip", status: "active", joinedAt: "2024-06-28", orderCount: 55, lastLoginAt: "2025-05-03 10:01", memo: "VIP 전담 상담" },
  { id: 7, name: "윤도윤", email: "doyun.yoon@example.com", grade: "normal", status: "active", joinedAt: "2024-07-04", orderCount: 8, lastLoginAt: "2025-04-28 20:15", memo: "-" },
  { id: 8, name: "장예린", email: "yerin.jang@example.com", grade: "gold", status: "dormant", joinedAt: "2024-08-12", orderCount: 14, lastLoginAt: "2024-12-07 16:48", memo: "-" },
  { id: 9, name: "임태양", email: "taeyang.lim@example.com", grade: "normal", status: "active", joinedAt: "2024-09-30", orderCount: 5, lastLoginAt: "2025-05-02 07:55", memo: "-" },
  { id: 10, name: "한지우", email: "jiwoo.han@example.com", grade: "vip", status: "active", joinedAt: "2024-10-16", orderCount: 61, lastLoginAt: "2025-05-03 13:37", memo: "신규 혜택 대상" },
  { id: 11, name: "오현우", email: "hyunwoo.oh@example.com", grade: "normal", status: "active", joinedAt: "2024-11-05", orderCount: 2, lastLoginAt: "2025-04-15 12:10", memo: "-" },
  { id: 12, name: "신보라", email: "bora.shin@example.com", grade: "gold", status: "active", joinedAt: "2024-12-01", orderCount: 21, lastLoginAt: "2025-05-01 09:44", memo: "-" },
];

export const gradeLabel = Object.fromEntries(gradeOptions.map((o) => [o.value, o.label]));
export const statusLabel = Object.fromEntries(statusOptions.map((o) => [o.value, o.label]));
