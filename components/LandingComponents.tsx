import React, { useState, useEffect, memo } from 'react';
import { Menu, X, ChevronDown, EyeOff, ScanLine, Droplets, Bell } from 'lucide-react';
import { useTranslation } from './LanguageContext';
import { Container, Button } from './ui';
import { SELECTIONS, AWARDS, OrgLogo } from './Records';

type NavigateFn = (page: string, tab?: string) => void;

// --- 상단 메뉴 ---
export const Navbar: React.FC<{ onOpenContact: () => void; onNavigate: NavigateFn }> = memo(({ onOpenContact, onNavigate }) => {
  const { locale, t, setLocale } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const en = locale === 'en';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const navItems = [
    {
      name: t.nav.solution, id: 'solution', items: [
        { name: en ? 'mmWave radar' : 'mmWave 레이더', id: 'radar' },
        { name: en ? 'Signal fusion' : '신호 융합', id: 'fusion' },
        { name: en ? 'On-device AI' : '온디바이스 AI', id: 'ai' },
        { name: en ? 'Fall risk prediction' : '낙상 위험 예측', id: 'data' },
      ],
    },
    {
      name: t.nav.product, id: 'product', items: [
        { name: en ? 'Sensor' : '센서', id: 'hardware' },
        { name: en ? 'App and dashboard' : '앱과 대시보드', id: 'software' },
      ],
    },
    {
      name: t.nav.company, id: 'company', items: [
        { name: en ? 'Team' : '팀', id: 'team' },
        { name: en ? 'Patents and awards' : '특허와 수상', id: 'record' },
        { name: en ? 'Vision' : '비전', id: 'vision' },
        { name: en ? 'Careers' : '채용', id: 'careers' },
      ],
    },
    {
      name: t.nav.support, id: 'support', items: [
        { name: 'FAQ', id: 'faq' },
        { name: en ? 'Privacy policy' : '개인정보처리방침', id: 'privacy' },
      ],
    },
  ];

  const go = (page: string, tab?: string) => {
    setIsOpen(false);
    setActiveMenu(null);
    if (tab === 'privacy') onNavigate('privacy');
    else onNavigate(page, tab);
  };

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-[100] bg-white/90 backdrop-blur-md transition-shadow duration-300 ${
        scrolled || isOpen ? 'shadow-[0_1px_0_var(--color-line)]' : ''
      }`}
    >
      <Container className="flex h-[72px] items-center justify-between">
        <button onClick={() => go('home')} aria-label={en ? 'Hugnics home' : '허그닉스 홈'} className="-ml-1 p-1">
          <img src="/images/logo.svg" alt="HUGNICS" className="h-[21px] w-auto" width={125} height={21} />
        </button>

        {/* 데스크톱 메뉴 */}
        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((nav) => (
            <div
              key={nav.id}
              className="relative"
              onMouseEnter={() => setActiveMenu(nav.id)}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <button
                onClick={() => go(nav.id)}
                onFocus={() => setActiveMenu(nav.id)}
                className="flex items-center gap-1 rounded-lg px-4 py-2 text-[15px] font-semibold text-ink transition-colors hover:text-primary"
              >
                {nav.name}
                <ChevronDown size={14} className={`text-muted transition-transform duration-200 ${activeMenu === nav.id ? 'rotate-180' : ''}`} />
              </button>
              <div
                className={`absolute left-1/2 top-full w-52 -translate-x-1/2 pt-2 transition-all duration-200 ${
                  activeMenu === nav.id ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'
                }`}
              >
                <div className="rounded-2xl bg-white p-2 shadow-[0_12px_40px_-12px_rgba(28,25,23,0.25)] ring-1 ring-line">
                  {nav.items.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => go(nav.id, item.id)}
                      onBlur={(e) => { if (!e.currentTarget.parentElement?.contains(e.relatedTarget as Node)) setActiveMenu(null); }}
                      className="block w-full rounded-xl px-4 py-2.5 text-left text-[15px] text-body transition-colors hover:bg-mist hover:text-ink"
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="hidden items-center gap-5 lg:flex">
          <div className="flex items-center gap-1 text-[13px] font-semibold" aria-label={t.common.language}>
            {(['ko', 'en'] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLocale(l)}
                aria-pressed={locale === l}
                className={`rounded-md px-2 py-1 transition-colors ${locale === l ? 'text-ink' : 'text-muted/70 hover:text-ink'}`}
              >
                {l === 'ko' ? '한국어' : 'EN'}
              </button>
            ))}
          </div>
          <Button onClick={onOpenContact} variant="dark">{t.common.contact}</Button>
        </div>

        {/* 모바일 */}
        <div className="flex items-center gap-1 lg:hidden">
          <button
            onClick={() => setLocale(locale === 'ko' ? 'en' : 'ko')}
            className="rounded-lg px-3 py-2 text-[14px] font-semibold text-muted"
            aria-label={t.common.language}
          >
            {locale === 'ko' ? 'EN' : '한국어'}
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="rounded-lg p-2 text-ink" aria-expanded={isOpen} aria-label={t.common.menu}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </Container>

      <div className={`overflow-y-auto bg-white transition-[max-height] duration-300 lg:hidden ${isOpen ? 'max-h-[calc(100dvh-72px)]' : 'max-h-0'}`}>
        <Container className="space-y-8 pb-10 pt-4">
          {navItems.map((nav) => (
            <div key={nav.id}>
              <div className="mb-2 text-[13px] font-semibold text-muted">{nav.name}</div>
              <div className="flex flex-col">
                {nav.items.map((item) => (
                  <button key={item.id} onClick={() => go(nav.id, item.id)} className="py-2 text-left text-[19px] font-semibold text-ink">
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <Button onClick={() => { setIsOpen(false); onOpenContact(); }} variant="primary" size="lg" className="w-full">
            {t.common.inquiry}
          </Button>
        </Container>
      </div>
    </nav>
  );
});

// --- 첫 화면 ---
export const Hero: React.FC<{ onOpenContact: () => void; onNavigate: NavigateFn }> = memo(({ onOpenContact, onNavigate }) => {
  const { t } = useTranslation();
  const lines = t.hero.title.split('\n');
  return (
    <section className="pt-[112px] md:pt-[152px]">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h1
            className="font-extrabold text-ink lg:col-span-8"
            style={{ fontSize: 'clamp(2.6rem, 6.4vw, 5.25rem)', lineHeight: 1.08, letterSpacing: '-0.045em' }}
          >
            {lines.map((line, i) => (
              <span key={i} className="rise block" style={{ animationDelay: `${120 + i * 160}ms` }}>
                {line}
              </span>
            ))}
          </h1>
          <div className="rise lg:col-span-4 lg:pb-3" style={{ animationDelay: '520ms' }}>
            <p className="text-[17px] text-body md:text-[18px]">{t.hero.desc}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Button onClick={onOpenContact} size="lg">{t.common.trial}</Button>
              <Button onClick={() => onNavigate('solution', 'radar')} variant="ghost" size="lg">{t.common.explore}</Button>
            </div>
          </div>
        </div>
      </Container>

      <Container className="mt-12 md:mt-16">
        <figure className="relative overflow-hidden rounded-[28px] bg-mist">
          <picture>
            <source srcSet="/images/radar-bathroom.webp" type="image/webp" />
            <img
              src="/images/radar-bathroom.jpg"
              alt={t.hero.caption}
              width={2000}
              height={977}
              fetchPriority="high"
              className="aspect-[4/3] w-full object-cover object-[72%_50%] sm:aspect-[16/9] lg:aspect-[2.05/1]"
            />
          </picture>
          <figcaption className="absolute bottom-4 left-4 right-4 max-w-md rounded-2xl bg-white/90 px-4 py-3 text-[14px] leading-relaxed text-body backdrop-blur sm:bottom-6 sm:left-6 sm:right-auto">
            {t.hero.caption}
          </figcaption>
        </figure>
      </Container>
    </section>
  );
});

// --- 특징 ---
export const Features = memo(() => {
  const { t } = useTranslation();
  const items = [
    { icon: EyeOff, title: t.features.f1_t, desc: t.features.f1_d },
    { icon: ScanLine, title: t.features.f2_t, desc: t.features.f2_d },
    { icon: Droplets, title: t.features.f3_t, desc: t.features.f3_d },
    { icon: Bell, title: t.features.f4_t, desc: t.features.f4_d },
  ];
  return (
    <section className="py-24 md:py-32">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12">
          <h2 className="whitespace-pre-line text-[2rem] font-extrabold md:text-[2.75rem] lg:col-span-7" style={{ lineHeight: 1.2, letterSpacing: '-0.035em' }}>
            {t.features.title}
          </h2>
          <p className="max-w-md self-end text-[17px] text-muted lg:col-span-5">{t.features.subtitle}</p>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="border-t-2 border-ink pt-6">
              <Icon size={24} strokeWidth={1.75} className="text-primary" aria-hidden />
              <h3 className="mt-5 text-[20px] font-bold">{title}</h3>
              <p className="mt-2 text-[15.5px] leading-[1.7] text-muted">{desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-[13px] text-muted">{t.features.note}</p>
      </Container>
    </section>
  );
});

// --- 작동 방식 (순서가 있는 과정이라 번호를 씀) ---
export const HowItWorks = memo(() => {
  const { t } = useTranslation();
  const steps = [
    { title: t.how.s1_t, desc: t.how.s1_d },
    { title: t.how.s2_t, desc: t.how.s2_d },
    { title: t.how.s3_t, desc: t.how.s3_d },
  ];
  return (
    <section className="bg-mist py-24 md:py-28">
      <Container>
        <h2 className="text-[2rem] font-extrabold md:text-[2.75rem]" style={{ letterSpacing: '-0.035em' }}>{t.how.title}</h2>
        <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((s, i) => (
            <li key={s.title} className="relative">
              {i < steps.length - 1 && (
                <span aria-hidden className="absolute left-14 right-2 top-5 hidden h-px bg-ink/15 md:block" />
              )}
              <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-primary text-[16px] font-bold text-white ring-8 ring-mist">
                {i + 1}
              </span>
              <h3 className="mt-6 text-[22px] font-bold">{s.title}</h3>
              <p className="mt-2 max-w-xs text-[16px] text-body">{s.desc}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
});

// --- 현장 ---
export const Field = memo(() => {
  const { t } = useTranslation();
  return (
    <section className="py-24 md:py-32">
      <Container className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <figure>
          <img
            src="/images/field-meeting.webp"
            alt={t.field.caption}
            width={1024}
            height={768}
            loading="lazy"
            className="aspect-[4/3] w-full rounded-[24px] object-cover"
          />
          <figcaption className="mt-3 text-[13px] text-muted">{t.field.caption}</figcaption>
        </figure>
        <div>
          <h2 className="text-[2rem] font-extrabold md:text-[2.5rem]" style={{ letterSpacing: '-0.035em' }}>{t.field.title}</h2>
          <p className="mt-5 max-w-md text-[17px] text-body md:text-[18px]">{t.field.desc}</p>
        </div>
      </Container>
    </section>
  );
});

// --- 선정과 수상 ---
export const Recognition: React.FC<{ onNavigate: NavigateFn }> = memo(({ onNavigate }) => {
  const { locale } = useTranslation();
  const en = locale === 'en';
  const items = [...AWARDS, ...SELECTIONS];
  if (!items.length) return null;
  return (
    <section className="border-t border-line py-24 md:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-[2rem] font-extrabold md:text-[2.5rem]" style={{ letterSpacing: '-0.035em' }}>
            {en ? 'Awards and programs' : '수상과 선정'}
          </h2>
          <Button onClick={() => onNavigate('company', 'record')} variant="ghost">{en ? 'See all records' : '전체 기록 보기'}</Button>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
          {items.map((r) => (
            <li key={r.title.ko}>
              <OrgLogo item={r} en={en} />
              <p className="mt-3 text-[15px] font-bold leading-snug text-ink">{en ? r.title.en : r.title.ko}</p>
              <p className="mt-1 text-[14px] text-primary">{en ? r.result.en : r.result.ko}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
});

// --- 마지막 문의 영역 ---
export const ClosingCta: React.FC<{ onOpenContact: () => void }> = memo(({ onOpenContact }) => {
  const { t } = useTranslation();
  return (
    <section className="pb-24 md:pb-32">
      <Container>
        <div className="flex flex-col gap-10 rounded-[28px] bg-ink px-7 py-14 text-white md:flex-row md:items-end md:justify-between md:px-14 md:py-20">
          <div>
            <h2 className="whitespace-pre-line text-[2.25rem] font-extrabold text-white md:text-[3.25rem]" style={{ lineHeight: 1.15, letterSpacing: '-0.04em' }}>
              {t.cta.title}
            </h2>
            <p className="mt-5 max-w-md text-[16px] text-white/70 md:text-[17px]">{t.cta.desc}</p>
          </div>
          <Button onClick={onOpenContact} size="lg" className="shrink-0">{t.common.inquiry}</Button>
        </div>
      </Container>
    </section>
  );
});

// --- 하단 정보 ---
export const Footer: React.FC<{ onNavigate: NavigateFn }> = memo(({ onNavigate }) => {
  const { t, locale } = useTranslation();
  const en = locale === 'en';
  const cols = [
    {
      title: t.nav.company, links: [
        { label: en ? 'Team' : '팀', go: () => onNavigate('company', 'team') },
        { label: en ? 'Patents and awards' : '특허와 수상', go: () => onNavigate('company', 'record') },
        { label: en ? 'Vision' : '비전', go: () => onNavigate('company', 'vision') },
        { label: en ? 'Careers' : '채용', go: () => onNavigate('company', 'careers') },
      ],
    },
    {
      title: t.nav.product, links: [
        { label: en ? 'Sensor' : '센서', go: () => onNavigate('product', 'hardware') },
        { label: en ? 'App and dashboard' : '앱과 대시보드', go: () => onNavigate('product', 'software') },
      ],
    },
    {
      title: t.nav.support, links: [
        { label: 'FAQ', go: () => onNavigate('support', 'faq') },
        { label: en ? 'Privacy policy' : '개인정보처리방침', go: () => onNavigate('privacy') },
      ],
    },
  ];
  return (
    <footer className="border-t border-line bg-white">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <img src="/images/logo.svg" alt="HUGNICS" className="h-[20px] w-auto" width={119} height={20} loading="lazy" />
            <p className="mt-5 max-w-sm text-[15px] text-muted">{t.footer.tagline}</p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {cols.map((c) => (
              <div key={c.title}>
                <h3 className="text-[14px] font-bold">{c.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <button onClick={l.go} className="text-[15px] text-muted transition-colors hover:text-ink">{l.label}</button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-2 border-t border-line pt-8 text-[13px] leading-relaxed text-muted md:grid-cols-2">
          <div>
            <p>{en ? 'Hugnics Inc.' : '주식회사 허그닉스'}</p>
            <p>
              {en
                ? 'Room 227, Industry-Academic Cooperation Bldg, 32 Dongguk-ro, Ilsandong-gu, Goyang-si, Gyeonggi-do, Korea'
                : '경기도 고양시 일산동구 동국로 32, 227호 (식사동, 산학협력관)'}
            </p>
            <p className="mt-3">© 2026 Hugnics Inc.</p>
          </div>
          <div className="md:text-right">
            <p>{en ? 'CEO Jihun Han' : '대표이사 한지훈'}</p>
            <p>
              <a href="tel:010-9132-8347" className="hover:text-ink">010-9132-8347</a>
              <span className="mx-2 text-line">|</span>
              <a href="mailto:contact@hugnics.com" className="hover:text-ink">contact@hugnics.com</a>
            </p>
            <p>{en ? 'Business registration no. 411-88-04126' : '사업자등록번호 411-88-04126'}</p>
          </div>
        </div>
      </Container>
    </footer>
  );
});
