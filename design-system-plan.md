# 공통 디자인 시스템 개발 계획

## 개발 방향

디자인 확정 전에는 Tailwind CSS 유틸리티와 필요한 임의 값을 사용해 화면과 컴포넌트를 먼저 설계하고 UI Playground에서 검증한다. 디자인이 확정되면 반복되는 스타일을 공통 컴포넌트와 디자인 토큰으로 분리한다. 기존 토큰을 일괄 삭제하거나 모든 값을 직접 지정하지 않는다.

## 유지할 환경과 구조

- Next.js App Router, JavaScript 중심 개발 환경, Tailwind CSS, shadcn/ui 및 Base UI.
- `next/font/local`로 로드하는 Pretendard.
- shadcn/ui 호환 색상·반경 토큰, Sonner가 참조하는 색상 변수 및 Base UI 위치 계산용 변수.
- 관리자 화면의 중앙 정렬, 최소 너비 1200px, 최대 너비 1400px, 사이드바 확장 200px·축소 56px, 기존 메뉴와 라우팅.
- 공통 컴포넌트의 props, variant, 동작과 접근성, 19개 섹션의 UI Playground.

## 초기 디자인 참고값

확정된 디자인 명세가 아닌 검증 출발점이다.

| 항목 | 참고값 |
|---|---|
| 글꼴 | Pretendard, 본문 13px, 페이지 제목 16px |
| 높이 | 버튼 28~32px, Input·Select 32px, 테이블 행 최소 32px |
| 형태와 간격 | 반경 2~4px, 콘텐츠 내부 16px, 컴포넌트 간격 8px, 섹션 간격 16~24px |
| 색상 | Primary `#26499D`, 브랜드 보조 `#1570EF` |
| 기타 | 그림자 최소화, PC·노트북용 고밀도 업무 화면 |

기존 변형의 크기를 일괄 제한하지 않는다. 초기 참고값 적용에 따른 시각 변화는 명시적으로 검토하며, 상태별 가독성과 접근성을 우선한다.

## 현재 토큰과 관리 기준

- `app/globals.css`에는 shadcn 시맨틱 색상, `--radius`와 Tailwind 테마 연결이 있다. 실제 컴포넌트는 대부분 직접 팔레트 클래스를 사용하므로 시맨틱 색상 값 변경이 모든 UI에 적용되지는 않는다. `components/ui/sonner.jsx`는 `--popover`, `--popover-foreground`, `--border`, `--radius`를 참조한다.
- `--height-control`, `--height-control-sm`, `--text-body`, `--text-caption`, `--text-title`, `--font-weight-title`, `--shadow-thin`은 기존 사용자 정의 토큰이다. 높이와 글자 크기를 사용하던 공통 컴포넌트는 `h-8`/`h-7`, `text-[13px]/[1.5]`, `text-[12px]/[1.4]`, `text-[16px]/[1.4]` 등으로 전환했다. 토큰 정의는 호환성을 위해 보존하며 별도 `leading-*`와 상태 변형은 각각 확인한다.
- `shadow-thin`은 AlertDialog, Card, Dialog, Dropdown Menu, Popover, Select, Tabs에서 여전히 사용한다. 반복이 많으므로 얇은 그림자 정의를 지금은 유지한다.
- `--height-row`, `--font-weight-body`, `--admin-section-gap`, `--admin-control-gap` 및 추가 상태 색상은 현재 사용 여부와 호환성을 먼저 확인하며 임의로 삭제하지 않는다.
- 레이아웃의 `--admin-*` 크기, 카드의 `--card-spacing`, 달력의 `--cell-size`/`--cell-radius` 및 Base UI의 `--available-height`/`--anchor-width`/`--transform-origin`은 역할이 있으므로 유지한다.
- `rounded-*`는 현재 `--radius`에서 계산된다. 모서리를 변경할 때 계산값을 확인한다. 불필요한 전역 변수와 다단계 연결을 추가하지 않는다.
- 현재 다크 모드는 지원하지 않는다. 이 프로젝트는 PC·노트북용 라이트 모드 전용이며, `dark:` 클래스와 `@custom-variant dark`는 제거했다. `:root`에 `color-scheme: light`를 두어 OS 다크 설정과 무관하게 브라우저 기본 요소도 라이트로 유지한다. Sonner는 `theme="light"`로 고정한다. 다크 모드 구현이 필요해지면 별도 작업으로 다룬다.

## 기존 계획과의 차이

이전 계획은 `:root`의 값만 바꾸면 모든 화면의 스킨이 바뀌도록 새 크기·간격·그림자 토큰을 먼저 추가하는 방식이었다. 현재 UI는 직접 색상 클래스를 사용하므로 전역 색상과 화면 색상이 완전히 연결되어 있지 않다. 또한 이전 계획의 Geist 사용과 Pretendard 도입은 현재 상태와 다르다. 로컬 Pretendard는 이미 적용되어 있다. 새 방향에서는 컴포넌트에서 시각적 수치를 우선 조정하고 확정 후 필요한 반복 패턴을 추출한다.

