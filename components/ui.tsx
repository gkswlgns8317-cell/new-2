import React from 'react';

// 공통 레이아웃과 버튼. 페이지마다 같은 모양을 쓰도록 여기서 관리합니다.

export const Container: React.FC<{ children: React.ReactNode; className?: string; narrow?: boolean }> = ({ children, className = '', narrow }) => (
  <div className={`mx-auto w-full ${narrow ? 'max-w-[760px]' : 'max-w-[1200px]'} px-5 sm:px-8 ${className}`}>{children}</div>
);

type ButtonVariant = 'primary' | 'dark' | 'ghost' | 'light';

const buttonStyles: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-white hover:bg-primary-dark',
  dark: 'bg-ink text-white hover:bg-black',
  ghost: 'bg-transparent text-ink ring-1 ring-inset ring-line hover:ring-ink',
  light: 'bg-white text-ink hover:bg-mist',
};

export const Button: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  variant?: ButtonVariant;
  size?: 'md' | 'lg';
  className?: string;
}> = ({ children, onClick, variant = 'primary', size = 'md', className = '' }) => (
  <button
    type="button"
    onClick={onClick}
    className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors duration-200 ${
      size === 'lg' ? 'h-14 px-7 text-[16px]' : 'h-11 px-5 text-[15px]'
    } ${buttonStyles[variant]} ${className}`}
  >
    {children}
  </button>
);

// 하위 페이지 맨 위 제목 영역
export const PageHeader: React.FC<{ title: string; lead: string }> = ({ title, lead }) => (
  <header className="pt-32 pb-10 md:pt-40 md:pb-14">
    <h1 className="text-[2.5rem] font-extrabold leading-[1.15] md:text-[3.5rem]" style={{ letterSpacing: '-0.035em' }}>
      {title}
    </h1>
    <p className="mt-5 max-w-[34rem] text-[17px] text-muted md:text-[19px]">{lead}</p>
  </header>
);

// 하위 페이지 탭
export const Tabs: React.FC<{
  items: { id: string; label: string }[];
  active: string;
  onChange: (id: string) => void;
  label: string;
}> = ({ items, active, onChange, label }) => (
  <div
    role="tablist"
    aria-label={label}
    className="mb-12 flex w-full gap-1 overflow-x-auto rounded-2xl bg-mist p-1.5 [scrollbar-width:none] sm:w-fit [&::-webkit-scrollbar]:hidden"
  >
    {items.map((tab) => {
      const isActive = active === tab.id;
      return (
        <button
          key={tab.id}
          role="tab"
          aria-selected={isActive}
          onClick={() => onChange(tab.id)}
          className={`shrink-0 rounded-xl px-5 py-2.5 text-[15px] font-semibold transition-colors ${
            isActive ? 'bg-white text-ink shadow-[0_1px_3px_rgba(28,25,23,0.08)]' : 'text-muted hover:text-ink'
          }`}
        >
          {tab.label}
        </button>
      );
    })}
  </div>
);
