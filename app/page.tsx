import Image from "next/image";
import ZoomableBuildingPhoto from "./ZoomableBuildingPhoto";
import BtmLogo from "./BtmLogo";

const floors = [
  { floor: "08", name: "UBK", detail: "UPGRADE BTM KOREA", kind: "BUSINESS", image: "https://images.unsplash.com/photo-1765371512971-9d4da531d004?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=80&w=1200", imageAlt: "책상과 업무 공간이 있는 현대적인 사무실 사진", photoCredit: "Caroline Badran · Unsplash" },
  { floor: "07", name: "타임PLUS학원", detail: "초등 영재관", kind: "EDUCATION", image: "https://images.unsplash.com/photo-1740635341299-3b8e3490f546?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=80&w=1200", imageAlt: "책상과 의자가 놓인 초등학교 교실 사진", photoCredit: "Nathan Cima · Unsplash" },
  { floor: "06", name: "타임학원", detail: "중·고등관", kind: "EDUCATION", image: "https://images.unsplash.com/photo-1719159381962-4170890ada4e?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=80&w=1200", imageAlt: "칠판과 책상이 있는 중고등 교실 사진", photoCredit: "Haseeb Modi · Unsplash" },
  { floor: "05", name: "프리미엄 1:1 PT센터", detail: "다이어트 · 통증 케어 · 자세 개선", kind: "WELLNESS", image: "https://images.unsplash.com/photo-1556817411-92f5ec899a55?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=80&w=1200", imageAlt: "트레이너와 운동 기구가 있는 피트니스 공간 사진", photoCredit: "Victor Freitas · Unsplash" },
  { floor: "04", name: "멘토즈 스터디카페", detail: "집중을 위한 학습 공간", kind: "STUDY", image: "https://images.unsplash.com/photo-1782080226304-b33c0a95a8bc?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=80&w=1200", imageAlt: "책장과 학습 테이블이 있는 조용한 도서관 사진", photoCredit: "Joey Zhou · Unsplash" },
  { floor: "03", name: "움직이는 수학: 밈", detail: "수학 교육", kind: "EDUCATION", image: "https://images.unsplash.com/photo-1758685845906-6f705cde4fb7?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=80&w=1200", imageAlt: "수학 공식이 적힌 칠판 앞의 교사 사진", photoCredit: "Vitaly Gariev · Unsplash" },
  { floor: "02", name: "하둔헤어", detail: "헤어 살롱", kind: "BEAUTY", image: "https://images.unsplash.com/photo-1781450090585-1a511b7066d9?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=80&w=1200", imageAlt: "아치형 거울과 미용 의자, 나무 바닥이 있는 헤어 살롱 사진", photoCredit: "Barney Goodman · Unsplash" },
  { floor: "01", name: "입점 정보 확인 중", detail: "자세한 내용은 문의해 주세요", kind: "COMING SOON", image: "https://images.unsplash.com/photo-1742715362429-93588588b6ea?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=80&w=1200", imageAlt: "큰 유리창이 있는 비어 있는 상가 전면 사진", photoCredit: "Kenny Zhang · Unsplash" },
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
              <Image className="floor-image" src={item.image} alt={item.imageAlt} width={640} height={360} unoptimized />
              <span className="floor-credit">{item.photoCredit}</span>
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

