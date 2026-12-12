# 허그닉스 공식 홈페이지 (hugnics.com)

주식회사 허그닉스(HUGNICS)의 공식 웹사이트. 제품은 mmWave 레이더 기반 비접촉 낙상감지 기기 HUGHUG.

## 배포 구조 (중요)

- GitHub 저장소 `gkswlgns8317-cell/new-2`의 `main` 브랜치가 Vercel 프로젝트와 연결되어 있음
- `main`에 푸시하면 Vercel이 자동으로 빌드해서 **hugnics.com 실서비스에 바로 반영**됨 (Production 배포)
- `main`이 아닌 브랜치에 푸시하면 Vercel이 미리보기(Preview) 주소를 따로 만들어 줌. 큰 변경은 브랜치에서 먼저 확인하고 `main`에 합칠 것
- hugnics.com으로 접속하면 www.hugnics.com으로 넘어감
- Vercel 빌드 명령은 `vite build`, 결과물은 `dist/`
- `Dockerfile`, `server.js`, `README.md`는 예전 Google Cloud Run 배포용으로 지금은 쓰이지 않음

## 작업 규칙

- 푸시 전에 반드시 `npm install` 후 `npm run build`가 오류 없이 끝나는지 확인
- 문구를 바꿀 때는 한국어와 영어 둘 다 맞춰서 수정
- 사용자가 따로 말하지 않으면 바꾼 내용을 커밋 메시지에 한국어로 짧게 적기
- 회사 정보(대표, 연락처, 사업자등록번호, 주소)나 성능 수치(검출률, 정확도 등)는 사용자가 알려준 값만 쓰고 임의로 만들지 않기
- 현재 공식 수치: 낙상 검출률 99% (2026-12 기준, 실험실 환경)
- 사이트 문구는 AI가 쓴 티가 나지 않는 자연스러운 문장으로 쓰기

## 실제로 쓰이는 파일

화면에 나오는 코드는 아래 파일뿐임. 수정할 때는 여기를 고칠 것.

| 파일 | 내용 |
|---|---|
| `index.html` | `<head>` 메타 태그(SEO, OG 이미지), 구글 애널리틱스(G-RHJN3B0EVM), Tailwind CDN, lucide-react importmap |
| `App.tsx` | 페이지 전환(라우팅), 브라우저 탭 제목, 문의 구글폼 링크 |
| `components/LandingComponents.tsx` | 메인 화면: `Navbar`, `Hero`, `Features`, `Footer`(대표, 연락처, 사업자등록번호) |
| `components/SubPages.tsx` | 하위 페이지: `SolutionPage`, `ProductPage`, `CompanyPage`, `SupportPage`, `PrivacyPage` |
| `components/Translations.ts` | 메인 화면 한국어/영어 문구 (`ko`, `en`) |
| `components/LanguageContext.tsx` | 언어 전환 (`/en/...` 경로면 영어) |
| `index.css` | 전역 스타일 |
| `vercel.json` | 모든 주소를 `index.html`로 넘겨서 `/company` 같은 하위 주소도 바로 열리게 함 |
| `public/` | 이미지, `robots.txt`, `sitemap.xml` (빌드 시 그대로 복사됨) |

### 쓰이지 않는 파일 (수정해도 사이트에 반영 안 됨)

`components/Hero.tsx`, `Footer.tsx`, `Features.tsx`, `Navbar.tsx`, `Company.tsx`, `CompanyPage.tsx`, `Contact.tsx`, `DetailModal.tsx`, `Product.tsx`, `ProductPage.tsx`, `Solution.tsx`, `SolutionPage.tsx`, `SupportPage.tsx`, `PrivacyPage.tsx`, `utils/images.ts`

예전 버전의 잔재임. 같은 이름의 컴포넌트를 고칠 때 이 파일들을 고치지 않도록 주의.

## 페이지 경로

- `/` 홈, `/solution`, `/product`, `/company`, `/support`, `/privacy`
- 하위 탭은 `/solution/radar`처럼 두 번째 경로로 표현
- 영어는 앞에 `/en` (예: `/en/product`)
- 탭 제목은 `App.tsx`의 `titleMap`에서 관리

## 로컬에서 확인

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 배포 전 빌드 확인
```

## 알려진 문제

- `public/sitemap.xml`에 홈 주소 하나만 있음
