import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Menu as MenuIcon, 
  X, 
  Star, 
  Utensils, 
  ShoppingBag, 
  ThumbsUp, 
  ChevronRight, 
  Award, 
  Flame, 
  Navigation,
  MessageSquare,
  ArrowUp
} from 'lucide-react';
import './App.css';

// Import local generated assets
import heroImg from './assets/imren_hero.png';
import lahmacunImg from './assets/imren_lahmacun.png';
import pideImg from './assets/imren_pide.png';
import donerImg from './assets/imren_doner.png';

const MENU_ITEMS = [
  {
    id: 1,
    title: 'Çıtır Lahmacun',
    category: 'lahmacun-pide',
    price: 80,
    desc: 'Taş fırından taze çıkan çıtır çıtır, bol harçlı geleneksel lezzet. Yanında maydanoz, limon ve sumaklı soğan ile.',
    rating: 4.9,
    tag: 'Çok Satan',
    image: lahmacunImg
  },
  {
    id: 2,
    title: 'Kavurmalı Kaşarlı Pide',
    category: 'lahmacun-pide',
    price: 240,
    desc: 'Özel kavrulmuş dana eti ve erimiş bol kaşar peyniriyle hazırlanan efsane Karadeniz usulü çıtır pidemiz.',
    rating: 4.8,
    tag: 'Özel Lezzet',
    image: pideImg
  },
  {
    id: 3,
    title: 'Pilav Üstü Döner',
    category: 'kebap-doner',
    price: 280,
    desc: 'Tane tane tereyağlı pilav üzerinde %100 dana etinden, odun ateşinde pişmiş enfes yaprak döner.',
    rating: 4.9,
    tag: 'Popüler',
    image: donerImg
  },
  {
    id: 4,
    title: 'Adana Kebap (Zırh)',
    category: 'kebap-doner',
    price: 260,
    desc: 'Erkek koyun etinden zırh ile çekilmiş acılı kebap. Közlenmiş biber, domates ve lavaş eşliğinde servis edilir.',
    rating: 4.7,
    tag: 'Geleneksel',
    image: heroImg // Fallback to hero showing kebab
  },
  {
    id: 5,
    title: 'Kuşbaşılı Kaşarlı Pide',
    category: 'lahmacun-pide',
    price: 230,
    desc: 'Özel marine edilmiş dana kuşbaşı etleri ve bol kaşar peynirinin taş fırında mükemmel buluşması.',
    rating: 4.6,
    image: pideImg
  },
  {
    id: 6,
    title: 'Süzme Mercimek Çorbası',
    category: 'corba-salata',
    price: 90,
    desc: 'Tereyağlı sos ve limon ile servis edilen, içinizi ısıtacak sıcacık süzme mercimek çorbası.',
    rating: 4.5,
    image: heroImg
  },
  {
    id: 7,
    title: 'Fırın Sütlaç',
    category: 'tatli',
    price: 100,
    desc: 'Taş fırında üstü nar gibi kızarmış, tam kıvamında geleneksel sütlaç tatlımız.',
    rating: 4.8,
    tag: 'Hafif Tatlı',
    image: lahmacunImg // Fallback
  },
  {
    id: 8,
    title: 'Ev Yapımı Yayık Ayranı',
    category: 'icecekler',
    price: 40,
    desc: 'Buz gibi köpüklü, yemeklerinize eşlik edecek en güzel doğal yayık ayranı.',
    rating: 4.9,
    image: donerImg // Fallback
  },
  {
    id: 9,
    title: 'Şalgam Suyu (Acılı/Acısız)',
    category: 'icecekler',
    price: 40,
    desc: 'Adana usulü, kebabın yanında içilecek ferahlatıcı geleneksel şalgam suyu.',
    rating: 4.7,
    image: heroImg
  }
];

