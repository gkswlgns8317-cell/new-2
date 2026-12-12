# 허그닉스 공식 홈페이지 (hugnics.com)

주식회사 허그닉스(HUGNICS)의 공식 웹사이트. 제품은 mmWave 레이더와 와이파이 CSI를 함께 쓰는 비접촉 욕실 낙상감지 기기 허그허그(HUGHUG). 예전 이름 HUG-S100, Hugnics Care Sensor는 쓰지 않기.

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
- 현재 공식 수치: 낙상 검출률 99% (학습에 쓰지 않은 재현 낙상 400번 중 397번, 2026-10 실험실 환경 자체 실측). 레이더만 썼을 때는 88~98%
- 사업자등록번호 411-88-04126, 특허 출원 10-2026-0224877 (2026-11-11, 밀리미터파 레이더 및 WiFi CSI의 특징 융합 기반 비접촉 낙상 감지 시스템 및 방법)
- 사이트 문구는 AI가 쓴 티가 나지 않는 자연스러운 문장으로 쓰기

## 실제로 쓰이는 파일

화면에 나오는 코드는 아래 파일뿐임. 수정할 때는 여기를 고칠 것.

| 파일 | 내용 |
|---|---|
| `index.html` | `<head>` 메타 태그(SEO, 공유 미리보기 이미지, 파비콘), 구글 애널리틱스(G-RHJN3B0EVM) |
| `index.css` | Tailwind 불러오기, Pretendard 글꼴, **디자인 토큰(색, 글꼴)**, 전역 스타일, 첫 화면 애니메이션 |
| `App.tsx` | 페이지 전환(라우팅), 브라우저 탭 제목, 문의 구글폼 링크, 메인 화면 섹션 순서 |
| `components/ui.tsx` | 공통 부품: `Container`(가로 폭), `Button`, `PageHeader`(하위 페이지 제목), `Tabs` |
| `components/LandingComponents.tsx` | 메인 화면: `Navbar`, `Hero`, `Features`, `HowItWorks`, `Recognition`(수상과 선정), `ClosingCta`, `Footer`(대표, 연락처, 사업자등록번호) |
| `components/SubPages.tsx` | 하위 페이지: `SolutionPage`, `ProductPage`, `CompanyPage`, `SupportPage`, `PrivacyPage` |
| `components/Records.tsx` | 특허, 선정, 수상 목록 (메인 화면 "수상과 선정"과 회사 페이지 "특허와 수상" 탭이 같이 씀). 기관 로고는 `public/images/orgs/` |
| `components/Translations.ts` | 메뉴와 메인 화면의 한국어/영어 문구 (`ko`, `en`). 하위 페이지 문구는 `SubPages.tsx` 안에 `en ? '영어' : '한국어'` 형태로 있음 |
| `components/LanguageContext.tsx` | 언어 전환 (`/en/...` 경로면 영어) |
| `vercel.json` | 모든 주소를 `index.html`로 넘겨서 `/company` 같은 하위 주소도 바로 열리게 함 |
| `public/images/` | 사이트에서 쓰는 이미지 (webp로 압축한 것). 새 이미지도 여기에 압축해서 넣기 |
| `public/images/logo.svg` | 로고 (원본: HUGNICS 로고 .ai 파일에서 변환). 어두운 배경용은 `logo-white.svg`. HUG는 주황 #EA6826, NICS는 #231F20 |
| `public/` | 파비콘(`favicon.svg`, `.png`, `.ico`), 공유 미리보기 이미지(`og-image.jpg`), `robots.txt`, `sitemap.xml` |

### 쓰이지 않는 파일 (수정해도 사이트에 반영 안 됨)

`components/Hero.tsx`, `Footer.tsx`, `Features.tsx`, `Navbar.tsx`, `Company.tsx`, `CompanyPage.tsx`, `Contact.tsx`, `DetailModal.tsx`, `Product.tsx`, `ProductPage.tsx`, `Solution.tsx`, `SolutionPage.tsx`, `SupportPage.tsx`, `PrivacyPage.tsx`, `utils/images.ts`, `public/` 바로 아래의 예전 이미지(`radar-bathroom.jpg.png`, `hero-meeting.jpg`, `hardware-*.png`)

예전 버전의 잔재임. 같은 이름의 컴포넌트를 고칠 때 이 파일들을 고치지 않도록 주의.

## 디자인 규칙

- 색은 `index.css`의 `@theme`에 정의된 이름만 사용: `primary`(사이트 주황 #DC5A1E. 로고 주황 #EA6826보다 조금 진해서 흰 글씨가 읽힘), `primary-dark`, `primary-soft`, `ink`(제목, 어두운 영역), `body`(본문), `muted`(보조 문구), `line`(구분선), `mist`(밝은 회색 배경)
- 글꼴은 Pretendard 하나만 사용. 제목은 굵게(extrabold), 자간을 좁게
- 가로 폭은 `Container`로 맞추기 (최대 1200px)
- 버튼은 `ui.tsx`의 `Button`을 쓰기. 버튼 문구는 누르면 일어나는 일을 그대로 쓰기 (예: "도입 문의하기")
- 영문 대문자 라벨, 화살표(→) 붙인 버튼, 의미 없는 01/02 번호 매기기는 쓰지 않기. 번호는 실제 순서가 있는 과정(작동 방식 등)에만
- 움직이는 효과는 첫 화면 제목이 올라오는 것 하나만. 카드마다 hover 효과를 넣지 않기
- 모바일(폭 390px)에서도 확인하기
- Tailwind와 아이콘(lucide-react)은 npm으로 설치되어 빌드에 포함됨. CDN 스크립트를 다시 넣지 않기

## 페이지 경로

- `/` 홈, `/solution`, `/product`, `/company`, `/support`, `/privacy`
- 기술 탭: radar, fusion(신호 융합), ai, data / 회사 탭: team, record(특허와 수상), vision, careers
- 하위 탭은 `/solution/radar`처럼 두 번째 경로로 표현
- 영어는 앞에 `/en` (예: `/en/product`)
- 탭 제목은 `App.tsx`의 `titleMap`에서 관리

## 로컬에서 확인

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 배포 전 빌드 확인
```

## 검색엔진 (SEO)

- `public/sitemap.xml`에 한국어, 영어 페이지 주소가 모두 있음. 페이지나 탭을 새로 만들면 여기에도 추가
- 기본 탭(/solution/radar 등)은 상위 주소(/solution)로 모음. 대표 주소(canonical)는 `App.tsx`에서 같은 규칙으로 바꿈
