import React from 'react';

// 특허, 선정, 수상 기록. 메인 화면과 회사 페이지(특허와 수상 탭)에서 같이 씁니다.
// 명칭은 공식 표기 그대로 씁니다. 새 기록은 맨 앞에 추가하고, 로고는 public/images/orgs/ 에 넣습니다.

type Text = { ko: string; en: string };
export type RecordItem = {
  title: Text;   // 사업, 대회 이름
  result: Text;  // 선정, 대상, 최우수상 등
  org: Text;     // 주최, 주관 기관
  year: string;
  logo?: string; // 기관 CI
};

export const PATENTS: { title: Text; no: string; date: Text }[] = [
  {
    title: {
      ko: '밀리미터파 레이더 및 WiFi CSI의 특징 융합 기반 비접촉 낙상 감지 시스템 및 방법',
      en: 'Contactless fall detection system and method based on feature fusion of mmWave radar and WiFi CSI',
    },
    no: '10-2026-0224877',
    date: { ko: '2026년 11월 11일 출원', en: 'Filed 11 Nov 2026' },
  },
];

const GSIC: Text = { ko: '경기도사회적경제원', en: 'Gyeonggi Social Economy Center' };

export const AWARDS: RecordItem[] = [
  {
    title: { ko: '별별상상 스타트업챌린지', en: 'Byeolbyeol Sangsang Startup Challenge' },
    result: { ko: '최우수상', en: 'First Prize' },
    org: { ko: '국립한국교통대학교', en: 'Korea National University of Transportation' },
    year: '2026', logo: '/images/orgs/ut.png',
  },
  {
    title: { ko: 'SDGs 소셜벤처 챔피언십', en: 'SDGs Social Venture Championship' },
    result: { ko: '동상', en: 'Bronze Prize' },
    org: { ko: '한국지속가능소셜벤처협회', en: 'Korea SDGs & Social Venture Association' },
    year: '2026', logo: '/images/orgs/ssva.jpg',
  },
  {
    title: { ko: '사회적경제 성장패키지 임팩트 쇼케이스', en: 'Social Economy Growth Package Impact Showcase' },
    result: { ko: '최우수상', en: 'First Prize' },
    org: GSIC,
    year: '2026', logo: '/images/orgs/gsic.png',
  },
  {
    title: { ko: '의성 로컬 아이디어톤: 시니어 돌봄', en: 'Uiseong Local Ideathon: Senior Care' },
    result: { ko: '대상', en: 'Grand Prize' },
    org: { ko: '사회적협동조합 멘토리', en: 'menTory Social Cooperative' },
    year: '2026', logo: '/images/orgs/mentory.png',
  },
];

export const SELECTIONS: RecordItem[] = [
  {
    title: { ko: '모두의 창업 프로젝트', en: 'Startup for All Project' },
    result: { ko: '선정', en: 'Selected' },
    org: { ko: '중소벤처기업부', en: 'Ministry of SMEs and Startups' },
    year: '2026', logo: '/images/orgs/mss.svg',
  },
  {
    title: { ko: 'HUG UP: 청년이 만드는 부산의 새로운 업(業)', en: 'HUG UP: New Ventures by Young People in Busan' },
    result: { ko: '최종 선정', en: 'Selected' },
    org: { ko: '주택도시보증공사', en: 'Korea Housing & Urban Guarantee Corporation' },
    year: '2026', logo: '/images/orgs/hug.png',
  },
  {
    title: { ko: '4대 과학기술원 창업리그 GRAVITY 2026', en: 'GRAVITY 2026, Startup League of Four Science and Technology Institutes' },
    result: { ko: '선정', en: 'Selected' },
    org: { ko: 'KAIST, GIST, DGIST, UNIST', en: 'KAIST, GIST, DGIST, UNIST' },
    year: '2026',
  },
  {
    title: { ko: '동국대학교 BMC 창업보육센터', en: 'Dongguk University BMC Business Incubation Center' },
    result: { ko: '입주 기업 선정', en: 'Resident company' },
    org: { ko: '동국대학교 산학협력단', en: 'Dongguk University Industry-Academic Cooperation Foundation' },
    year: '2026', logo: '/images/orgs/dongguk.png',
  },
  {
    title: { ko: '사회적경제 성장패키지 예비트랙 청년 새로:온 창업동아리', en: 'Social Economy Growth Package, Pre-startup Track (Saero:On Youth Startup Club)' },
    result: { ko: '선정', en: 'Selected' },
    org: GSIC,
    year: '2026', logo: '/images/orgs/gsic.png',
  },
];

// 기관 로고 한 칸
export const OrgLogo: React.FC<{ item: RecordItem; en: boolean }> = ({ item, en }) => (
  <div className="flex h-16 items-center">
    {item.logo ? (
      <img src={item.logo} alt={en ? item.org.en : item.org.ko} loading="lazy" className="max-h-10 max-w-[150px] object-contain object-left" />
    ) : (
      <span className="text-[15px] font-bold text-muted">{en ? item.org.en : item.org.ko}</span>
    )}
  </div>
);

// 선정, 수상 목록 (회사 페이지용, 자세히)
export const RecordList: React.FC<{ items: RecordItem[]; en: boolean }> = ({ items, en }) => (
  <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((r) => (
      <li key={r.title.ko} className="border-t border-line pt-5">
        <OrgLogo item={r} en={en} />
        <p className="mt-4 text-[14px] font-semibold text-primary">{en ? r.result.en : r.result.ko}</p>
        <h3 className="mt-1 text-[18px] font-bold leading-snug">{en ? r.title.en : r.title.ko}</h3>
        <p className="mt-1 text-[14.5px] text-muted">{en ? r.org.en : r.org.ko}, {r.year}</p>
      </li>
    ))}
  </ul>
);
