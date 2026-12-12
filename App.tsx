import React, { useState, useEffect, useCallback } from 'react';
import { Navbar, Hero, Features, HowItWorks, Field, Recognition, ClosingCta, Footer } from './components/LandingComponents';
import { SolutionPage, ProductPage, CompanyPage, SupportPage, PrivacyPage } from './components/SubPages';
import { LanguageProvider, useTranslation } from './components/LanguageContext';

const AppContent: React.FC = () => {
  const { locale } = useTranslation();
  const [view, setView] = useState<string>('home');
  const [activeTab, setActiveTab] = useState<string>('');

  // URL 파싱 로직 분리
  const parseLocation = useCallback(() => {
    const path = window.location.pathname;
    const isEn = /^\/en(\/|$)/.test(path);
    const pathParts = path.replace(/^\/en/, '').split('/').filter(Boolean);
    
    const currentPage = pathParts[0] || 'home';
    const subTab = pathParts[1] || '';

    const validViews = ['company', 'solution', 'product', 'privacy', 'support', 'home'];
    return {
      view: validViews.includes(currentPage) ? currentPage : 'home',
      activeTab: subTab
    };
  }, []);

  // 위치 동기화
  const syncWithLocation = useCallback(() => {
    const { view: newView, activeTab: newTab } = parseLocation();
    setView(newView);
    setActiveTab(newTab);
  }, [parseLocation]);

  // 브라우저 탭 타이틀 업데이트 (SEO 및 사용자 경험)
  useEffect(() => {
    const titleMap: Record<string, Record<string, string>> = {
      home: { ko: 'Hugnics | 허그닉스 - 존엄을 지키는 케어', en: 'Hugnics | Privacy-First Care Solution' },
      company: { ko: '회사 소개 | Hugnics', en: 'Company | Hugnics' },
      solution: { ko: '기술 솔루션 | Hugnics', en: 'Technology | Hugnics' },
      product: { ko: '제품 정보 | Hugnics', en: 'Products | Hugnics' },
      support: { ko: '고객 지원 | Hugnics', en: 'Support | Hugnics' },
      privacy: { ko: '개인정보처리방침 | Hugnics', en: 'Privacy Policy | Hugnics' }
    };

    const tabNames: Record<string, Record<string, string>> = {
      team: { ko: '팀 소개', en: 'Team' },
      record: { ko: '특허와 수상', en: 'Patents and Awards' },
      vision: { ko: '비전', en: 'Vision' },
      careers: { ko: '인재 영입', en: 'Careers' },
      radar: { ko: 'mmWave 레이더', en: 'mmWave Radar' },
      fusion: { ko: '신호 융합', en: 'Signal Fusion' },
      ai: { ko: '온디바이스 AI', en: 'On-device AI' },
      data: { ko: '낙상 위험 예측', en: 'Fall Risk Prediction' },
      hardware: { ko: '센서', en: 'Sensor' },
      software: { ko: '앱과 대시보드', en: 'App and Dashboard' },
      faq: { ko: 'FAQ', en: 'FAQ' }
    };

    const baseTitle = titleMap[view]?.[locale] || titleMap.home[locale];
    const tabName = activeTab ? tabNames[activeTab]?.[locale] : '';
    
    document.title = tabName ? `${tabName} | ${baseTitle.split(' | ')[0]}` : baseTitle;

    // 검색엔진용 대표 주소. 기본 탭은 상위 주소(/solution 등)로 모음. sitemap.xml과 같은 규칙
    const defaultTabs: Record<string, string> = { solution: 'radar', product: 'hardware', company: 'team', support: 'faq', privacy: 'kr' };
    const tabPath = activeTab && activeTab !== defaultTabs[view] && view !== 'support' && view !== 'privacy' ? `/${activeTab}` : '';
    const pagePath = view === 'home' ? '' : `/${view}${tabPath}`;
    const canonicalPath = (locale === 'en' ? '/en' : '') + pagePath || '/';
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `https://www.hugnics.com${canonicalPath}`);
  }, [view, activeTab, locale]);

  // 초기 로드 및 뒤로가기 감지
  useEffect(() => {
    syncWithLocation();
    window.addEventListener('popstate', syncWithLocation);
    return () => window.removeEventListener('popstate', syncWithLocation);
  }, [syncWithLocation]);

  // 언어가 바뀌었을 때 (ENG/KOR 버튼 클릭) 현재 페이지 상태 재점검
  useEffect(() => {
    syncWithLocation();
  }, [locale, syncWithLocation]);

  const handleNavigate = useCallback((page: string, subTab?: string) => {
    const prefix = locale === 'en' ? '/en' : '';
    const subPath = subTab ? `/${subTab}` : '';
    const newPath = page === 'home' 
      ? (locale === 'en' ? '/en' : '/') 
      : `${prefix}/${page}${subPath}`;
    
    // UI 즉시 업데이트
    setView(page);
    setActiveTab(subTab || '');
    
    // URL 동기화
    if (window.location.pathname !== newPath) {
      window.history.pushState({}, '', newPath);
    }
    
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [locale]);

  const openB2BContactForm = useCallback(() => {
    window.open("https://docs.google.com/forms/d/1sRN0TTU1ccxaEmmDWBkrOyowu2UraxZDcgSAaGhCOFw/viewform", '_blank');
  }, []);

  const renderContent = () => {
    switch (view) {
      case 'company': return <CompanyPage activeTab={activeTab || 'team'} onTabChange={(tab) => handleNavigate('company', tab)} />;
      case 'solution': return <SolutionPage activeTab={activeTab || 'radar'} onTabChange={(tab) => handleNavigate('solution', tab)} />;
      case 'product': return <ProductPage activeTab={activeTab || 'hardware'} onTabChange={(tab) => handleNavigate('product', tab)} />;
      case 'privacy': return <PrivacyPage activeTab={activeTab || 'kr'} onTabChange={(tab) => handleNavigate('privacy', tab)} />;
      case 'support': return <SupportPage activeTab={activeTab || 'faq'} onTabChange={(tab) => handleNavigate('support', tab)} onOpenContact={openB2BContactForm} />;
      default: return (
        <>
          <Hero onOpenContact={openB2BContactForm} onNavigate={handleNavigate} />
          <Features />
          <HowItWorks />
          <Field />
          <Recognition onNavigate={handleNavigate} />
          <ClosingCta onOpenContact={openB2BContactForm} />
        </>
      );
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar onOpenContact={openB2BContactForm} onNavigate={handleNavigate} />
      <main className="flex-grow">{renderContent()}</main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

const App: React.FC = () => (
  <LanguageProvider>
    <AppContent />
  </LanguageProvider>
);

export default App;