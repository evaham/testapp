# GitHub Pages 배포 설정 가이드

## 📋 개요
이 프로젝트는 GitHub Pages에 배포되도록 설정되었습니다.
- **정적 내보내기**: Next.js의 `output: export` 사용
- **basePath**: `/testapp` (저장소명 기반)
- **자동 배포**: GitHub Actions를 통한 main 브랜치 푸시 시 자동 배포

---

## 🔧 설정 사항

### 1. next.config.mjs
```javascript
{
  output: 'export',           // 정적 내보내기 활성화
  basePath: '/testapp',       // GitHub Pages 저장소명
  images: {
    unoptimized: true,        // 정적 배포용 이미지 최적화 비활성화
  }
}
```

### 2. GitHub Actions 워크플로 (.github/workflows/deploy.yml)
- **트리거**: main 브랜치 푸시 또는 수동 실행
- **빌드**: npm ci + npm run build
- **배포**: GitHub Pages로 자동 배포
- **결과물**: ./out 디렉토리

---

## 📦 필요한 GitHub 설정

### Pages 설정 확인
1. GitHub 저장소 → Settings → Pages
2. Build and deployment:
   - **Source**: GitHub Actions
   - 워크플로가 자동으로 배포됨

---

## ✅ 호환성 확인 사항

### 정적 배포 호환성
- ✅ App Router (Next.js 13+) 사용
- ✅ 클라이언트/서버 컴포넌트 분리
- ✅ 동적 라우팅 (getStaticPaths 불필요 - 정적 경로만 사용)
- ✅ 로컬 폰트 로드 (public/fonts/PretendardVariable.woff2)
- ✅ 이미지 경로 (unoptimized 모드)
- ✅ Link 컴포넌트 (절대경로 사용)

### 제한 사항
- ❌ 동적 라우팅 (예: `/api/[param]`) - 현재 프로젝트에서 사용 안함
- ❌ Image 최적화 - unoptimized로 대체
- ❌ 서버 사이드 기능 (getServerSideProps, API 라우트) - 현재 프로젝트에서 사용 안함

---

## 🚀 배포 절차

### 로컬 빌드 테스트 (선택사항)
```bash
npm run build
# ./out 디렉토리 생성 확인
```

### GitHub에 푸시
```bash
git add .
git commit -m "feat: Add GitHub Pages deployment setup"
git push origin main
```

### 배포 상태 확인
1. GitHub 저장소 → Actions
2. "Deploy to GitHub Pages" 워크플로 실행 확인
3. 완료 후 자동으로 `https://evaham.github.io/testapp` 에서 접근 가능

---

## 📝 변경 사항 요약

| 파일 | 변경 사항 |
|------|---------|
| `next.config.mjs` | `output: 'export'`, `basePath: '/testapp'`, `images.unoptimized: true` 추가 |
| `.github/workflows/deploy.yml` | GitHub Pages 자동 배포 워크플로 생성 |

---

## 🔍 주요 설정 항목

### basePath 설정
- **목적**: GitHub Pages는 `username.github.io/repository` 구조
- **설정값**: `/testapp` (저장소명)
- **동작**: 모든 Link와 라우팅이 자동으로 basePath 적용

### 이미지 최적화 비활성화
- **이유**: 정적 배포에서는 Next.js 이미지 최적화 불가
- **대체**: `unoptimized: true`로 원본 이미지 그대로 사용
- **영향**: 현재 프로젝트는 대부분 UI 컴포넌트이므로 이미지 사용 최소

---

## ⚠️ 주의사항

1. **npm run build 실행 가능 확인**: 
   - 로컬에서 먼저 테스트 권장
   - GitHub Actions에서 실패 시 워크플로 로그 확인

2. **main 브랜치 보호**:
   - 배포 전 충분한 테스트 권장

3. **배포 시간**:
   - 초기 빌드: 2-5분
   - 이후 증분 빌드: 1-2분

---

## 📚 참고 자료
- [Next.js Static Exports](https://nextjs.org/docs/app/building-your-application/deploying/static-exports)
- [GitHub Pages with Actions](https://github.com/actions/deploy-pages)
- [basePath Documentation](https://nextjs.org/docs/app/api-reference/next-config-js/basePath)