const INITIAL_REVIEWS = [
  {
    id: 1,
    name: 'Kübra Sarı',
    role: 'Yerel Rehber',
    avatarClass: 'purple',
    stars: 5,
    text: 'Mahallemizin muhteşem kebapçısı. Biz lahmacununa ve kaşarlı kavurmalı pidesine bayılıyoruz. Esnaf da çok saygılı. Eve servis var, hızlıca teslim ediyorlar. Müdavimiyiz, kesinlikle öneriyoruz. 👍 Hayırlı helal bol kazançlarınız olsun 🤲',
    time: '6 ay önce'
  },
  {
    id: 2,
    name: 'Volkan Özdemir',
    role: 'Yerel Rehber',
    avatarClass: 'blue',
    stars: 5,
    text: 'Bu fiyata yiyebileceğiniz en lezzetli lahmacun ve pide burada. Kavurma kaşarlı pideyi özellikle tavsiye ederim, harika pişiyor. Malzemesi bol ve çok lezzetli.',
    time: '1 yıl önce'
  },
  {
    id: 3,
    name: 'Ahmet Yılmaz',
    role: 'Müşteri',
    avatarClass: 'orange',
    stars: 5,
    text: 'Üsküdar\'da esnaflığı da yemeği de düzgün nadir yerlerden. Paket servisleri inanılmaz hızlı, lahmacunlar eve ulaştığında hala sıcaktan buharı üstündeydi. Ellerinize sağlık.',
    time: '2 ay önce'
  }
];

