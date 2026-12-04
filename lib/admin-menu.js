export const SERVICE_NAME = "관리자 시스템";

export const adminMenu = [
  { title: "전체 현황", href: "/", icon: "dashboard" },
  {
    title: "배너",
    href: "/banner/mpos",
    icon: "banner",
    children: [
      { title: "MPOS", href: "/banner/mpos" },
      { title: "MPOS 라이트", href: "/banner/mposlight" },
      { title: "투게더 공급사", href: "/banner/supplier" },
      { title: "투게더영수증", href: "/banner/receipt" },
    ],
  },
  {
    title: "팝업",
    href: "/popup/mpos",
    icon: "popup",
    children: [
      { title: "MPOS", href: "/popup/mpos" },
      { title: "MPOS 라이트", href: "/popup/mposlight" },
      { title: "투게더 공급사", href: "/popup/supplier" },
      { title: "투게더영수증", href: "/popup/receipt" },
    ],
  },
  { title: "게시판", href: "/boards", icon: "board" },
  { title: "UI 플레이그라운드", href: "/ui-playground", icon: "playground" },
];
