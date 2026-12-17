import { useMemo, useState } from 'react'
import './App.css'

const categories = [
  { name: '사료', sub: '건식·습식·자연식', image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=700&q=85' },
  { name: '간식', sub: '트릿·덴탈·수제', image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=700&q=85' },
  { name: '영양제', sub: '관절·피부·장건강', image: 'https://images.unsplash.com/photo-1599443015574-be5fe8a05783?auto=format&fit=crop&w=700&q=85' },
  { name: '산책용품', sub: '하네스·리드·배변', image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=700&q=85' },
  { name: '홈리빙', sub: '쿠션·식기·수납', image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=700&q=85' },
  { name: '장난감', sub: '노즈워크·터그·퍼즐', image: 'https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?auto=format&fit=crop&w=700&q=85' },
]

const products = [
  { id: 1, category: '간식', name: '오늘의 부드러운 덴탈 트릿', option: '닭가슴살 120g', price: 8900, oldPrice: 12800, rating: 4.9, reviews: 328, badge: '22% SALE', image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=900&q=85' },
  { id: 2, category: '사료', name: '데일리 그레인 프리 사료', option: '연어·고구마 2kg', price: 29000, oldPrice: 34000, rating: 4.8, reviews: 214, badge: 'BEST', image: 'https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?auto=format&fit=crop&w=900&q=85' },
  { id: 3, category: '영양제', name: '하루 한 포 장건강 유산균', option: '30포 · 1개월분', price: 32000, oldPrice: 38000, rating: 4.9, reviews: 187, badge: 'NEW', image: 'https://images.unsplash.com/photo-1623387641168-d9803ddd3f35?auto=format&fit=crop&w=900&q=85' },
  { id: 4, category: '홈리빙', name: '포근한 데이 데님 쿠션', option: 'M · 베이지', price: 46000, oldPrice: 52000, rating: 4.7, reviews: 96, badge: 'NEW', image: 'https://images.unsplash.com/photo-1559190394-df5a28aab5c5?auto=format&fit=crop&w=900&q=85' },
  { id: 5, category: '산책용품', name: '에브리데이 클래식 하네스', option: 'S · 코발트 블루', price: 38000, oldPrice: 42000, rating: 4.8, reviews: 142, badge: 'BEST', image: 'https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?auto=format&fit=crop&w=900&q=85' },
  { id: 6, category: '장난감', name: '코튼 노즈워크 미니볼', option: '천연 코튼 100%', price: 15900, oldPrice: 21000, rating: 4.9, reviews: 251, badge: '24% SALE', image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=85' },
]

const Icon = ({ name, size = 20 }) => {
  const paths = {
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
    bag: <><path d="M6 8h12l1 13H5L6 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>,
    arrow: <path d="M5 12h14m-5-5 5 5-5 5"/>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
    chevron: <path d="m9 18 6-6-6-6"/>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function App() {
  const [cartCount, setCartCount] = useState(0)
  const [filter, setFilter] = useState('전체')
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [liked, setLiked] = useState([])

  const visibleProducts = useMemo(() => {
    return products.filter((product) => {
      const categoryMatch = filter === '전체' || product.category === filter
      const searchMatch = !query || `${product.name} ${product.category}`.toLowerCase().includes(query.toLowerCase())
      return categoryMatch && searchMatch
    })
  }, [filter, query])

  const toggleLike = (id) => setLiked((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])

  return (
    <div className="app">
      <div className="notice">
        <span>첫 주문 10% 할인</span>
        <b>WELCOME10</b>
        <button onClick={() => document.getElementById('benefit')?.scrollIntoView({ behavior: 'smooth' })}>혜택 보기</button>
      </div>

      <header className="header">
        <a className="brand" href="#top" aria-label="멍특템샵 홈">
          <img className="brand-logo" src="/images/products/logo3.png" alt="멍특템샵" />
        </a>
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          <a href="#top">HOME</a>
          <a href="#categories">SHOP</a>
          <a href="#benefit">BENEFIT</a>
          <a href="#story">STORY</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button" onClick={() => setSearchOpen(true)} aria-label="검색 열기"><Icon name="search" /></button>
          <button className="icon-button desktop-only" aria-label="회원 정보"><Icon name="user" /></button>
          <button className="icon-button cart" aria-label={`장바구니 ${cartCount}개`}><Icon name="bag" /><span>{cartCount}</span></button>
          <button className="icon-button menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="메뉴 열기"><Icon name="menu" /></button>
        </div>
      </header>

      <section className="top-banner" aria-label="매장 배너">
        <img src="/images/site/베너.jpg" alt="멍특템샵 매장과 반려견" />
      </section>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">GOOD DAYS START WITH MORI</p>
            <h1>반려인의 일상을<br/><em>더 따뜻하게.</em></h1>
            <p className="hero-text">매일 함께하는 시간에 어울리는 사료, 간식, 생활용품을 엄선했습니다.</p>
            <div className="hero-buttons">
              <a className="button dark" href="#products">SHOP NOW <Icon name="arrow" /></a>
              <a className="text-link" href="#story">브랜드 이야기</a>
            </div>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1400&q=90" alt="산책하는 강아지 두 마리" />
            <div className="hero-stamp">DAILY<br/>GOODNESS</div>
          </div>
        </section>

        <section className="benefit" id="benefit">
          <div className="benefit-title">
            <p>MEMBER BENEFIT</p>
            <h2>모리포유와 시작하는 좋은 습관</h2>
          </div>
          <div className="benefit-grid">
            <article><b>01</b><h3>신규 가입 10% 할인</h3><p>첫 주문 시 즉시 적용되는 웰컴 쿠폰</p></article>
            <article><b>02</b><h3>리뷰 포인트 적립</h3><p>포토 리뷰 작성 시 500 포인트 지급</p></article>
            <article><b>03</b><h3>오늘 출발</h3><p>오후 2시 전 주문 시 당일 발송</p></article>
          </div>
        </section>

        <section className="section categories" id="categories">
          <div className="section-heading">
            <div><p>SHOP BY CATEGORY</p><h2>카테고리별 쇼핑</h2></div>
            <a href="#products">전체 보기 <Icon name="arrow" /></a>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <a className="category-card" href="#products" key={category.name} onClick={() => setFilter(category.name === '사료' || category.name === '간식' || category.name === '영양제' ? category.name : '전체')}>
                <div><img src={category.image} alt="" /><span>0{categories.indexOf(category) + 1}</span></div>
                <h3>{category.name}</h3>
                <p>{category.sub}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="story" id="story">
          <div className="story-image"><img src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1200&q=85" alt="반려견과 함께하는 일상" /></div>
          <div className="story-copy">
            <p>OUR PHILOSOPHY</p>
            <h2>좋은 것은 매일의 일상에서 시작됩니다.</h2>
            <p>모리포유는 반려동물의 생애주기와 라이프스타일을 고려해 필요한 것만 고르고 고릅니다. 원료와 생산 과정, 실사용 경험을 꼼꼼히 살핀 제품만 큐레이션합니다.</p>
            <a className="text-link" href="#products">모리포유의 기준 보기</a>
          </div>
        </section>

        <section className="section products" id="products">
          <div className="section-heading">
            <div><p>CURATED FOR EVERYDAY</p><h2>모리포유 추천 제품</h2></div>
            <div className="filter-list" aria-label="상품 필터">
              {['전체', '사료', '간식', '영양제'].map((item) => <button className={filter === item ? 'active' : ''} onClick={() => setFilter(item)} key={item}>{item}</button>)}
            </div>
          </div>
          <div className="product-grid">
            {visibleProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  <span className="badge">{product.badge}</span>
                  <button className={liked.includes(product.id) ? 'heart liked' : 'heart'} onClick={() => toggleLike(product.id)} aria-label="찜하기"><Icon name="heart" /></button>
                  <button className="quick-add" onClick={() => setCartCount((count) => count + 1)}>장바구니 담기</button>
                </div>
                <div className="product-info">
                  <p>{product.category} <span>· {product.option}</span></p>
                  <h3>{product.name}</h3>
                  <div className="rating">★ {product.rating} <span>리뷰 {product.reviews}</span></div>
                  <div className="price"><strong>{product.price.toLocaleString()}원</strong>{product.oldPrice && <del>{product.oldPrice.toLocaleString()}원</del>}</div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#top"><span className="brand-mark">M</span><span><strong>MORI FOR YOU</strong><small>모리포유 펫 라이프</small></span></a>
        <p>좋은 재료와 좋은 시간을 위해.</p>
        <div><a href="#top">이용약관</a><a href="#top">개인정보처리방침</a><a href="#top">고객센터</a></div>
        <small>© 2026 MORI FOR YOU. All rights reserved.</small>
      </footer>

      {searchOpen && (
        <div className="search-overlay" role="dialog" aria-modal="true" aria-label="상품 검색">
          <button className="close" onClick={() => setSearchOpen(false)} aria-label="닫기"><Icon name="close" /></button>
          <div>
            <p>WHAT ARE YOU LOOKING FOR?</p>
            <div className="search-field"><Icon name="search" /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="상품명 또는 카테고리 검색" /></div>
            <button className="button dark" onClick={() => { setSearchOpen(false); document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }) }}>검색 결과 보기</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
