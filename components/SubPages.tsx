import React, { memo, useState } from 'react';
import { Radio, Cpu, Bell, Activity, Moon, Clock, Smartphone, LayoutDashboard, Check, Plus, Minus, MessageCircle, FileText } from 'lucide-react';
import { useTranslation } from './LanguageContext';
import { Container, PageHeader, Tabs, Button } from './ui';
import { PATENTS, SELECTIONS, AWARDS, RecordList } from './Records';

type TabProps = { activeTab: string; onTabChange: (t: string) => void };

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-[1.75rem] font-extrabold md:text-[2.25rem]" style={{ letterSpacing: '-0.03em' }}>{children}</h2>
);

const Lead: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="mt-5 max-w-xl text-[17px] text-body">{children}</p>
);

const CheckList: React.FC<{ items: string[]; dark?: boolean }> = ({ items, dark }) => (
  <ul className="mt-8 space-y-3">
    {items.map((txt) => (
      <li key={txt} className={`flex items-start gap-3 text-[16px] ${dark ? 'text-white/80' : 'text-body'}`}>
        <Check size={18} strokeWidth={2.5} className="mt-[5px] shrink-0 text-primary" aria-hidden />
        {txt}
      </li>
    ))}
  </ul>
);

// --- 솔루션 ---
export const SolutionPage: React.FC<TabProps> = memo(({ activeTab, onTabChange }) => {
  const { locale } = useTranslation();
  const en = locale === 'en';
  return (
    <Container className="pb-28">
      <PageHeader
        title={en ? 'Technology' : '기술'}
        lead={en ? 'Radar and Wi-Fi sense, on-device AI decides, and guardians are told. Here is what happens inside.' : '레이더와 와이파이가 감지하고, 기기 안의 AI가 판단하고, 보호자에게 알립니다. 그 안에서 일어나는 일을 소개합니다.'}
      />
      <Tabs
        label={en ? 'Technology sections' : '기술 항목'}
        active={activeTab}
        onChange={onTabChange}
        items={[
          { id: 'radar', label: en ? 'mmWave radar' : 'mmWave 레이더' },
          { id: 'fusion', label: en ? 'Signal fusion' : '신호 융합' },
          { id: 'ai', label: en ? 'On-device AI' : '온디바이스 AI' },
          { id: 'data', label: en ? 'Fall risk prediction' : '낙상 위험 예측' },
        ]}
      />

      <div key={activeTab} className="tab-fade">
        {activeTab === 'radar' && (
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionTitle>{en ? 'Seeing movement with radio, not light' : '빛이 아닌 전파로 움직임을 봅니다'}</SectionTitle>
              <Lead>
                {en
                  ? 'Our core technology is 60GHz mmWave radar. It works in complete darkness and in humid bathrooms, where optical sensors struggle.'
                  : '허그닉스의 핵심 기술은 60GHz 대역의 mmWave(밀리미터파) 레이더입니다. 빛이 아닌 전파를 쓰기 때문에 완전한 어둠 속에서도 동작하고, 습기가 많은 욕실에서도 사람을 정확하게 감지합니다.'}
              </Lead>
              <CheckList
                items={en
                  ? ['No camera, so privacy stays intact', 'Senses subtle signals like breathing and heartbeat', 'Up to 10m range with a 120° field of view']
                  : ['카메라가 없어 사생활 침해 걱정이 없습니다', '호흡, 심박 같은 미세한 생체 신호까지 감지합니다', '최대 10m 거리, 120도 넓은 시야']}
              />
            </div>
            <figure>
              <picture>
                <source srcSet="/images/radar-bathroom.webp" type="image/webp" />
                <img
                  src="/images/radar-bathroom.jpg"
                  alt={en ? 'Illustration of radar sensing in a bathroom' : '욕실 레이더 감지 예시 이미지'}
                  width={2000}
                  height={977}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-[24px] object-cover object-[75%_50%]"
                />
              </picture>
              <figcaption className="mt-3 text-[13px] text-muted">{en ? 'Illustration of radar sensing' : '레이더 감지 예시 이미지'}</figcaption>
            </figure>
          </div>
        )}

        {activeTab === 'fusion' && (
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SectionTitle>{en ? 'Radar alone was not enough' : '레이더 하나로는 부족했습니다'}</SectionTitle>
              <Lead>
                {en
                  ? 'With radar alone, our detection rate swung between 88% and 98% from test to test. So we started reading the Wi-Fi signals (CSI) already present in the home as well. Wi-Fi picks up activity across the house, and radar looks closely at movement inside the bathroom.'
                  : '레이더만 썼을 때는 실험할 때마다 검출률이 88%에서 98% 사이를 오갔습니다. 그래서 집 안에 이미 있는 와이파이 신호(CSI)를 함께 읽기로 했습니다. 와이파이는 집 안 전체의 활동을 넓게 잡고, 레이더는 욕실 안의 움직임을 자세히 봅니다.'}
              </Lead>
              <CheckList
                items={en
                  ? ['Results held steady with running shower water, steam and a shower curtain', 'Wi-Fi is read only as changes in radio waves. No image or sound is captured', 'Both signals are combined and judged inside the device']
                  : ['샤워 물줄기, 수증기, 샤워커튼이 있어도 평소와 비슷한 결과가 나왔습니다', '와이파이도 전파의 변화만 읽습니다. 영상이나 소리는 남지 않습니다', '두 신호를 합치는 판단은 기기 안에서 이루어집니다']}
              />
            </div>

            <div className="lg:col-span-6">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-mist p-6">
                  <p className="text-[14px] font-semibold text-muted">{en ? 'Radar only' : '레이더만'}</p>
                  <p className="mt-2 text-[2.5rem] font-extrabold leading-none text-ink" style={{ letterSpacing: '-0.04em' }}>88~98%</p>
                  <p className="mt-3 text-[14.5px] text-muted">{en ? 'Changed from test to test' : '실험마다 결과가 달라졌습니다'}</p>
                </div>
                <div className="rounded-2xl bg-ink p-6 text-white">
                  <p className="text-[14px] font-semibold text-white/60">{en ? 'Radar + Wi-Fi' : '레이더 + 와이파이'}</p>
                  <p className="mt-2 text-[2.5rem] font-extrabold leading-none text-white" style={{ letterSpacing: '-0.04em' }}>99%</p>
                  <p className="mt-3 text-[14.5px] text-white/70">{en ? '397 of 400 reenacted falls caught' : '재현 낙상 400번 중 397번 검출'}</p>
                </div>
              </div>
              <p className="mt-3 text-[13px] text-muted">
                {en
                  ? 'Our own lab test, October 2026. Falls used for testing were not used in training.'
                  : '2026년 10월 실험실 환경 자체 실측. 시험에 쓴 낙상은 학습에 쓰지 않았습니다.'}
              </p>

              <div className="mt-8 rounded-2xl bg-primary-soft p-6">
                <p className="text-[14px] font-semibold text-primary">{en ? 'Patent pending' : '특허 출원'}</p>
                <h3 className="mt-2 text-[17px] font-bold">
                  {en
                    ? 'Contactless fall detection system and method based on feature fusion of mmWave radar and WiFi CSI'
                    : '밀리미터파 레이더 및 WiFi CSI의 특징 융합 기반 비접촉 낙상 감지 시스템 및 방법'}
                </h3>
                <p className="mt-2 text-[14.5px] text-body">{en ? 'Korean application no. 10-2026-0224877, filed 11 Nov 2026' : '출원번호 10-2026-0224877, 2026년 11월 11일 출원'}</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'ai' && (
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionTitle>{en ? 'Decided inside the device' : '판단은 기기 안에서 끝납니다'}</SectionTitle>
              <Lead>
                {en
                  ? 'Sensitive sensor data is not sent to the cloud. A deep learning model runs on the MCU inside the sensor and recognizes emergencies such as falls and fainting on the spot.'
                  : '민감한 센서 데이터를 클라우드로 보내지 않습니다. 센서 안의 MCU에서 딥러닝 알고리즘이 직접 동작해 낙상, 실신 같은 위급 상황을 그 자리에서 판단합니다.'}
              </Lead>
              <div className="mt-8 rounded-2xl bg-primary-soft p-6">
                <h3 className="text-[17px] font-bold">{en ? 'Why on-device?' : '기기 안에서 처리하는 이유'}</h3>
                <p className="mt-2 text-[15.5px] text-body">
                  {en
                    ? 'Data never leaves the device, and basic detection keeps working even when the internet connection is unstable.'
                    : '데이터가 밖으로 나가지 않으니 유출 걱정이 없고, 인터넷 연결이 불안정해도 기본 감지 기능은 계속 작동합니다.'}
                </p>
              </div>
            </div>

            <ol className="rounded-[24px] bg-mist p-6 md:p-10">
              {[
                { icon: Radio, t: en ? 'Radar signal' : '레이더 신호', d: en ? 'Reflected radio waves. No image is ever formed.' : '반사된 밀리미터파 신호. 이미지는 만들어지지 않습니다.' },
                { icon: Cpu, t: en ? 'On-device analysis' : '기기 안 분석', d: en ? 'The deep learning model inside the sensor judges what happened.' : '센서에 탑재된 딥러닝 모델이 상황을 판단합니다.' },
                { icon: Bell, t: en ? 'Alert only when needed' : '필요할 때만 알림', d: en ? 'Event data is sent only when an emergency is detected.' : '위급 상황일 때만 이벤트 정보를 보냅니다.' },
              ].map((s, i, arr) => (
                <li key={s.t} className="relative flex gap-5 pb-8 last:pb-0">
                  {i < arr.length - 1 && <span aria-hidden className="absolute left-[23px] top-12 bottom-0 w-px bg-ink/15" />}
                  <span className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${i === 1 ? 'bg-ink text-white' : 'bg-white text-primary'}`}>
                    <s.icon size={20} aria-hidden />
                  </span>
                  <div className="pt-1">
                    <h3 className="text-[17px] font-bold">{s.t}</h3>
                    <p className="mt-1 text-[15px] text-muted">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        )}

        {activeTab === 'data' && (
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionTitle>{en ? 'From detecting falls to predicting them' : '감지를 넘어 예측으로'}</SectionTitle>
              <Lead>
                {en
                  ? 'The Hugnics AI engine combines daily activity, sleep and bathroom stays to estimate how fall risk is changing, instead of reading each signal on its own.'
                  : '활동량, 수면, 화장실 체류 시간을 따로 보지 않습니다. 허그닉스 AI 엔진이 세 가지 데이터를 함께 분석해 낙상 위험이 어떻게 달라지는지 예측합니다.'}
              </Lead>
              <p className="mt-6 text-[15px] text-muted">{en ? 'In development' : '개발 진행 중'}</p>
            </div>

            <div className="lg:col-span-7">
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { icon: Activity, t: en ? 'Activity' : '활동량', d: en ? 'Daily and weekly patterns' : '하루, 한 주의 행동 패턴' },
                  { icon: Moon, t: en ? 'Sleep' : '수면', d: en ? 'Tossing and breathing' : '뒤척임과 호흡 패턴' },
                  { icon: Clock, t: en ? 'Bathroom stays' : '화장실 체류', d: en ? 'Unusually long stays' : '평소보다 긴 체류' },
                ].map((s) => (
                  <div key={s.t} className="rounded-2xl bg-mist p-5">
                    <s.icon size={20} className="text-primary" aria-hidden />
                    <h3 className="mt-4 text-[17px] font-bold">{s.t}</h3>
                    <p className="mt-1 text-[14.5px] text-muted">{s.d}</p>
                  </div>
                ))}
              </div>
              <div aria-hidden className="mx-auto h-8 w-px bg-ink/20" />
              <div className="rounded-2xl bg-ink p-7 text-white">
                <h3 className="text-[19px] font-bold text-white">{en ? 'Integrated fall risk prediction' : '통합 낙상 위험 예측'}</h3>
                <p className="mt-2 text-[15px] text-white/70">
                  {en
                    ? 'Learns from these signals together to spot early warning signs and shifts in fall risk.'
                    : '여러 지표를 함께 학습해 낙상 전에 나타나는 징후와 위험도의 변화를 찾아냅니다.'}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </Container>
  );
});

// --- 제품 ---
export const ProductPage: React.FC<TabProps> = memo(({ activeTab, onTabChange }) => {
  const { locale } = useTranslation();
  const en = locale === 'en';
  const specs = [
    { label: en ? 'Installation' : '설치 방식', val: en ? 'Plugs straight into a 220V outlet' : '220V 콘센트에 바로 꽂기' },
    { label: en ? 'Power' : '전원', val: en ? '220V AC (5V DC adapter planned)' : '220V AC (5V DC 어댑터 지원 예정)' },
    { label: en ? 'Connectivity' : '통신 규격', val: en ? 'Under selection' : '선정 중' },
    { label: en ? 'Sensing' : '감지 방식', val: en ? '60GHz mmWave radar + Wi-Fi CSI' : '60GHz mmWave 레이더 + 와이파이 CSI' },
    { label: en ? 'Alerts' : '알림', val: en ? 'KakaoTalk, within 5 seconds' : '카카오톡, 5초 안에' },
    { label: en ? 'Water resistance' : '방수 등급', val: en ? 'IPX5 target (certification planned Q2 2027)' : 'IPX5 목표 (2027년 2분기 인증 예정)' },
  ];
  return (
    <Container className="pb-28">
      <PageHeader
        title={en ? 'Product' : '제품'}
        lead={en ? 'A small sensor you plug into the wall, and the app and dashboard that receive its alerts.' : '콘센트에 꽂는 작은 센서와, 알림을 받는 앱과 대시보드로 이루어져 있습니다.'}
      />
      <Tabs
        label={en ? 'Product sections' : '제품 항목'}
        active={activeTab}
        onChange={onTabChange}
        items={[
          { id: 'hardware', label: en ? 'Sensor' : '센서' },
          { id: 'software', label: en ? 'App and dashboard' : '앱과 대시보드' },
        ]}
      />

      <div key={activeTab} className="tab-fade">
        {activeTab === 'hardware' && (
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="grid grid-cols-2 gap-3 lg:col-span-7">
              {[
                { src: '/images/hardware-plug.webp', label: en ? 'Plug type' : '플러그형', w: 1000, h: 750 },
                { src: '/images/hardware-arm.webp', label: en ? 'Adjustable arm type' : '각도 조절 암형', w: 1000, h: 666 },
              ].map((p) => (
                <figure key={p.src} className="rounded-[24px] bg-white p-4 ring-1 ring-line">
                  <img src={p.src} alt={p.label} width={p.w} height={p.h} loading="lazy" className="aspect-square w-full object-contain" />
                  <figcaption className="pb-1 text-center text-[14px] font-semibold text-body">{p.label}</figcaption>
                </figure>
              ))}
            </div>
            <div className="lg:col-span-5">
              <p className="text-[14px] font-semibold text-primary">{en ? 'Bathroom fall sensor' : '욕실 낙상 감지 센서'}</p>
              <SectionTitle>{en ? 'HUGHUG' : '허그허그 HUGHUG'}</SectionTitle>
              <dl className="mt-8 divide-y divide-line border-y border-line">
                {specs.map((s) => (
                  <div key={s.label} className="flex items-baseline justify-between gap-6 py-4">
                    <dt className="text-[15px] text-muted">{s.label}</dt>
                    <dd className="text-right text-[15.5px] font-semibold text-ink">{s.val}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        )}

        {activeTab === 'software' && (
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex flex-col rounded-[24px] bg-mist p-8 md:p-10">
              <Smartphone size={28} strokeWidth={1.75} className="text-primary" aria-hidden />
              <h3 className="mt-6 text-[24px] font-extrabold">{en ? 'Guardian app' : '보호자 앱'}</h3>
              <p className="mt-2 text-[16px] text-muted">{en ? 'For families who live apart' : '떨어져 사는 가족을 위해'}</p>
              <CheckList items={en ? ['Instant KakaoTalk and SMS alerts', 'Sleep and activity reports'] : ['위급 상황 알림톡 발송', '수면과 활동량 리포트']} />
              <p className="mt-auto pt-10 text-[14px] text-muted">iOS, Android</p>
            </div>
            <div className="flex flex-col rounded-[24px] bg-ink p-8 text-white md:p-10">
              <LayoutDashboard size={28} strokeWidth={1.75} className="text-primary" aria-hidden />
              <h3 className="mt-6 text-[24px] font-extrabold text-white">{en ? 'Facility dashboard' : '기관용 대시보드'}</h3>
              <p className="mt-2 text-[16px] text-white/60">{en ? 'For care facilities and agencies' : '요양기관과 돌봄 기관을 위해'}</p>
              <CheckList dark items={en ? ['Monitor every room in one place', 'Data integration through an API'] : ['호실별 통합 관제', 'API 데이터 연동']} />
              <p className="mt-auto pt-10 text-[14px] text-white/50">{en ? 'Runs on a secured network' : '보안이 적용된 B2B 관제 시스템'}</p>
            </div>
          </div>
        )}
      </div>
    </Container>
  );
});

// --- 회사 ---
export const CompanyPage: React.FC<TabProps> = memo(({ activeTab, onTabChange }) => {
  const { locale, t } = useTranslation();
  const en = locale === 'en';
  // 팀 구성: 2026-12 IR 자료 기준. desc를 빈 칸('')으로 두면 소개 문장 없이 표시
  const team = [
    {
      name: en ? 'Jihun Han' : '한지훈',
      role: en ? 'CEO, Hardware' : '대표, 하드웨어',
      specialty: en ? 'Dongguk University, Semiconductors' : '동국대 반도체',
      desc: en ? 'Leads the radar hardware architecture, drawing on a background in semiconductors and systems.' : '반도체와 시스템 설계 전문성을 바탕으로 허그닉스의 레이더 아키텍처를 총괄합니다.',
    },
    {
      name: en ? 'Sungho Park' : '박성호',
      role: en ? 'CTO, Fall Detection AI' : 'CTO, 판정 AI',
      specialty: en ? 'Sogang University, Mathematics' : '서강대 수학',
      desc: en ? 'Builds the deep learning models that read radar signals, grounded in mathematical modeling.' : '수학적 모델링을 바탕으로 레이더 신호를 정밀하게 분석하는 딥러닝 알고리즘을 개발합니다.',
    },
    {
      name: en ? 'Jeongmin Cho' : '조정민',
      role: en ? 'Firmware' : '펌웨어',
      specialty: en ? 'Inha University, Electronic Engineering' : '인하대 전자공학',
      desc: en ? 'Writes the firmware that keeps the radar sensor running reliably inside the device.' : '레이더 센서가 기기 안에서 안정적으로 돌아가도록 펌웨어를 개발합니다.',
    },
    {
      name: en ? 'Yubin Park' : '박유빈',
      role: en ? 'Care Field Operations' : '요양 현장',
      specialty: en ? 'UNIST, Biomedical Engineering' : 'UNIST 바이오메디컬',
      desc: en ? 'Listens to caregivers in the field and brings what they need into how the product is built.' : '요양 현장의 목소리를 듣고, 돌봄 인력이 실제로 쓰기 편한 제품이 되도록 현장과 개발을 잇습니다.',
    },
    {
      name: en ? 'Youngbin Pyo' : '표영빈',
      role: en ? 'Risk Prediction AI' : '위험 예측 AI',
      specialty: en ? 'Seoul National University, Integrated M.S./Ph.D.' : '서울대 석박사 통합과정',
      desc: en ? 'Researches AI that picks up early signs of fall risk in the movement data the radar collects.' : '레이더가 쌓은 움직임 데이터에서 낙상 위험 신호를 미리 찾아내는 예측 AI를 연구합니다.',
    },
  ];
  return (
    <Container className="pb-28">
      <PageHeader
        title={en ? 'Company' : '회사'}
        lead={en ? 'We are a small team building care technology that people can live with.' : '사람이 함께 살 수 있는 돌봄 기술을 만드는 작은 팀입니다.'}
      />
      <Tabs
        label={en ? 'Company sections' : '회사 항목'}
        active={activeTab}
        onChange={onTabChange}
        items={[
          { id: 'team', label: en ? 'Team' : '팀' },
          { id: 'record', label: en ? 'Patents and awards' : '특허와 수상' },
          { id: 'vision', label: en ? 'Vision' : '비전' },
          { id: 'careers', label: en ? 'Careers' : '채용' },
        ]}
      />

      <div key={activeTab} className="tab-fade">
        {activeTab === 'team' && (
          <div className="grid gap-x-8 gap-y-12 md:grid-cols-3">
            {team.map((m) => (
              <article key={m.name} className="border-t-2 border-ink pt-6">
                <p className="text-[14px] font-semibold text-primary">{m.role}</p>
                <h3 className="mt-2 text-[24px] font-extrabold">{m.name}</h3>
                <p className="mt-1 text-[15px] text-muted">{m.specialty}</p>
                {m.desc && <p className="mt-5 text-[16px] text-body">{m.desc}</p>}
              </article>
            ))}
          </div>
        )}

        {activeTab === 'record' && (
          <div className="space-y-20">
            <section>
              <SectionTitle>{en ? 'Patents' : '특허'}</SectionTitle>
              <ul className="mt-8 border-t border-line">
                {PATENTS.map((p) => (
                  <li key={p.no} className="border-b border-line py-6">
                    <p className="text-[14px] font-semibold text-primary">{en ? 'Patent pending' : '특허 출원'}</p>
                    <h3 className="mt-1 text-[18px] font-bold leading-snug">{en ? p.title.en : p.title.ko}</h3>
                    <p className="mt-1 text-[14.5px] text-muted">{en ? `Application no. ${p.no}` : `출원번호 ${p.no}`}, {en ? p.date.en : p.date.ko}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[14px] text-muted">{en ? 'One more patent and one design are also pending.' : '이 밖에 특허 1건과 디자인 1건을 출원했습니다.'}</p>
            </section>
            <section>
              <SectionTitle>{en ? 'Selected programs' : '선정'}</SectionTitle>
              <div className="mt-8"><RecordList items={SELECTIONS} en={en} /></div>
            </section>
            <section>
              <SectionTitle>{en ? 'Awards' : '수상'}</SectionTitle>
              <div className="mt-8"><RecordList items={AWARDS} en={en} /></div>
            </section>
          </div>
        )}

        {activeTab === 'vision' && (
          <div className="rounded-[28px] bg-ink px-7 py-14 text-white md:px-16 md:py-24">
            <h2 className="text-[2.5rem] font-extrabold text-white md:text-[4rem]" style={{ lineHeight: 1.1, letterSpacing: '-0.045em' }}>
              {en ? <>Invisible safety,<br />warm care.</> : <>보이지 않는 안전,<br />따뜻한 돌봄.</>}
            </h2>
            <p className="mt-8 max-w-2xl text-[17px] text-white/70 md:text-[20px]" style={{ lineHeight: 1.7 }}>
              {en
                ? 'We believe technology is most human when it stays out of sight. Our vision is care without surveillance, and freedom without restraint.'
                : '우리는 기술이 드러나지 않을 때 가장 인간적이라고 믿습니다. 감시가 아닌 보살핌을, 구속이 아닌 자유를 드리는 것이 허그닉스의 비전입니다.'}
            </p>
          </div>
        )}

        {activeTab === 'careers' && (
          <div>
            <SectionTitle>{en ? 'Join our mission' : '함께 만들 동료를 찾습니다'}</SectionTitle>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {[{ job: 'Tiny AI Engineer', dept: 'R&D', loc: en ? 'Seoul' : '서울' }].map((j) => (
                <li key={j.job} className="flex flex-wrap items-center justify-between gap-4 py-6">
                  <div>
                    <h3 className="text-[20px] font-bold">{j.job}</h3>
                    <p className="mt-1 text-[15px] text-muted">{j.dept}, {j.loc}</p>
                  </div>
                  <span className="rounded-full bg-primary-soft px-3.5 py-1.5 text-[14px] font-semibold text-primary">{t.common.hiring}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[15px] text-muted">
              {en ? 'Send your résumé to ' : '지원은 '}
              <a href="mailto:contact@hugnics.com" className="font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-ink">contact@hugnics.com</a>
              {en ? '.' : '으로 보내 주세요.'}
            </p>
          </div>
        )}
      </div>
    </Container>
  );
});

// --- 고객지원 ---
export const SupportPage: React.FC<TabProps & { onOpenContact: () => void }> = memo(({ onOpenContact }) => {
  const { locale, t } = useTranslation();
  const en = locale === 'en';
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: en ? 'Is there really no camera?' : '카메라가 정말 없나요?',
      a: en
        ? 'Yes. HUGHUG reads radar and Wi-Fi signals, not light, so it cannot take or record video.'
        : '네. 허그허그는 빛이 아닌 레이더와 와이파이 전파를 읽습니다. 그래서 영상 촬영이나 녹화 자체가 불가능합니다.',
    },
    {
      q: en ? 'Does it detect pets?' : '반려동물도 감지하나요?',
      a: en
        ? 'Our AI looks for human breathing and movement patterns, which keeps false alarms from dogs and cats to a minimum.'
        : 'AI가 사람의 호흡과 움직임 패턴을 골라 감지합니다. 강아지나 고양이 때문에 생기는 오작동을 최소화했습니다.',
    },
    {
      q: en ? 'Is it hard to install?' : '설치가 어렵나요?',
      a: en
        ? 'No. Plug it into an outlet, and the app walks you through the rest step by step.'
        : '어렵지 않습니다. 콘센트에 꽂으면 되고, 나머지는 앱이 단계별로 안내해 드립니다.',
    },
    {
      q: en ? 'Can several guardians get alerts?' : '보호자 여러 명이 알림을 받을 수 있나요?',
      a: en
        ? 'Yes. You can register family members and care staff, and everyone registered is alerted at the same time.'
        : '네. 가족이나 시설 종사자 등 여러 명을 보호자로 등록할 수 있고, 위급 상황이면 등록된 모두에게 알림이 갑니다.',
    },
  ];

  return (
    <Container className="pb-28">
      <PageHeader
        title={en ? 'Support' : '고객지원'}
        lead={en ? 'Questions about adoption, installation or privacy? Start here.' : '도입, 설치, 개인정보에 대해 궁금한 점이 있다면 여기서 시작하세요.'}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <div className="flex flex-col rounded-[24px] bg-primary-soft p-8 md:p-10">
          <MessageCircle size={28} strokeWidth={1.75} className="text-primary" aria-hidden />
          <h2 className="mt-6 text-[24px] font-extrabold">{en ? 'Adoption inquiry' : '1:1 도입 문의'}</h2>
          <p className="mt-2 text-[16px] text-body">{en ? 'Tell us about your facility and we will suggest the right setup.' : '도입 목적과 환경을 알려 주시면 맞는 구성을 안내해 드립니다.'}</p>
          <div className="mt-8">
            <Button onClick={onOpenContact}>{t.common.inquiry}</Button>
          </div>
        </div>
        <div className="flex flex-col rounded-[24px] bg-mist p-8 md:p-10">
          <FileText size={28} strokeWidth={1.75} className="text-ink" aria-hidden />
          <h2 className="mt-6 text-[24px] font-extrabold">{en ? 'User manual' : '사용자 매뉴얼'}</h2>
          <p className="mt-2 text-[16px] text-body">{en ? 'The HUGHUG installation and app setup guide is being prepared.' : '허그허그 설치와 앱 연동 매뉴얼을 준비하고 있습니다.'}</p>
          <p className="mt-8 text-[15px] font-semibold text-muted">{en ? 'Coming soon' : '준비 중'}</p>
        </div>
      </div>

      <section className="mt-24">
        <SectionTitle>{en ? 'Frequently asked questions' : '자주 묻는 질문'}</SectionTitle>
        <div className="mt-8 border-t border-line">
          {faqs.map((faq, idx) => {
            const open = openIndex === idx;
            return (
              <div key={faq.q} className="border-b border-line">
                <h3>
                  <button
                    onClick={() => setOpenIndex(open ? null : idx)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left text-[18px] font-bold text-ink transition-colors hover:text-primary"
                  >
                    {faq.q}
                    {open ? <Minus size={20} className="shrink-0 text-primary" /> : <Plus size={20} className="shrink-0 text-muted" />}
                  </button>
                </h3>
                <div className={`grid transition-all duration-300 ${open ? 'grid-rows-[1fr] pb-6 opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                  <p className="max-w-2xl overflow-hidden text-[16px] text-body">{faq.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </Container>
  );
});

// --- 개인정보처리방침 ---
export const PrivacyPage: React.FC<TabProps> = memo(({ activeTab, onTabChange }) => {
  const { locale } = useTranslation();
  const en = locale === 'en';
  const kr = activeTab !== 'gdpr';
  return (
    <Container narrow className="pb-28">
      <PageHeader
        title={en ? 'Privacy policy' : '개인정보처리방침'}
        lead={en ? 'How Hugnics Inc. handles personal information.' : '주식회사 허그닉스가 개인정보를 어떻게 처리하는지 안내합니다.'}
      />
      <Tabs
        label={en ? 'Policy version' : '방침 종류'}
        active={kr ? 'kr' : 'gdpr'}
        onChange={onTabChange}
        items={[
          { id: 'kr', label: en ? 'Korea' : '국내' },
          { id: 'gdpr', label: 'GDPR' },
        ]}
      />
      <section key={activeTab} className="tab-fade">
        <h2 className="text-[20px] font-bold">{kr ? '제1조 (개인정보의 처리 목적)' : '1. Purpose of processing'}</h2>
        <p className="mt-3 text-[16px] text-body">
          {kr
            ? "주식회사 허그닉스(이하 '회사')는 다음의 목적을 위하여 개인정보를 처리합니다. 고객 문의 응대 및 A/S 처리, 안심 리포트 발송 서비스 제공을 목적으로 합니다."
            : 'Hugnics Inc. processes personal data to respond to inquiries, provide after-sales service and deliver safety reports.'}
        </p>
      </section>
    </Container>
  );
});