| 구분 | 주요 사용 위치와 영향 |
|---|---|
| 글자 크기·컨트롤 높이 | `components/ui/`의 Button, Input, Select, Table, Dialog, AlertDialog, Calendar 등과 `components/layout/admin-page-shell.jsx`. 기존 size variant와 별도 행간을 유지한다. |
| 색상과 포커스 | Button·Badge·Checkbox·Radio·Calendar 등의 Primary, 공통 입력과 사이드바의 포커스, 관리자 브랜드와 Playground 링크. 직접 값과 Sonner 시맨틱 변수는 별도로 관리된다. |
| 관리자 레이아웃 | `app/layout.tsx`의 `--admin-min-width`, `--admin-max-width`, `--admin-content-padding`과 `components/ui/sidebar.jsx`의 확장·축소 너비. 메뉴 데이터와 라우팅은 변경하지 않는다. |
| 지역·라이브러리 변수 | Card의 `--card-spacing`, Calendar의 `--cell-size`/`--cell-radius`, Base UI의 위치·크기 변수, Sonner 색상·반경 변수. 컴포넌트 동작을 위한 것이므로 유지한다. |
| 테스트 화면 | `app/ui-playground/page.js` 및 `components/ui-playground/`. Select와 Checkbox의 오류 상태는 선택 여부에 따라 표시된다. |

컴포넌트의 공통 스타일 변경은 이를 사용하는 모든 업무 페이지와 포털에 영향을 준다. `app/banner/`, `app/popup/`, `app/boards/`, `lib/admin-menu.js`의 페이지 구조와 메뉴 데이터는 유지한다.

## 스타일 관리

- `components/ui/`에서 Button, Input, Select, Table, Dialog 등 공통 기본 스타일과 기존 variant를 관리한다. Base UI의 slot, 상태 선택자, 위치 변수, 키보드 조작과 포커스 처리를 보존한다.
- `components/layout/`에서 관리자 공통 셸과 사이드바를 관리하고 업무 고유 스타일은 해당 업무 컴포넌트에서 관리한다.
- 상호작용에 필요한 상태 클래스는 유지한다. 포커스, 활성, hover, disabled, invalid의 우선순위와 명암을 함께 확인한다.
- 같은 공통 UI의 스타일은 재사용하고 과도한 중복을 피한다. 미확정된 패턴을 조기에 전역 토큰으로 만들지 않는다.
- shadcn 컴포넌트 재생성 또는 `--overwrite`는 직접 수정한 컴포넌트를 덮어쓸 수 있으므로 변경 사항을 검토한다.

## 단계별 진행

1. **현재 기준선 확인**: 토큰 사용처와 컴포넌트 variant, 사이드바·라우팅·Playground 상태를 조사한다.
2. **공통 UI 디자인**: 버튼, 폼, 선택 컨트롤, 테이블, 캘린더, 탭, 팝업, 알림 및 카드의 클래스와 사용자 정의 토큰을 검토한다. 기존 기능을 유지하면서 초기 참고값을 시각적으로 검증한다.
3. **업무 화면과 레이아웃**: 관리자 셸, 사이드바, 제목 및 간격을 점검하고 기존 중앙 정렬·최소/최대 너비·메뉴 구조와 라우팅을 유지한다.
4. **UI Playground**: 기존 섹션을 보존하고 기본·hover·focus·active·disabled·invalid 상태와 실제 상호작용을 검증한다. 글꼴, 색상, 대비, 크기, 여백, 테두리 및 긴 콘텐츠를 확인한다.
5. **회귀 검증**: 사이드바 접기와 하위 메뉴, 입력·선택, 테이블과 스크롤, 페이지네이션, 탭·캘린더, AlertDialog의 취소/확인 및 포커스 복귀, 드롭다운과 토스트를 확인한다. lint, 타입 검사, 빌드 결과와 확인하지 못한 항목을 기록한다.
6. **디자인 확정 이후**: 반복 색상·타이포·크기·여백·상태를 사용처와 의미별로 조사한다. 공통 컴포넌트 variant 또는 기존 shadcn 토큰을 우선 재사용하고, 안정적으로 반복되는 의미만 CSS 변수와 Tailwind 테마에 추가한다. 직접값을 단계적으로 교체하며 Playground와 업무 화면의 computed style, 대비, 상호작용을 비교한다. 토큰 이름·값·용도·예시와 변경 절차를 디자인 시스템 문서로 정리한다.

일반 텍스트는 WCAG AA 4.5:1, 필수 비텍스트 표시와 포커스는 3:1을 기준으로 실제 색상 조합을 검토한다. 검증 환경 문제로 확인하지 못한 항목은 완료된 것으로 간주하지 않는다.
