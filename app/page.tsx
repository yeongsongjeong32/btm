import ZoomableBuildingPhoto from "./ZoomableBuildingPhoto";
import BtmLogo from "./BtmLogo";

const floors = [
  { floor: "8F", name: "UBK", detail: "UPGRADE BTM KOREA" },
  { floor: "7F", name: "타임PLUS학원", detail: "초등 영재관" },
  { floor: "6F", name: "타임학원", detail: "중·고등관" },
  { floor: "5F", name: "프리미엄 1:1 PT센터", detail: "다이어트 · 통증 케어 · 자세 개선" },
  { floor: "4F", name: "멘토즈 스터디카페", detail: "집중을 위한 학습 공간" },
  { floor: "3F", name: "움직이는 수학: 밈", detail: "수학 교육" },
  { floor: "2F", name: "하둔헤어", detail: "헤어 살롱" },
  { floor: "1F", name: "입점 정보 확인 중", detail: "자세한 내용은 문의해 주세요" },
];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#home" aria-label="BTM 빌딩 홈"><BtmLogo /></a>
        <nav aria-label="주요 메뉴"><a href="#about">건물 소개</a><a href="#directory">층별 안내</a><a href="#location">오시는 길</a></nav>
        <a className="contact-link" href="tel:+821031312240">전화 문의 <span>↗</span></a>
      </header>

      <section className="hero" id="home">
        <ZoomableBuildingPhoto />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow light">A PLACE TO GROW TOGETHER</p>
          <h1>좋은 공간이<br />좋은 하루를 만듭니다.</h1>
          <p className="hero-copy">일과 쉼, 그리고 새로운 만남이 자연스럽게 이어지는 곳.<br />BTM 빌딩에서 당신의 다음 이야기를 시작하세요.</p>
          <a className="hero-button" href="#about">건물 둘러보기 <span>↓</span></a>
        </div>
        <div className="hero-note"><span>01 — 08</span><span>부산 동래구의 새로운 공간</span></div>
      </section>

      <section className="intro section" id="about">
        <div className="intro-label"><span className="eyebrow">THE BUILDING</span><span className="line" /></div>
        <div className="intro-main"><p className="eyebrow accent">SPACE FOR EVERYDAY</p><h2>도시에 여유를 더하는<br /><em>8층의 새로운 기준.</em></h2><p className="body-copy">BTM 빌딩은 사람과 공간, 일상이 조화롭게 연결되는 도심 속 복합 공간입니다. 세심하게 설계된 공간과 편리한 접근성으로 머무는 모든 순간에 좋은 경험을 전합니다.</p><a className="text-link" href="#directory">층별 공간 살펴보기 <span>↗</span></a></div>
        <div className="intro-stat"><strong>8</strong><span>FLOORS<br />OF POSSIBILITY</span></div>
      </section>

      <section className="directory section" id="directory">
        <div className="directory-head"><div><p className="eyebrow accent">WORKING TOGETHER · BTM TENANTS</p><h2>층별 안내</h2></div><p>필요한 공간을 한눈에 확인해 보세요.<br />층별 구성은 입점 현황에 따라 달라질 수 있습니다.</p></div>
        <div className="floor-list">{floors.map((item) => <a className="floor-row" href="#location" key={item.floor}><span className="floor-number">{item.floor}</span><span className="floor-name">{item.name}</span><span className="floor-detail">{item.detail}</span><span className="floor-arrow">↗</span></a>)}</div>
      </section>

      <section className="visit" id="location"><div className="visit-image" role="img" aria-label="BTM 빌딩 방문 안내" /><div className="visit-content"><p className="eyebrow light">COME AND VISIT</p><h2>방문 및 임대 문의</h2><p>부산광역시 동래구 여고로51번길 12</p><a className="talk-circle" href="mailto:btm01@naver.com">Let’s talk <span>↗</span></a><div className="contact-details"><a className="phone" href="tel:+821031312240">010-3131-2240</a><a className="email" href="mailto:btm01@naver.com">btm01@naver.com</a></div><a className="hero-button" href="https://map.naver.com/p/search/부산광역시%20동래구%20여고로51번길%2012" target="_blank" rel="noreferrer">네이버 지도에서 위치 보기 <span>↗</span></a></div></section>

      <footer className="footer"><div className="footer-top"><a className="footer-brand" href="#home"><BtmLogo /></a><div className="footer-info"><p>BTM 빌딩</p><p>부산광역시 동래구 여고로51번길 12</p></div><div className="footer-right"><a href="tel:+821031312240">010-3131-2240</a><a href="mailto:btm01@naver.com">btm01@naver.com</a></div></div><div className="footer-mega" aria-hidden="true">BTM<span>®</span></div><div className="footer-bottom"><span>© 2026 BTM BUILDING. ALL RIGHTS RESERVED.</span><a href="#home">BACK TO TOP ↑</a></div></footer>
    </main>
  );
}
