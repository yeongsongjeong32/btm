import Image from "next/image";
import ZoomableBuildingPhoto from "./ZoomableBuildingPhoto";
import BtmLogo from "./BtmLogo";

const floors = [
  { floor: "08", name: "UBK", detail: "UPGRADE BTM KOREA", kind: "BUSINESS", image: "/images/floors/08-business.svg", imageAlt: "창가 책상과 노트북이 있는 사무 공간" },
  { floor: "07", name: "타임PLUS학원", detail: "초등 영재관", kind: "EDUCATION", image: "/images/floors/07-elementary-academy.svg", imageAlt: "별 그림과 책상이 있는 밝은 초등 교실" },
  { floor: "06", name: "타임학원", detail: "중·고등관", kind: "EDUCATION", image: "/images/floors/06-middle-high-academy.svg", imageAlt: "칠판과 도형이 있는 중고등 수업 공간" },
  { floor: "05", name: "프리미엄 1:1 PT센터", detail: "다이어트 · 통증 케어 · 자세 개선", kind: "WELLNESS", image: "/images/floors/05-pt-studio.svg", imageAlt: "덤벨과 매트가 놓인 퍼스널 트레이닝 공간" },
  { floor: "04", name: "멘토즈 스터디카페", detail: "집중을 위한 학습 공간", kind: "STUDY", image: "/images/floors/04-study-cafe.svg", imageAlt: "책과 스탠드 조명이 놓인 조용한 학습 공간" },
  { floor: "03", name: "움직이는 수학: 밈", detail: "수학 교육", kind: "EDUCATION", image: "/images/floors/03-math-class.svg", imageAlt: "도형과 교구를 활용하는 수학 학습 공간" },
  { floor: "02", name: "하둔헤어", detail: "헤어 살롱", kind: "BEAUTY", image: "/images/floors/02-hair-salon.svg", imageAlt: "거울과 스타일링 의자가 있는 헤어 살롱" },
  { floor: "01", name: "입점 정보 확인 중", detail: "자세한 내용은 문의해 주세요", kind: "COMING SOON", image: "/images/floors/01-retail-space.svg", imageAlt: "새로운 입점을 기다리는 1층 상가 전면" },
];

export default function Home() {
  return (
    <main>
      <div className="snowfall" aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <i key={i} />)}</div>
      <header className="topbar">
        <a className="brand" href="#home" aria-label="BTM 빌딩 홈"><BtmLogo /></a>
        <nav aria-label="주요 메뉴"><a href="#about">빌딩 소개</a><a href="#directory">층별 안내</a><a href="#location">위치 및 문의</a></nav>
        <a className="contact-link" href="tel:+821031312240"><span>임대·방문 문의</span><b>↗</b></a>
      </header>

      <section className="hero" id="home">
        <ZoomableBuildingPhoto />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow light"><span className="eyebrow-mark" /> BTM BUILDING · DONGNAE</p>
          <h1>도시의 가능성이<br /><em>모이는 곳.</em></h1>
          <p className="hero-copy">배움과 일, 일상의 새로운 장면이 이어지는<br className="desktop-break" /> 부산 동래의 복합 공간, BTM 빌딩입니다.</p>
          <a className="hero-button" href="#directory">공간 둘러보기 <span>↓</span></a>
        </div>
        <div className="hero-stamp" aria-hidden="true"><span>BTM</span><small>BUILDING<br />BUSAN · KOREA</small></div>
        <div className="hero-note"><span>BUSAN · DONGNAE-GU</span><span>8 FLOORS OF EVERYDAY</span></div>
      </section>

      <section className="intro section" id="about">
        <div className="intro-label"><span className="eyebrow">01 / THE BUILDING</span></div>
        <div className="intro-main">
          <p className="eyebrow accent">A PLACE FOR WHAT&apos;S NEXT</p>
          <h2>매일의 목적에 맞는 공간,<br /><em>더 가까운 일상의 중심.</em></h2>
          <p className="body-copy">BTM 빌딩은 교육, 건강, 뷰티와 비즈니스가 한곳에 모인 8층 규모의 복합 공간입니다. 필요한 순간에 편하게 찾고, 오래 머물 수 있는 공간을 만들어갑니다.</p>
          <a className="text-link" href="#location">건물 위치 확인하기 <span>↗</span></a>
        </div>
        <div className="intro-stat"><strong>08</strong><span>FLOORS<br />IN DONGNAE</span></div>
      </section>

      <section className="directory section" id="directory">
        <div className="directory-head">
          <div><p className="eyebrow accent">02 / FIND YOUR PLACE</p><h2>층별 안내<span className="heading-period">.</span></h2></div>
          <p>필요한 공간을 층별로 확인해 보세요.<br />입점 현황에 따라 구성은 달라질 수 있습니다.</p>
        </div>
        <figure className="directory-showcase">
          <Image src="/images/btm-representative.svg" alt="부산 동래 BTM 빌딩 전경과 8층 복합공간 소개" width={1600} height={640} />
        </figure>
        <div className="floor-list">
          {floors.map((item) => (
            <article className="floor-row" key={item.floor}>
              <Image className="floor-image" src={item.image} alt={item.imageAlt} width={640} height={360} />
              <span className="floor-top"><span className="floor-number">{item.floor}<small>F</small></span><span className="floor-kind">{item.kind}</span></span>
              <span className="floor-name">{item.name}</span>
              <span className="floor-bottom"><span className="floor-detail">{item.detail}</span><span className="floor-arrow">↗</span></span>
            </article>
          ))}
        </div>
        <p className="directory-footnote"><span>*</span> 1층 입점 및 임대 문의는 아래 연락처로 문의해 주세요.</p>
      </section>

      <section className="visit" id="location">
        <div className="visit-grid-mark" aria-hidden="true">BTM</div>
        <div className="visit-content">
          <p className="eyebrow light"><span className="eyebrow-mark" /> 03 / COME BY</p>
          <h2>가까운 곳에서<br />만나보세요.</h2>
          <p className="visit-address">부산광역시 동래구 여고로51번길 12</p>
          <a className="map-button" href="https://map.naver.com/p/search/부산광역시%20동래구%20여고로51번길%2012" target="_blank" rel="noreferrer">네이버 지도로 길찾기 <span>↗</span></a>
        </div>
        <div className="visit-contact">
          <span className="contact-label">RENTAL & GENERAL INQUIRIES</span>
          <a className="phone" href="tel:+821031312240">010-3131-2240 <span>↗</span></a>
          <a className="email" href="mailto:btm01@naver.com">btm01@naver.com</a>
          <span className="contact-divider" />
          <span className="contact-small">문의 주시면 친절하게 안내해 드립니다.</span>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-top">
          <a className="footer-brand" href="#home"><BtmLogo /></a>
          <div className="footer-info"><p>BTM 빌딩</p><p>부산광역시 동래구 여고로51번길 12</p></div>
          <div className="footer-right"><a href="tel:+821031312240">010-3131-2240</a><a href="mailto:btm01@naver.com">btm01@naver.com</a></div>
        </div>
        <div className="footer-mega" aria-hidden="true">BTM<span>®</span></div>
        <div className="footer-bottom"><span>© 2026 BTM BUILDING. ALL RIGHTS RESERVED.</span><a href="#home">맨 위로 ↑</a></div>
      </footer>
    </main>
  );
}