function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [activeSection, setActiveSection] = useState('home');
  
  // Interactive Review Form State
  const [newReview, setNewReview] = useState({ name: '', text: '', stars: 5 });
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      // Check active section
      const sections = ['home', 'hakkimizda', 'menu', 'yorumlar', 'iletisim'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!newReview.name || !newReview.text) return;

    const newObj = {
      id: reviews.length + 1,
      name: newReview.name,
      role: 'Müşteri',
      avatarClass: ['purple', 'blue', 'orange'][Math.floor(Math.random() * 3)],
      stars: newReview.stars,
      text: newReview.text,
      time: 'Şimdi'
    };

    setReviews([newObj, ...reviews]);
    setReviewSubmitted(true);
    setNewReview({ name: '', text: '', stars: 5 });
    
    setTimeout(() => {
      setReviewSubmitted(false);
    }, 4000);
  };

  const filteredMenuItems = activeCategory === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="header-container">
          <a href="#home" className="logo-link">
            <Utensils className="logo-icon" />
            <div>
              <span className="logo-text">İmren Kebap</span>
              <span className="logo-subtitle">Üsküdar</span>
            </div>
          </a>

          <nav>
            <ul className="nav-links">
              <li>
                <a 
                  href="#home" 
                  className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
                >
                  Ana Sayfa
                </a>
              </li>
              <li>
                <a 
                  href="#hakkimizda" 
                  className={`nav-link ${activeSection === 'hakkimizda' ? 'active' : ''}`}
                >
                  Hakkımızda
                </a>
              </li>
              <li>
                <a 
                  href="#menu" 
                  className={`nav-link ${activeSection === 'menu' ? 'active' : ''}`}
                >
                  Menü
                </a>
              </li>
              <li>
                <a 
                  href="#yorumlar" 
                  className={`nav-link ${activeSection === 'yorumlar' ? 'active' : ''}`}
                >
                  Yorumlar
                </a>
              </li>
              <li>
                <a 
                  href="#iletisim" 
                  className={`nav-link ${activeSection === 'iletisim' ? 'active' : ''}`}
                >
                  İletişim
                </a>
              </li>
            </ul>
          </nav>

          <div className="header-actions">
            <a href="tel:02163104432" className="phone-btn">
              <Phone size={16} />
              <span>(0216) 310 44 32</span>
            </a>
            <a href="#iletisim" className="order-btn">
              Sipariş Ver
            </a>
          </div>

          <button 
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Menüyü Aç"
          >
            <MenuIcon size={24} />
          </button>
        </div>
      </header>

      {/* Mobile Menu Sidebar */}
      <div className={`mobile-nav-overlay ${mobileMenuOpen ? 'open' : ''}`} onClick={() => setMobileMenuOpen(false)} />
      <div className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-nav-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Utensils className="logo-icon" />
            <span className="logo-text" style={{ fontSize: '1.3rem' }}>İmren Kebap</span>
          </div>
          <button onClick={() => setMobileMenuOpen(false)}>
            <X size={24} />
          </button>
        </div>
        <ul className="mobile-nav-links">
          <li>
            <a href="#home" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Ana Sayfa</a>
          </li>
          <li>
            <a href="#hakkimizda" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Hakkımızda</a>
          </li>
          <li>
            <a href="#menu" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Menü</a>
          </li>
          <li>
            <a href="#yorumlar" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Yorumlar</a>
          </li>
          <li>
            <a href="#iletisim" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>İletişim</a>
          </li>
        </ul>
        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <a href="tel:02163104432" className="phone-btn" style={{ justifyContent: 'center' }}>
            <Phone size={16} />
            <span>(0216) 310 44 32</span>
          </a>
          <a href="#iletisim" className="order-btn" style={{ textAlign: 'center' }} onClick={() => setMobileMenuOpen(false)}>
            Sipariş Ver
          </a>
        </div>
      </div>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-tag">
              <Flame size={16} />
              <span>Odun Ateşinde Taş Fırın Lezzeti</span>
            </div>
            <h1 className="hero-title">
              Üsküdar'ın Samimi Lezzet Durağı: <br />
              <span>İmren Kebap</span>
            </h1>
            <p className="hero-description">
              Yılların esnaf birikimiyle çıtır lahmacun, nefis Karadeniz pideleri ve odun ateşinde nar gibi kızaran döner çeşitlerimizi en samimi mahalle sofrası sıcaklığında sunuyoruz.
            </p>
            <div className="hero-cta">
              <a href="#menu" className="cta-primary">
                <ShoppingBag size={18} />
                <span>Menüyü İncele</span>
              </a>
              <a href="tel:02163104432" className="cta-secondary">
                <Phone size={18} />
                <span>Sipariş Ver: (0216) 310 44 32</span>
              </a>
            </div>
          </div>
          <div className="hero-image-wrapper">
            <img 
              src={heroImg} 
              alt="İmren Kebap Yemek Masası" 
              className="hero-image" 
            />
            <div className="hero-badge">
              <div className="badge-stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="var(--accent)" color="var(--accent)" />
                ))}
              </div>
              <div className="badge-text">
                <span className="badge-rating">4.7 Puan</span>
                <span className="badge-reviews"> (134 Google Yorumu)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section id="hakkimizda" className="highlights-section">
        <div className="section-container">
          <div className="section-header">
            <span className="section-tag">Neden İmren Kebap?</span>
            <h2 className="section-title">Mahallemizin Güvenilir Esnafı</h2>
            <p className="section-desc">
              Üsküdar Selami Ali Mahallesi'nde güler yüzlü ekibimiz ve taze malzemelerimizle her damak tadına hitap eden geleneksel lezzetler sunuyoruz.
            </p>
          </div>
          
          <div className="highlights-grid">
            <div className="highlight-card">
              <div className="highlight-icon-box">
                <Utensils size={28} />
              </div>
              <h3 className="highlight-title">İçeride Servis</h3>
              <p className="highlight-desc">
                Sıcak, temiz ve samimi salonumuzda sevdiklerinizle birlikte lezzetli anlar geçirebilirsiniz.
              </p>
            </div>

            <div className="highlight-card">
              <div className="highlight-icon-box">
                <ShoppingBag size={28} />
              </div>
              <h3 className="highlight-title">Hızlı Paket Servis</h3>
              <p className="highlight-desc">
                Üsküdar geneline sıcacık çıtır lahmacun ve pideleri hızlı motorcularımızla teslim ediyoruz.
              </p>
            </div>

            <div className="highlight-card">
              <div className="highlight-icon-box">
                <ThumbsUp size={28} />
              </div>
              <h3 className="highlight-title">Temassız Teslimat</h3>
              <p className="highlight-desc">
                Hijyen kurallarına en üst düzeyde önem veriyor, kapıda temassız ödeme ve güvenli teslimat sunuyoruz.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="menu-section">
        <div className="section-container">
          <div className="section-header">
            <span className="section-tag">Zengin Menümüz</span>
            <h2 className="section-title">En Sevilen Lezzetlerimiz</h2>
            <p className="section-desc">
              Tamamen taze malzemelerden hazırlanan pide, lahmacun ve kebap seçeneklerimize göz atın. Her cebe uygun fiyatlar!
            </p>
          </div>

          <div className="menu-tabs">
            <button 
              className={`menu-tab ${activeCategory === 'all' ? 'active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              Tüm Menü
            </button>
            <button 
              className={`menu-tab ${activeCategory === 'lahmacun-pide' ? 'active' : ''}`}
              onClick={() => setActiveCategory('lahmacun-pide')}
            >
              Lahmacun & Pide
            </button>
            <button 
              className={`menu-tab ${activeCategory === 'kebap-doner' ? 'active' : ''}`}
              onClick={() => setActiveCategory('kebap-doner')}
            >
              Kebap & Döner
            </button>
            <button 
              className={`menu-tab ${activeCategory === 'corba-salata' ? 'active' : ''}`}
              onClick={() => setActiveCategory('corba-salata')}
            >
              Çorba & Yan Ürünler
            </button>
            <button 
              className={`menu-tab ${activeCategory === 'icecekler' ? 'active' : ''}`}
              onClick={() => setActiveCategory('icecekler')}
            >
              İçecekler
            </button>
          </div>

          <div className="menu-grid">
            {filteredMenuItems.map((item) => (
              <article key={item.id} className="menu-card">
                <div className="menu-image-box">
                  <img src={item.image} alt={item.title} className="menu-img" />
                  {item.tag && <span className="menu-tag">{item.tag}</span>}
                </div>
                <div className="menu-card-content">
                  <div className="menu-title-row">
                    <h3 className="menu-item-title">{item.title}</h3>
                    <span className="menu-item-price">₺{item.price}</span>
                  </div>
                  <p className="menu-item-desc">{item.desc}</p>
                  
                  <div className="menu-card-footer">
                    <div className="menu-rating">
                      <Star size={14} />
                      <span>{item.rating}</span>
                    </div>
                    <a href="tel:02163104432" className="menu-order-now">
                      <span>Sipariş Et</span>
                      <ChevronRight size={14} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="yorumlar" className="reviews-section">
        <div className="section-container">
          <div className="section-header">
            <span className="section-tag">Müşteri Deneyimleri</span>
            <h2 className="section-title">Ziyaretçi Yorumları</h2>
            <p className="section-desc">
              Müşterilerimizin gözünden lezzetlerimiz ve hizmetimiz hakkında yapılan değerlendirmeler.
            </p>
          </div>

          <div className="reviews-grid">
            {reviews.map((review) => (
              <div key={review.id} className="review-card">
                <MessageSquare className="quote-icon" />
                <div>
                  <div className="review-stars">
                    {[...Array(review.stars)].map((_, i) => (
                      <Star key={i} size={16} fill="var(--accent)" color="var(--accent)" />
                    ))}
                  </div>
                  <p className="review-text">"{review.text}"</p>
                </div>
                
                <div className="review-author">
                  <div className={`author-avatar ${review.avatarClass}`}>
                    {review.name.charAt(0)}
                  </div>
                  <div className="author-info">
                    <span className="author-name">{review.name}</span>
                    <span className="author-meta">
                      {review.role} • {review.time}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive review submission */}
          <div style={{ maxWidth: '600px', margin: '4rem auto 0', backgroundColor: 'var(--bg-warm)', padding: '2.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
            <h3 style={{ marginBottom: '1rem', textAlign: 'center', fontFamily: 'Outfit, sans-serif', fontWeight: 700 }}>İmren Kebap'ı Değerlendirin</h3>
            
            {reviewSubmitted ? (
              <div style={{ backgroundColor: 'rgba(201,44,44,0.08)', color: 'var(--primary)', padding: '1rem', borderRadius: 'var(--radius-sm)', textAlign: 'center', fontWeight: 600 }}>
                Yorumunuz ve değerlendirmeniz için çok teşekkür ederiz! Sitemizde başarıyla listelendi.
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', textAlign: 'left' }}>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <div style={{ flex: '1', minWidth: '200px' }}>
                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.4rem' }}>Adınız Soyadınız</label>
                    <input 
                      type="text" 
                      value={newReview.name}
                      onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                      placeholder="Örn. Caner Koç"
                      style={{ width: '100%', padding: '0.7rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', backgroundColor: '#fff', outline: 'none' }}
                      required
                    />
                  </div>
                  <div style={{ width: '120px' }}>
                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.4rem' }}>Puanınız</label>
                    <select 
                      value={newReview.stars}
                      onChange={(e) => setNewReview({ ...newReview, stars: parseInt(e.target.value) })}
                      style={{ width: '100%', padding: '0.7rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', backgroundColor: '#fff', outline: 'none' }}
                    >
                      <option value="5">5 Yıldız ⭐⭐⭐⭐⭐</option>
                      <option value="4">4 Yıldız ⭐⭐⭐⭐</option>
                      <option value="3">3 Yıldız ⭐⭐⭐</option>
                      <option value="2">2 Yıldız ⭐⭐</option>
                      <option value="1">1 Yıldız ⭐</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.4rem' }}>Yorumunuz</label>
                  <textarea 
                    value={newReview.text}
                    onChange={(e) => setNewReview({ ...newReview, text: e.target.value })}
                    placeholder="Deneyimlerinizi buraya yazın..."
                    rows="3"
                    style={{ width: '100%', padding: '0.7rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', backgroundColor: '#fff', outline: 'none', resize: 'vertical' }}
                    required
                  />
                </div>
                <button type="submit" className="order-btn" style={{ padding: '0.8rem', fontSize: '1rem', width: '100%' }}>
                  Yorumu Gönder
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Contact & Map Section */}
      <section id="iletisim" className="contact-section">
        <div className="section-container">
          <div className="contact-grid">
            <div className="contact-info-panel">
              <span className="section-tag">Ulaşım & Sipariş</span>
              <h2 className="section-title">Selami Ali'deki Eviniz</h2>
              <p className="section-desc">
                Bizi Üsküdar'da ziyaret edin veya hemen telefonla sipariş verin. Sıcak sıcak kapınıza ulaştıralım!
              </p>

              <div className="info-cards">
                <div className="info-card">
                  <MapPin className="info-icon-box" />
                  <h4>Adresimiz</h4>
                  <p>Selami Ali Mahallesi, Şht. Asteğmen Halil Ögel Sk. No:5, 34664 Üsküdar/İstanbul</p>
                </div>

                <div className="info-card">
                  <Phone className="info-icon-box" />
                  <h4>Telefon Sipariş</h4>
                  <p>Hemen Arayın:<br /><strong style={{ color: 'var(--primary)', fontSize: '1.1rem' }}>(0216) 310 44 32</strong></p>
                </div>

                <div className="info-card">
                  <Clock className="info-icon-box" />
                  <h4>Çalışma Saatleri</h4>
                  <p>Hafta İçi - Hafta Sonu:<br /><strong>11:00 - 22:00</strong></p>
                </div>

                <div className="info-card">
                  <Award className="info-icon-box" />
                  <h4>Fiyat Seviyesi</h4>
                  <p>Kişi başı yaklaşık ₺200 - ₺400 arası uygun menüler.</p>
                </div>
              </div>
            </div>

            <div className="map-container">
              {/* Fallback interactive look styled map placeholder */}
              <div className="map-placeholder">
                <MapPin size={40} color="var(--primary)" style={{ marginBottom: '1rem' }} />
                <h4 style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: '1.2rem' }}>İmren Kebap Üsküdar</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '300px', marginTop: '0.5rem' }}>
                  Selami Ali Mahallesi, Asteğmen Halil Ögel Sokak'tayız.
                </p>
                <div className="map-overlay">
                  <h5>Hızlı Harita Tarifi</h5>
                  <p>Üsküdar Meydanı'na 10 dakika yürüme mesafesinde, Selami Ali Çarşı bölgesindeyiz.</p>
                  <a 
                    href="https://www.google.com/maps/place/%C4%B0mren+Kebap/@41.027024,29.0278517,745m/data=!3m2!1e3!4b1!4m6!3m5!1s0x14cab7ee3b490f29:0xa7d96d1da213c780!8m2!3d41.027024!4d29.030432!16s%2Fg%2F1v4lzffd?entry=ttu" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="direction-btn"
                  >
                    <Navigation size={14} />
                    <span>Yol Tarifi Al</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <h3>İmren Kebap</h3>
            <p>Üsküdar Selami Ali'de geleneksel çıtır lahmacun ve pidelerimizi, en taze etlerle odun ateşinde pişirerek evlerinize ve sofralarınıza taşıyoruz.</p>
            <span className="footer-tagline">"Mahallenizin Lezzet Durağı"</span>
          </div>

          <div>
            <h4 className="footer-title">Hızlı Menü</h4>
            <ul className="footer-links">
              <li><a href="#home">Ana Sayfa</a></li>
              <li><a href="#hakkimizda">Hakkımızda</a></li>
              <li><a href="#menu">Lezzetlerimiz (Menü)</a></li>
              <li><a href="#yorumlar">Müşteri Yorumları</a></li>
              <li><a href="#iletisim">İletişim & Sipariş</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Sipariş Bilgileri</h4>
            <ul className="footer-contact">
              <li>
                <Phone size={18} />
                <span>(0216) 310 44 32</span>
              </li>
              <li>
                <MapPin size={18} />
                <span>Selami Ali, Şht. Asteğmen Halil Ögel Sk. No:5, Üsküdar/İstanbul</span>
              </li>
              <li>
                <Clock size={18} />
                <span>Her gün: 11:00 - 22:00 saatleri arası servis.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="copyright">
          <p>© {new Date().getFullYear()} İmren Kebap Üsküdar. Tüm Hakları Saklıdır.</p>
          <p>Tasarım & Yazılım: Antigravity AI</p>
        </div>
      </footer>

      {/* Back to Top */}
      {showScrollTop && (
        <a href="#home" className="back-to-top" aria-label="Yukarı Çık">
          <ArrowUp size={20} />
        </a>
      )}
    </>
  );
}

export default App;
