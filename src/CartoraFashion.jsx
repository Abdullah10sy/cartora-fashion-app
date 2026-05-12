import { useState, useEffect, useRef, useCallback } from 'react';

const PRODUCTS = {
  mensCasual: [
    { id: 1, name: 'Classic Crew Neck Tee', category: 'Crew Neck', price: 1299, originalPrice: 1799, rating: 4.8, reviews: 124, badge: 'Bestseller', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80' },
    { id: 2, name: 'Essential V-Neck Tee', category: 'V Neck', price: 1199, originalPrice: 1599, rating: 4.6, reviews: 89, badge: 'New', img: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&q=80' },
    { id: 3, name: 'Slim Fit Polo Tee', category: 'Polo Neck', price: 1499, originalPrice: 1999, rating: 4.7, reviews: 203, badge: 'Trending', img: 'https://images.unsplash.com/photo-1598032895397-b9472444bf93?w=400&q=80' },
    { id: 4, name: 'Oversized Graphic Tee', category: 'Graphic Tee', price: 1399, originalPrice: 1799, rating: 4.9, reviews: 312, badge: 'Hot', img: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400&q=80' },
    { id: 5, name: 'Muscle Fit Sleeveless', category: 'Sleeveless', price: 999, originalPrice: 1399, rating: 4.5, reviews: 67, badge: null, img: 'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=400&q=80' },
    { id: 6, name: 'Longline Relaxed Tee', category: 'Longline', price: 1599, originalPrice: 2099, rating: 4.7, reviews: 156, badge: 'Popular', img: 'https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=400&q=80' },
    { id: 7, name: 'Henley Neck Tee', category: 'Henley', price: 1349, originalPrice: 1749, rating: 4.6, reviews: 98, badge: null, img: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&q=80' },
    { id: 8, name: 'Pocket Detail Tee', category: 'Pocket Tee', price: 1249, originalPrice: 1649, rating: 4.4, reviews: 44, badge: 'New', img: 'https://images.unsplash.com/photo-1613852348851-df1739db8201?w=400&q=80' },
  ],
  womens: [
    { id: 101, name: 'Oversized Cloud Hoodie', category: 'Hoodies', price: 2499, originalPrice: 3199, rating: 4.9, reviews: 287, badge: 'Bestseller', img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80' },
    { id: 102, name: 'Minimal Crop Top', category: 'Crop Tops', price: 899, originalPrice: 1299, rating: 4.7, reviews: 193, badge: 'Trending', img: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&q=80' },
    { id: 103, name: 'Co-ord Set Pastel', category: 'Co-ord Sets', price: 3499, originalPrice: 4499, rating: 4.8, reviews: 134, badge: 'New', img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&q=80' },
    { id: 104, name: 'Korean Style Dress', category: 'Korean Fashion', price: 2799, originalPrice: 3599, rating: 4.6, reviews: 221, badge: 'Hot', img: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400&q=80' },
    { id: 105, name: 'Streetwear Jogger Set', category: 'Streetwear', price: 2999, originalPrice: 3799, rating: 4.8, reviews: 167, badge: 'Popular', img: 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=400&q=80' },
    { id: 106, name: 'Lounge Wear Set', category: 'Lounge Wear', price: 1999, originalPrice: 2699, rating: 4.5, reviews: 89, badge: null, img: 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=400&q=80' },
    { id: 107, name: 'Floral Midi Dress', category: 'Dresses', price: 2299, originalPrice: 2999, rating: 4.7, reviews: 312, badge: 'Trending', img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80' },
    { id: 108, name: 'Denim Wide Leg', category: 'Denim Wear', price: 2699, originalPrice: 3499, rating: 4.6, reviews: 145, badge: null, img: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&q=80' },
  ],
  accessories: [
    { id: 201, name: 'Minimal Steel Watch', category: 'Watches', price: 4999, originalPrice: 6499, rating: 4.9, reviews: 423, badge: 'Premium', img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80' },
    { id: 202, name: 'Classic Snapback Cap', category: 'Caps', price: 799, originalPrice: 1199, rating: 4.5, reviews: 167, badge: 'New', img: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&q=80' },
    { id: 203, name: 'Gold Chain Necklace', category: 'Chains', price: 1499, originalPrice: 1999, rating: 4.7, reviews: 234, badge: 'Trending', img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80' },
    { id: 204, name: 'Retro Aviator Sunglasses', category: 'Sunglasses', price: 1299, originalPrice: 1799, rating: 4.8, reviews: 312, badge: 'Bestseller', img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80' },
    { id: 205, name: 'Premium Leather Sneakers', category: 'Sneakers', price: 5999, originalPrice: 7999, rating: 4.9, reviews: 189, badge: 'Hot', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80' },
    { id: 206, name: 'Canvas Tote Bag', category: 'Tote Bags', price: 1099, originalPrice: 1499, rating: 4.6, reviews: 98, badge: null, img: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=400&q=80' },
  ],
};

const TRENDING = [
  { id: 301, name: 'White Oversized Tee', price: 1599, originalPrice: 2099, rating: 4.9, reviews: 512, img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80', tag: '#1 Trending' },
  { id: 302, name: 'Monochrome Set', price: 3299, originalPrice: 4299, rating: 4.8, reviews: 287, img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80', tag: 'Viral Pick' },
  { id: 303, name: 'Silver Chain Stack', price: 1899, originalPrice: 2499, rating: 4.7, reviews: 198, img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80', tag: 'Celeb Pick' },
  { id: 304, name: 'Street Cargo Pants', price: 2799, originalPrice: 3599, rating: 4.8, reviews: 341, img: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&q=80', tag: 'Fast Selling' },
];

const TESTIMONIALS = [
  { name: 'Aarav Mehta', location: 'Mumbai', rating: 5, text: 'Cartora completely transformed my wardrobe. The quality is unmatched and the delivery was lightning fast. My new go-to fashion destination!', avatar: 'AM' },
  { name: 'Priya Sharma', location: 'Delhi', rating: 5, text: 'Finally a brand that understands Gen-Z fashion. The co-ord sets are perfection and the packaging is so premium. Obsessed with every piece!', avatar: 'PS' },
  { name: 'Karthik Rajan', location: 'Chennai', rating: 5, text: 'The oversized tees are genuinely top-tier. Fabric feels incredible, fits perfectly. I\'ve already ordered 4 times and every experience has been flawless.', avatar: 'KR' },
  { name: 'Zara Ahmed', location: 'Bangalore', rating: 5, text: 'Love the minimal aesthetic of this brand. Everything feels curated and intentional. The Korean fashion section is my absolute favourite!', avatar: 'ZA' },
];

function StarRating({ rating }) {
  return (
    <div style={{ display: 'flex', gap: '2px', alignItems: 'center' }}>
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} width="12" height="12" viewBox="0 0 24 24" fill={s <= Math.floor(rating) ? '#1a1a1a' : s - 0.5 <= rating ? 'url(#half)' : 'none'} stroke="#1a1a1a" strokeWidth="2">
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
    </div>
  );
}

function ProductCard({ product, onAddCart, onWishlist, wishlisted, onQuickView }) {
  const [hovered, setHovered] = useState(false);
  const discount = Math.round((1 - product.price / product.originalPrice) * 100);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#fff',
        borderRadius: '16px',
        overflow: 'hidden',
        border: '1px solid #f0f0f0',
        transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: hovered ? '0 20px 60px rgba(0,0,0,0.1)' : '0 2px 12px rgba(0,0,0,0.04)',
        cursor: 'pointer',
        position: 'relative',
      }}
    >
      <div style={{ position: 'relative', overflow: 'hidden', paddingBottom: '110%' }}>
        <img
          src={product.img}
          alt={product.name}
          style={{
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s cubic-bezier(0.4,0,0.2,1)',
            transform: hovered ? 'scale(1.05)' : 'scale(1)',
          }}
        />
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          background: 'linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.25) 100%)',
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.3s',
        }} />
        {product.badge && (
          <div style={{
            position: 'absolute', top: '12px', left: '12px',
            background: '#1a1a1a', color: '#fff',
            fontSize: '10px', fontWeight: 600, letterSpacing: '0.08em',
            padding: '4px 10px', borderRadius: '20px',
            textTransform: 'uppercase',
          }}>{product.badge}</div>
        )}
        <div style={{
          position: 'absolute', top: '12px', right: '12px',
          background: '#ff4d4d', color: '#fff',
          fontSize: '10px', fontWeight: 700,
          padding: '4px 8px', borderRadius: '20px',
        }}>-{discount}%</div>
        <button
          onClick={(e) => { e.stopPropagation(); onWishlist(product.id); }}
          style={{
            position: 'absolute', bottom: '12px', right: '12px',
            background: 'rgba(255,255,255,0.95)',
            border: 'none', borderRadius: '50%',
            width: '36px', height: '36px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'scale(1)' : 'scale(0.8)',
            transition: 'all 0.2s',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill={wishlisted ? '#e53935' : 'none'} stroke={wishlisted ? '#e53935' : '#1a1a1a'} strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onQuickView(product); }}
          style={{
            position: 'absolute', bottom: '12px', left: '12px',
            background: 'rgba(255,255,255,0.95)',
            border: 'none', borderRadius: '20px',
            padding: '8px 14px',
            fontSize: '11px', fontWeight: 600, letterSpacing: '0.04em',
            cursor: 'pointer',
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'translateY(0)' : 'translateY(8px)',
            transition: 'all 0.2s',
            color: '#1a1a1a',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          }}
        >Quick View</button>
      </div>
      <div style={{ padding: '16px' }}>
        <p style={{ fontSize: '10px', color: '#999', textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 4px', fontWeight: 600 }}>{product.category}</p>
        <h4 style={{ fontSize: '14px', fontWeight: 600, color: '#1a1a1a', margin: '0 0 8px', lineHeight: 1.3 }}>{product.name}</h4>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
          <StarRating rating={product.rating} />
          <span style={{ fontSize: '11px', color: '#999' }}>({product.reviews})</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <span style={{ fontSize: '16px', fontWeight: 700, color: '#1a1a1a' }}>₹{product.price.toLocaleString()}</span>
            <span style={{ fontSize: '12px', color: '#bbb', textDecoration: 'line-through', marginLeft: '6px' }}>₹{product.originalPrice.toLocaleString()}</span>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); onAddCart(product); }}
            style={{
              background: hovered ? '#1a1a1a' : '#f5f5f5',
              color: hovered ? '#fff' : '#1a1a1a',
              border: 'none', borderRadius: '8px',
              padding: '8px 14px',
              fontSize: '11px', fontWeight: 600, letterSpacing: '0.04em',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

function SectionHeader({ label, title, subtitle }) {
  return (
    <div style={{ textAlign: 'center', marginBottom: '48px' }}>
      <p style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#999', fontWeight: 600, margin: '0 0 12px' }}>{label}</p>
      <h2 style={{ fontSize: 'clamp(28px,4vw,48px)', fontWeight: 700, color: '#1a1a1a', margin: '0 0 16px', lineHeight: 1.15, letterSpacing: '-0.02em', fontFamily: "'Playfair Display', Georgia, serif" }}>{title}</h2>
      {subtitle && <p style={{ fontSize: '15px', color: '#888', maxWidth: '500px', margin: '0 auto', lineHeight: 1.7 }}>{subtitle}</p>}
    </div>
  );
}

export default function CartoraFashion() {
  const [activeNav, setActiveNav] = useState('home');
  const [cartItems, setCartItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [quickView, setQuickView] = useState(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginMode, setLoginMode] = useState('login');
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('mens');
  const [notification, setNotification] = useState(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '' });
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('#1a1a1a');
  const heroRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showNotification = useCallback((msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 2500);
  }, []);

  const addToCart = useCallback((product) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { ...product, qty: 1 }];
    });
    showNotification(`${product.name} added to cart!`);
  }, [showNotification]);

  const toggleWishlist = useCallback((id) => {
    setWishlist((prev) => {
      const next = prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id];
      showNotification(next.includes(id) ? 'Added to wishlist!' : 'Removed from wishlist');
      return next;
    });
  }, [showNotification]);

  const removeFromCart = (id) => setCartItems((prev) => prev.filter((i) => i.id !== id));
  const cartTotal = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const cartCount = cartItems.reduce((sum, i) => sum + i.qty, 0);

  const allProducts = [...PRODUCTS.mensCasual, ...PRODUCTS.womens, ...PRODUCTS.accessories];
  const filteredProducts = searchQuery.length > 1
    ? allProducts.filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  const NAV_LINKS = [
    { id: 'mens', label: 'Men' },
    { id: 'womens', label: 'Women' },
    { id: 'accessories', label: 'Accessories' },
    { id: 'collections', label: 'Collections' },
    { id: 'sale', label: 'Sale' },
  ];

  const sectionProducts = activeSection === 'mens' ? PRODUCTS.mensCasual : activeSection === 'womens' ? PRODUCTS.womens : PRODUCTS.accessories;

  const handleNavClick = (link) => {
    setActiveNav(link.id);
    if (['mens', 'womens', 'accessories'].includes(link.id)) {
      setActiveSection(link.id);
    }
    const targetId = link.id === 'sale' ? 'sale' : 'collections';
    const target = document.getElementById(targetId);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubscribe = () => {
    if (newsletterEmail.trim().length === 0) {
      showNotification('Please enter a valid email.');
      return;
    }
    showNotification(`Subscribed with ${newsletterEmail}!`);
    setNewsletterEmail('');
  };

  const handleAuthSubmit = () => {
    if (!authForm.email || !authForm.password || (loginMode === 'signup' && !authForm.name)) {
      showNotification('Please fill out all fields.');
      return;
    }
    if (loginMode === 'login') {
      showNotification(`Welcome back, ${authForm.email.split('@')[0]}!`);
    } else {
      showNotification(`Account created for ${authForm.name}!`);
    }
    setLoginOpen(false);
  };

  const openQuickView = (product) => {
    setSelectedSize('M');
    setSelectedColor('#1a1a1a');
    setQuickView(product);
  };

  return (
    <div style={{ fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif", background: '#fafafa', minHeight: '100vh', color: '#1a1a1a' }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Playfair+Display:wght@400;600;700&display=swap" rel="stylesheet" />

      <div style={{ position: 'fixed', bottom: '24px', left: '50%', transform: `translateX(-50%) translateY(${notification ? '0' : '80px'})`, background: '#1a1a1a', color: '#fff', padding: '12px 24px', borderRadius: '40px', fontSize: '13px', fontWeight: 500, zIndex: 9999, transition: 'transform 0.3s cubic-bezier(0.4,0,0.2,1)', whiteSpace: 'nowrap', boxShadow: '0 8px 32px rgba(0,0,0,0.2)', pointerEvents: 'none' }}>{notification}</div>

      <div style={{ background: '#1a1a1a', color: '#fff', textAlign: 'center', padding: '10px', fontSize: '12px', letterSpacing: '0.08em' }}>
        🚀 FREE SHIPPING ON ORDERS ABOVE ₹999 &nbsp;|&nbsp; USE CODE <strong>CARTORA15</strong> FOR 15% OFF
      </div>

      <nav style={{ position: 'sticky', top: 0, zIndex: 1000, background: scrolled ? 'rgba(255,255,255,0.96)' : '#fff', backdropFilter: scrolled ? 'blur(20px)' : 'none', borderBottom: `1px solid ${scrolled ? '#e8e8e8' : '#f0f0f0'}`, transition: 'all 0.3s', boxShadow: scrolled ? '0 4px 24px rgba(0,0,0,0.06)' : 'none' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }} onClick={() => { setActiveNav('home'); heroRef.current?.scrollIntoView({ behavior: 'smooth' }); }}>
            <div style={{ width: '32px', height: '32px', background: '#1a1a1a', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: '#fff', fontSize: '14px', fontWeight: 800, letterSpacing: '-0.05em' }}>C</span>
            </div>
            <span style={{ fontSize: '20px', fontWeight: 800, letterSpacing: '-0.04em', color: '#1a1a1a', fontFamily: "'Playfair Display', serif" }}>Cartora</span>
          </div>

          <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href="#"
                onClick={(e) => { e.preventDefault(); handleNavClick(link); }}
                style={{
                  fontSize: '13px',
                  fontWeight: 500,
                  letterSpacing: '0.04em',
                  color: '#1a1a1a',
                  textDecoration: 'none',
                  paddingBottom: '4px',
                  borderBottom: `2px solid ${activeNav === link.id ? '#1a1a1a' : 'transparent'}`,
                  transition: 'border-color 0.2s',
                }}
                onMouseEnter={(e) => e.currentTarget.style.borderBottomColor = '#1a1a1a'}
                onMouseLeave={(e) => e.currentTarget.style.borderBottomColor = activeNav === link.id ? '#1a1a1a' : 'transparent'}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button onClick={() => setSearchOpen(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', borderRadius: '8px', color: '#1a1a1a', transition: 'background 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background = '#f5f5f5'} onMouseLeave={(e) => e.currentTarget.style.background = 'none'}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            </button>
            <button onClick={() => setLoginOpen(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', borderRadius: '8px', color: '#1a1a1a', transition: 'background 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background = '#f5f5f5'} onMouseLeave={(e) => e.currentTarget.style.background = 'none'}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </button>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', borderRadius: '8px', color: '#1a1a1a', position: 'relative' }} onMouseEnter={(e) => e.currentTarget.style.background = '#f5f5f5'} onMouseLeave={(e) => e.currentTarget.style.background = 'none'}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              {wishlist.length > 0 && <span style={{ position: 'absolute', top: '4px', right: '4px', background: '#e53935', borderRadius: '50%', width: '14px', height: '14px', fontSize: '9px', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{wishlist.length}</span>}
            </button>
            <button onClick={() => setCartOpen(true)} style={{ background: '#1a1a1a', border: 'none', cursor: 'pointer', padding: '8px 16px', borderRadius: '40px', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 600, transition: 'background 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background = '#333'} onMouseLeave={(e) => e.currentTarget.style.background = '#1a1a1a'}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              {cartCount > 0 && <span style={{ background: '#fff', color: '#1a1a1a', borderRadius: '50%', width: '18px', height: '18px', fontSize: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>{cartCount}</span>}
            </button>
          </div>
        </div>
      </nav>

      <section ref={heroRef} style={{ position: 'relative', minHeight: '90vh', background: '#f8f7f5', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, background: "url('https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1800&q=80') center/cover", opacity: 0.35 }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.6) 50%, rgba(255,255,255,0.2) 100%)' }} />
        <div style={{ position: 'relative', maxWidth: '1400px', margin: '0 auto', padding: '0 24px 0 48px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center', width: '100%' }}>
          <div>
            <div style={{ display: 'inline-block', background: '#f0f0f0', padding: '6px 16px', borderRadius: '40px', marginBottom: '24px' }}>
              <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#666' }}>New Season 2025 — Now Live</span>
            </div>
            <h1 style={{ fontSize: 'clamp(48px,6vw,84px)', fontWeight: 800, lineHeight: 1.05, color: '#1a1a1a', margin: '0 0 24px', letterSpacing: '-0.03em', fontFamily: "'Playfair Display', serif" }}>
              Wear<br />
              <em style={{ fontStyle: 'italic', color: '#555' }}>Your</em><br />
              Identity.
            </h1>
            <p style={{ fontSize: '16px', color: '#666', lineHeight: 1.8, maxWidth: '420px', margin: '0 0 40px' }}>
              Discover premium streetwear and casual fashion crafted for those who lead. Minimal, intentional, extraordinary.
            </p>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <button style={{ background: '#1a1a1a', color: '#fff', border: 'none', padding: '16px 36px', borderRadius: '40px', fontSize: '14px', fontWeight: 600, cursor: 'pointer', letterSpacing: '0.04em', transition: 'all 0.2s' }} onClick={() => heroRef.current?.scrollIntoView({ behavior: 'smooth' })} onMouseEnter={(e) => { e.currentTarget.style.background = '#333'; e.currentTarget.style.transform = 'scale(1.02)'; }} onMouseLeave={(e) => { e.currentTarget.style.background = '#1a1a1a'; e.currentTarget.style.transform = 'scale(1)'; }}>
                Shop Now →
              </button>
              <button style={{ background: 'transparent', color: '#1a1a1a', border: '1.5px solid #1a1a1a', padding: '16px 36px', borderRadius: '40px', fontSize: '14px', fontWeight: 600, cursor: 'pointer', letterSpacing: '0.04em', transition: 'all 0.2s' }} onMouseEnter={(e) => { e.currentTarget.style.background = '#f5f5f5'; }} onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}>
                Explore Collections
              </button>
            </div>
            <div style={{ display: 'flex', gap: '40px', marginTop: '52px' }}>
              {[['10K+', 'Happy Customers'], ['500+', 'Premium Styles'], ['48hr', 'Fast Delivery']].map(([num, label]) => (
                <div key={label}>
                  <p style={{ fontSize: '28px', fontWeight: 800, color: '#1a1a1a', margin: '0 0 4px', letterSpacing: '-0.02em', fontFamily: "'Playfair Display', serif" }}>{num}</p>
                  <p style={{ fontSize: '12px', color: '#999', margin: 0, fontWeight: 500 }}>{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', position: 'relative' }}>
            <div style={{ paddingTop: '40px' }}>
              <div style={{ borderRadius: '20px', overflow: 'hidden', height: '360px', boxShadow: '0 20px 60px rgba(0,0,0,0.12)' }}>
                <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80" alt="Fashion" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>
            <div style={{ paddingBottom: '40px' }}>
              <div style={{ borderRadius: '20px', overflow: 'hidden', height: '360px', boxShadow: '0 20px 60px rgba(0,0,0,0.12)' }}>
                <img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&q=80" alt="Fashion" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: '#fff', padding: '60px 24px' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
            {[
              { label: "Men's", sub: '123 Styles', img: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80', bg: '#f8f8f6' },
              { label: "Women's", sub: '218 Styles', img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80', bg: '#f8f6f8' },
              { label: 'Accessories', sub: '87 Items', img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80', bg: '#f6f8f8' },
              { label: 'Sale', sub: 'Up to 50% off', img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80', bg: '#f8f6f6' },
            ].map((cat) => (
              <div key={cat.label} style={{ borderRadius: '20px', overflow: 'hidden', background: cat.bg, cursor: 'pointer', position: 'relative', height: '280px', transition: 'transform 0.3s' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.querySelector('img').style.transform = 'scale(1.05)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.querySelector('img').style.transform = 'scale(1)'; }}>
                <img src={cat.img} alt={cat.label} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85, transition: 'transform 0.5s' }} />
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)', padding: '24px 20px 20px' }}>
                  <h3 style={{ color: '#fff', fontSize: '22px', fontWeight: 700, margin: '0 0 4px', fontFamily: "'Playfair Display', serif" }}>{cat.label}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '12px', margin: 0, fontWeight: 500 }}>{cat.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="collections" style={{ padding: '80px 24px', background: '#fafafa' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <SectionHeader label="Collections" title="Shop by Category" subtitle="Explore our complete range of premium fashion essentials, curated for every style." />
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginBottom: '48px', background: '#f0f0f0', padding: '6px', borderRadius: '40px', width: 'fit-content', margin: '0 auto 48px' }}>
            {[{ id: 'mens', label: "Men's Casual" }, { id: 'womens', label: "Women's" }, { id: 'accessories', label: 'Accessories' }].map((tab) => (
              <button key={tab.id} onClick={() => setActiveSection(tab.id)} style={{ background: activeSection === tab.id ? '#1a1a1a' : 'transparent', color: activeSection === tab.id ? '#fff' : '#666', border: 'none', borderRadius: '30px', padding: '10px 24px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', letterSpacing: '0.02em' }}>
                {tab.label}
              </button>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
            {sectionProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAddCart={addToCart} onWishlist={toggleWishlist} wishlisted={wishlist.includes(product.id)} onQuickView={openQuickView} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <button style={{ background: 'transparent', color: '#1a1a1a', border: '1.5px solid #1a1a1a', padding: '14px 40px', borderRadius: '40px', fontSize: '14px', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s' }} onMouseEnter={(e) => { e.currentTarget.style.background = '#1a1a1a'; e.currentTarget.style.color = '#fff'; }} onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#1a1a1a'; }}>
              View All Products →
            </button>
          </div>
        </div>
      </section>

      <section id="sale" style={{ position: 'relative', height: '500px', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
        <img src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1800&q=80" alt="Banner" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.45)' }} />
        <div style={{ position: 'relative', maxWidth: '1400px', margin: '0 auto', padding: '0 48px', textAlign: 'center', width: '100%' }}>
          <p style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', marginBottom: '16px', fontWeight: 600 }}>Limited Time Offer</p>
          <h2 style={{ fontSize: 'clamp(36px,6vw,72px)', fontWeight: 800, color: '#fff', margin: '0 0 20px', letterSpacing: '-0.02em', lineHeight: 1.1, fontFamily: "'Playfair Display', serif" }}>New Season Sale<br /><em>Up to 50% Off</em></h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '16px', marginBottom: '36px' }}>Exclusive styles. Limited stock. Shop before it's gone.</p>
          <button style={{ background: '#fff', color: '#1a1a1a', border: 'none', padding: '16px 44px', borderRadius: '40px', fontSize: '14px', fontWeight: 700, cursor: 'pointer', letterSpacing: '0.04em' }} onClick={() => showNotification('Sale items added to your cart soon!')}>
            Shop the Sale →
          </button>
        </div>
      </section>

      <section style={{ padding: '80px 24px', background: '#fff' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <SectionHeader label="What's Hot" title="Trending Right Now" subtitle="Styles that are flying off the shelves. Get them before they're gone." />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
            {TRENDING.map((p) => (
              <ProductCard key={p.id} product={{ ...p, badge: p.tag }} onAddCart={addToCart} onWishlist={toggleWishlist} wishlisted={wishlist.includes(p.id)} onQuickView={openQuickView} />
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 24px', background: '#f8f7f5' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <SectionHeader label="New Arrivals" title="Just Dropped" subtitle="Fresh pieces added this week. Be the first to wear the latest." />
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '20px', height: '520px' }}>
            <div style={{ borderRadius: '24px', overflow: 'hidden', position: 'relative', cursor: 'pointer' }} onMouseEnter={(e) => { e.currentTarget.querySelector('img').style.transform = 'scale(1.04)'; }} onMouseLeave={(e) => { e.currentTarget.querySelector('img').style.transform = 'scale(1)'; }}>
              <img src="https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=800&q=80" alt="New" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '32px', background: 'linear-gradient(to top, rgba(0,0,0,0.55), transparent)' }}>
                <span style={{ background: '#fff', color: '#1a1a1a', fontSize: '10px', fontWeight: 700, padding: '4px 12px', borderRadius: '20px', letterSpacing: '0.08em' }}>NEW DROP</span>
                <h3 style={{ color: '#fff', fontSize: '28px', fontWeight: 700, margin: '12px 0 4px', fontFamily: "'Playfair Display', serif" }}>Women's SS25</h3>
                <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px', margin: 0 }}>Spring Summer Collection</p>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {[
                { img: 'https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=400&q=80', label: "Men's Essentials" },
                { img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80', label: 'Sneaker Drop' },
              ].map((item) => (
                <div key={item.label} style={{ borderRadius: '20px', overflow: 'hidden', flex: 1, position: 'relative', cursor: 'pointer' }} onMouseEnter={(e) => { e.currentTarget.querySelector('img').style.transform = 'scale(1.05)'; }} onMouseLeave={(e) => { e.currentTarget.querySelector('img').style.transform = 'scale(1)'; }}>
                  <img src={item.img} alt={item.label} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} />
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '16px 20px', background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)' }}>
                    <p style={{ color: '#fff', fontSize: '15px', fontWeight: 700, margin: 0 }}>{item.label}</p>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {[
                { img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80', label: 'Jewelry Edit' },
                { img: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400&q=80', label: 'Graphic Tees' },
              ].map((item) => (
                <div key={item.label} style={{ borderRadius: '20px', overflow: 'hidden', flex: 1, position: 'relative', cursor: 'pointer' }} onMouseEnter={(e) => { e.currentTarget.querySelector('img').style.transform = 'scale(1.05)'; }} onMouseLeave={(e) => { e.currentTarget.querySelector('img').style.transform = 'scale(1)'; }}>
                  <img src={item.img} alt={item.label} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} />
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '16px 20px', background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)' }}>
                    <p style={{ color: '#fff', fontSize: '15px', fontWeight: 700, margin: 0 }}>{item.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 24px', background: '#1a1a1a' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <p style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#666', fontWeight: 600, margin: '0 0 12px' }}>The Cartora Promise</p>
            <h2 style={{ fontSize: 'clamp(28px,4vw,48px)', fontWeight: 700, color: '#fff', margin: 0, fontFamily: "'Playfair Display', serif" }}>Why Choose Us?</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '32px' }}>
            {[
              { icon: '🎨', title: 'Premium Quality', desc: 'Hand-picked materials, strict quality control. Every piece crafted to last and impress.' },
              { icon: '🚀', title: '48hr Delivery', desc: 'Order today, wear by the weekend. Express shipping across India with real-time tracking.' },
              { icon: '🔄', title: 'Easy Returns', desc: '15-day hassle-free returns. No questions, no drama. Your satisfaction is everything.' },
              { icon: '✨', title: 'Exclusive Drops', desc: 'Members get early access to limited drops and exclusive collections before anyone else.' },
            ].map((f) => (
              <div key={f.title} style={{ background: '#242424', borderRadius: '20px', padding: '32px 28px', border: '1px solid #2a2a2a', transition: 'all 0.3s' }} onMouseEnter={(e) => { e.currentTarget.style.background = '#2a2a2a'; e.currentTarget.style.transform = 'translateY(-4px)'; }} onMouseLeave={(e) => { e.currentTarget.style.background = '#242424'; e.currentTarget.style.transform = 'translateY(0)'; }}>
                <div style={{ fontSize: '36px', marginBottom: '20px' }}>{f.icon}</div>
                <h3 style={{ color: '#fff', fontSize: '18px', fontWeight: 700, margin: '0 0 12px' }}>{f.title}</h3>
                <p style={{ color: '#888', fontSize: '14px', lineHeight: 1.7, margin: 0 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 24px', background: '#fafafa' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <SectionHeader label="Reviews" title="What Our Customers Say" subtitle="Real reviews from real Cartora customers who love their style." />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
            {TESTIMONIALS.map((t) => (
              <div key={t.name} style={{ background: '#fff', borderRadius: '20px', padding: '28px', border: '1px solid #f0f0f0', transition: 'all 0.3s', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 48px rgba(0,0,0,0.08)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.04)'; }}>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>
                  {[...Array(5)].map((_, i) => <span key={i} style={{ color: '#1a1a1a', fontSize: '14px' }}>★</span>)}
                </div>
                <p style={{ fontSize: '14px', color: '#555', lineHeight: 1.8, margin: '0 0 24px' }}>&quot;{t.text}&quot;</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '40px', height: '40px', background: '#1a1a1a', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '12px', fontWeight: 700 }}>{t.avatar}</div>
                  <div>
                    <p style={{ fontSize: '14px', fontWeight: 700, color: '#1a1a1a', margin: '0 0 2px' }}>{t.name}</p>
                    <p style={{ fontSize: '11px', color: '#999', margin: 0 }}>{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 24px', background: '#fff' }}>
        <div style={{ maxWidth: '640px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#999', fontWeight: 600, margin: '0 0 16px' }}>Stay in the Loop</p>
          <h2 style={{ fontSize: 'clamp(28px,4vw,44px)', fontWeight: 700, color: '#1a1a1a', margin: '0 0 16px', fontFamily: "'Playfair Display', serif" }}>Get Early Access & Exclusive Offers</h2>
          <p style={{ fontSize: '15px', color: '#888', lineHeight: 1.7, margin: '0 0 36px' }}>Join 50,000+ style-forward customers who get first access to new drops, sales, and exclusive content.</p>
          <div style={{ display: 'flex', gap: '12px', maxWidth: '480px', margin: '0 auto' }}>
            <input type="email" placeholder="Enter your email address" value={newsletterEmail} onChange={(e) => setNewsletterEmail(e.target.value)} style={{ flex: 1, padding: '16px 20px', borderRadius: '40px', border: '1.5px solid #e8e8e8', fontSize: '14px', outline: 'none', fontFamily: 'inherit', background: '#fafafa' }} onFocus={(e) => e.target.style.borderColor = '#1a1a1a'} onBlur={(e) => e.target.style.borderColor = '#e8e8e8'} />
            <button style={{ background: '#1a1a1a', color: '#fff', border: 'none', padding: '16px 28px', borderRadius: '40px', fontSize: '14px', fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap' }} onClick={handleSubscribe}>
              Subscribe →
            </button>
          </div>
          <p style={{ fontSize: '12px', color: '#bbb', marginTop: '16px' }}>No spam, ever. Unsubscribe anytime.</p>
        </div>
      </section>

      <footer style={{ background: '#111', padding: '64px 24px 32px' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', gap: '48px', marginBottom: '56px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                <div style={{ width: '32px', height: '32px', background: '#fff', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ color: '#111', fontSize: '14px', fontWeight: 800 }}>C</span>
                </div>
                <span style={{ fontSize: '20px', fontWeight: 800, color: '#fff', fontFamily: "'Playfair Display', serif" }}>Cartora</span>
              </div>
              <p style={{ color: '#666', fontSize: '14px', lineHeight: 1.8, marginBottom: '24px', maxWidth: '280px' }}>Premium fashion for the modern generation. Wear your identity with confidence and style.</p>
              <div style={{ display: 'flex', gap: '12px' }}>
                {['Instagram', 'Twitter', 'Pinterest', 'YouTube'].map((s) => (
                  <button key={s} style={{ background: '#222', border: 'none', borderRadius: '8px', padding: '10px', cursor: 'pointer', color: '#888', fontSize: '11px', fontWeight: 600, transition: 'all 0.2s' }} onMouseEnter={(e) => { e.currentTarget.style.background = '#333'; e.currentTarget.style.color = '#fff'; }} onMouseLeave={(e) => { e.currentTarget.style.background = '#222'; e.currentTarget.style.color = '#888'; }}>
                    {s[0]}
                  </button>
                ))}
              </div>
            </div>
            {[
              { title: 'Shop', links: ["Men's Collection", "Women's Collection", 'Accessories', 'New Arrivals', 'Sale'] },
              { title: 'Company', links: ['About Us', 'Careers', 'Press', 'Sustainability', 'Blog'] },
              { title: 'Support', links: ['Help Center', 'Size Guide', 'Returns', 'Track Order', 'Contact Us'] },
              { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Shipping Policy'] },
            ].map((col) => (
              <div key={col.title}>
                <h4 style={{ color: '#fff', fontSize: '13px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', margin: '0 0 20px' }}>{col.title}</h4>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {col.links.map((link) => (
                    <li key={link} style={{ marginBottom: '10px' }}>
                      <a href="#" style={{ color: '#666', fontSize: '13px', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = '#666'}>{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div style={{ borderTop: '1px solid #222', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <p style={{ color: '#555', fontSize: '12px', margin: 0 }}>© 2025 Cartora. All rights reserved. Made with ❤️ in India.</p>
            <div style={{ display: 'flex', gap: '16px' }}>
              {['Visa', 'Mastercard', 'UPI', 'Razorpay'].map((p) => (
                <span key={p} style={{ background: '#222', color: '#666', fontSize: '10px', fontWeight: 700, padding: '4px 10px', borderRadius: '4px', letterSpacing: '0.06em' }}>{p}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {cartOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 5000 }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)' }} onClick={() => setCartOpen(false)} />
          <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '420px', background: '#fff', display: 'flex', flexDirection: 'column', boxShadow: '-8px 0 60px rgba(0,0,0,0.15)' }}>
            <div style={{ padding: '24px', borderBottom: '1px solid #f0f0f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 700, margin: 0 }}>Your Cart ({cartCount})</h3>
              <button onClick={() => setCartOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '20px', color: '#999' }}>✕</button>
            </div>
            <div style={{ flex: 1, overflowY: 'auto', padding: '16px 24px' }}>
              {cartItems.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 0', color: '#999' }}>
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>🛒</div>
                  <p style={{ fontSize: '16px', fontWeight: 600, color: '#555' }}>Your cart is empty</p>
                  <p style={{ fontSize: '14px' }}>Add some amazing pieces!</p>
                </div>
              ) : cartItems.map((item) => (
                <div key={item.id} style={{ display: 'flex', gap: '16px', padding: '16px 0', borderBottom: '1px solid #f5f5f5' }}>
                  <img src={item.img} alt={item.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '12px' }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '14px', fontWeight: 600, margin: '0 0 4px' }}>{item.name}</p>
                    <p style={{ fontSize: '12px', color: '#999', margin: '0 0 8px' }}>{item.category}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '15px', fontWeight: 700 }}>₹{(item.price * item.qty).toLocaleString()}</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '12px', color: '#999' }}>Qty: {item.qty}</span>
                        <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#e53935', fontSize: '16px' }}>✕</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {cartItems.length > 0 && (
              <div style={{ padding: '24px', borderTop: '1px solid #f0f0f0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '14px', color: '#888' }}>Subtotal</span>
                  <span style={{ fontSize: '14px', fontWeight: 600 }}>₹{cartTotal.toLocaleString()}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '14px', color: '#888' }}>Shipping</span>
                  <span style={{ fontSize: '14px', fontWeight: 600, color: '#2e7d32' }}>{cartTotal > 999 ? 'FREE' : '₹99'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', paddingTop: '12px', borderTop: '1px solid #f0f0f0' }}>
                  <span style={{ fontSize: '16px', fontWeight: 700 }}>Total</span>
                  <span style={{ fontSize: '18px', fontWeight: 800 }}>₹{(cartTotal + (cartTotal > 999 ? 0 : 99)).toLocaleString()}</span>
                </div>
                <button style={{ width: '100%', background: '#1a1a1a', color: '#fff', border: 'none', padding: '16px', borderRadius: '12px', fontSize: '15px', fontWeight: 700, cursor: 'pointer', letterSpacing: '0.02em' }} onClick={() => { setCartOpen(false); showNotification('Proceeding to checkout...'); }}>
                  Checkout →
                </button>
                <button style={{ width: '100%', background: 'transparent', color: '#666', border: '1px solid #e8e8e8', padding: '12px', borderRadius: '12px', fontSize: '13px', fontWeight: 500, cursor: 'pointer', marginTop: '8px' }} onClick={() => setCartOpen(false)}>
                  Continue Shopping
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {searchOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 5000, background: 'rgba(255,255,255,0.98)', backdropFilter: 'blur(20px)' }}>
          <button onClick={() => { setSearchOpen(false); setSearchQuery(''); }} style={{ position: 'absolute', top: '24px', right: '24px', background: 'none', border: 'none', cursor: 'pointer', fontSize: '24px', color: '#999' }}>✕</button>
          <div style={{ maxWidth: '680px', margin: '120px auto 0', padding: '0 24px' }}>
            <p style={{ fontSize: '12px', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#999', marginBottom: '24px', textAlign: 'center' }}>Search Cartora</p>
            <div style={{ position: 'relative' }}>
              <svg style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', color: '#999' }} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
              <input autoFocus type="text" placeholder="Search for tees, dresses, sneakers..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ width: '100%', padding: '20px 20px 20px 56px', fontSize: '18px', border: 'none', borderBottom: '2px solid #1a1a1a', outline: 'none', background: 'transparent', fontFamily: 'inherit', boxSizing: 'border-box' }} />
            </div>
            {filteredProducts.length > 0 && (
              <div style={{ marginTop: '32px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                {filteredProducts.slice(0, 4).map((p) => (
                  <div key={p.id} style={{ display: 'flex', gap: '12px', background: '#f8f8f8', borderRadius: '12px', padding: '12px', cursor: 'pointer' }} onClick={() => { setQuickView(p); setSearchOpen(false); }}>
                    <img src={p.img} alt={p.name} style={{ width: '56px', height: '56px', objectFit: 'cover', borderRadius: '8px' }} />
                    <div>
                      <p style={{ fontSize: '13px', fontWeight: 600, margin: '0 0 4px', color: '#1a1a1a' }}>{p.name}</p>
                      <p style={{ fontSize: '12px', color: '#888', margin: '0 0 4px' }}>{p.category}</p>
                      <p style={{ fontSize: '14px', fontWeight: 700, margin: 0 }}>₹{p.price.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {searchQuery.length > 1 && filteredProducts.length === 0 && (
              <p style={{ textAlign: 'center', color: '#999', marginTop: '40px', fontSize: '16px' }}>No results found for "{searchQuery}"</p>
            )}
            <div style={{ marginTop: '40px' }}>
              <p style={{ fontSize: '12px', color: '#bbb', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '16px' }}>Popular Searches</p>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {['Oversized Tee', 'Cargo Pants', 'Sneakers', 'Co-ord Set', 'Hoodie', 'Denim'].map((term) => (
                  <button key={term} onClick={() => setSearchQuery(term)} style={{ background: '#f0f0f0', border: 'none', borderRadius: '20px', padding: '8px 16px', fontSize: '13px', fontWeight: 500, cursor: 'pointer', color: '#555' }}>
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {quickView && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 5000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)' }} onClick={() => setQuickView(null)} />
          <div style={{ position: 'relative', background: '#fff', borderRadius: '24px', width: '860px', maxWidth: '95vw', display: 'grid', gridTemplateColumns: '1fr 1fr', overflow: 'hidden', boxShadow: '0 32px 80px rgba(0,0,0,0.2)', maxHeight: '90vh' }}>
            <div style={{ position: 'relative', overflow: 'hidden' }}>
              <img src={quickView.img} alt={quickView.name} style={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: '400px' }} />
              {quickView.badge && <div style={{ position: 'absolute', top: '16px', left: '16px', background: '#1a1a1a', color: '#fff', fontSize: '11px', fontWeight: 700, padding: '6px 14px', borderRadius: '20px' }}>{quickView.badge}</div>}
            </div>
            <div style={{ padding: '40px', overflowY: 'auto' }}>
              <button onClick={() => setQuickView(null)} style={{ position: 'absolute', top: '16px', right: '16px', background: '#f5f5f5', border: 'none', borderRadius: '50%', width: '36px', height: '36px', cursor: 'pointer', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
              <p style={{ fontSize: '11px', color: '#999', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 8px' }}>{quickView.category}</p>
              <h2 style={{ fontSize: '26px', fontWeight: 700, color: '#1a1a1a', margin: '0 0 12px', fontFamily: "'Playfair Display', serif" }}>{quickView.name}</h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                <StarRating rating={quickView.rating} />
                <span style={{ fontSize: '13px', color: '#999' }}>{quickView.rating} ({quickView.reviews} reviews)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', marginBottom: '28px' }}>
                <span style={{ fontSize: '28px', fontWeight: 800 }}>₹{quickView.price.toLocaleString()}</span>
                <span style={{ fontSize: '16px', color: '#bbb', textDecoration: 'line-through' }}>₹{quickView.originalPrice.toLocaleString()}</span>
                <span style={{ background: '#e8f5e9', color: '#2e7d32', fontSize: '12px', fontWeight: 700, padding: '3px 10px', borderRadius: '20px' }}>{Math.round((1 - quickView.price / quickView.originalPrice) * 100)}% OFF</span>
              </div>
              <div style={{ marginBottom: '24px' }}>
                <p style={{ fontSize: '13px', fontWeight: 600, color: '#1a1a1a', marginBottom: '10px' }}>Select Size</p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                    <button key={size} onClick={() => setSelectedSize(size)} style={{ width: '44px', height: '44px', border: `1.5px solid ${selectedSize === size ? '#1a1a1a' : '#e8e8e8'}`, borderRadius: '8px', background: selectedSize === size ? '#1a1a1a' : '#fff', color: selectedSize === size ? '#fff' : '#1a1a1a', fontSize: '12px', fontWeight: 600, cursor: 'pointer', transition: 'all 0.15s' }}>
                      {size}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ marginBottom: '28px' }}>
                <p style={{ fontSize: '13px', fontWeight: 600, color: '#1a1a1a', marginBottom: '10px' }}>Color</p>
                <div style={{ display: 'flex', gap: '10px' }}>
                  {['#1a1a1a', '#ffffff', '#d4c5b0', '#8b9dc3', '#c4a4a4'].map((color) => (
                    <button key={color} onClick={() => setSelectedColor(color)} style={{ width: '28px', height: '28px', borderRadius: '50%', background: color, border: color === '#ffffff' ? '1.5px solid #e8e8e8' : '1.5px solid transparent', cursor: 'pointer', boxShadow: selectedColor === color ? '0 0 0 3px rgba(26,26,26,0.12)' : 'none' }} />
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button onClick={() => { addToCart(quickView); setQuickView(null); }} style={{ flex: 1, background: '#1a1a1a', color: '#fff', border: 'none', padding: '16px', borderRadius: '12px', fontSize: '14px', fontWeight: 700, cursor: 'pointer' }}>
                  Add to Cart
                </button>
                <button onClick={() => { toggleWishlist(quickView.id); }} style={{ padding: '16px', background: wishlist.includes(quickView.id) ? '#ffe0e0' : '#f5f5f5', border: 'none', borderRadius: '12px', cursor: 'pointer', fontSize: '18px' }}>
                  {wishlist.includes(quickView.id) ? '❤️' : '🤍'}
                </button>
              </div>
              <p style={{ fontSize: '12px', color: '#999', marginTop: '16px', textAlign: 'center' }}>🚀 Free delivery · 🔄 15-day returns · ✅ Authentic product</p>
            </div>
          </div>
        </div>
      )}

      {loginOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 5000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)' }} onClick={() => setLoginOpen(false)} />
          <div style={{ position: 'relative', background: '#fff', borderRadius: '24px', padding: '48px 40px', width: '440px', maxWidth: '95vw', boxShadow: '0 32px 80px rgba(0,0,0,0.2)' }}>
            <button onClick={() => setLoginOpen(false)} style={{ position: 'absolute', top: '16px', right: '16px', background: '#f5f5f5', border: 'none', borderRadius: '50%', width: '36px', height: '36px', cursor: 'pointer' }}>✕</button>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <div style={{ width: '48px', height: '48px', background: '#1a1a1a', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                <span style={{ color: '#fff', fontSize: '20px', fontWeight: 800, fontFamily: "'Playfair Display', serif" }}>C</span>
              </div>
              <h2 style={{ fontSize: '24px', fontWeight: 700, margin: '0 0 8px', fontFamily: "'Playfair Display', serif" }}>{loginMode === 'login' ? 'Welcome Back' : 'Join Cartora'}</h2>
              <p style={{ fontSize: '14px', color: '#888', margin: 0 }}>{loginMode === 'login' ? 'Sign in to your account' : 'Create your account today'}</p>
            </div>
            <div style={{ display: 'flex', marginBottom: '24px', background: '#f5f5f5', borderRadius: '12px', padding: '4px' }}>
              {['login', 'signup'].map((mode) => (
                <button key={mode} onClick={() => setLoginMode(mode)} style={{ flex: 1, padding: '10px', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', background: loginMode === mode ? '#fff' : 'transparent', color: loginMode === mode ? '#1a1a1a' : '#888', transition: 'all 0.2s', boxShadow: loginMode === mode ? '0 2px 8px rgba(0,0,0,0.08)' : 'none' }}>
                  {mode === 'login' ? 'Sign In' : 'Sign Up'}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {loginMode === 'signup' && (
                <input type="text" placeholder="Full Name" value={authForm.name} onChange={(e) => setAuthForm((prev) => ({ ...prev, name: e.target.value }))} style={{ padding: '14px 16px', border: '1.5px solid #e8e8e8', borderRadius: '10px', fontSize: '14px', outline: 'none', fontFamily: 'inherit' }} onFocus={(e) => e.target.style.borderColor = '#1a1a1a'} onBlur={(e) => e.target.style.borderColor = '#e8e8e8'} />
              )}
              <input type="email" placeholder="Email Address" value={authForm.email} onChange={(e) => setAuthForm((prev) => ({ ...prev, email: e.target.value }))} style={{ padding: '14px 16px', border: '1.5px solid #e8e8e8', borderRadius: '10px', fontSize: '14px', outline: 'none', fontFamily: 'inherit' }} onFocus={(e) => e.target.style.borderColor = '#1a1a1a'} onBlur={(e) => e.target.style.borderColor = '#e8e8e8'} />
              <input type="password" placeholder="Password" value={authForm.password} onChange={(e) => setAuthForm((prev) => ({ ...prev, password: e.target.value }))} style={{ padding: '14px 16px', border: '1.5px solid #e8e8e8', borderRadius: '10px', fontSize: '14px', outline: 'none', fontFamily: 'inherit' }} onFocus={(e) => e.target.style.borderColor = '#1a1a1a'} onBlur={(e) => e.target.style.borderColor = '#e8e8e8'} />
            </div>
            {loginMode === 'login' && <p style={{ textAlign: 'right', fontSize: '13px', color: '#888', marginTop: '8px', cursor: 'pointer', marginBottom: '0' }}>Forgot password?</p>}
            <button onClick={handleAuthSubmit} style={{ width: '100%', background: '#1a1a1a', color: '#fff', border: 'none', padding: '16px', borderRadius: '12px', fontSize: '15px', fontWeight: 700, cursor: 'pointer', marginTop: '20px', letterSpacing: '0.02em' }}>
              {loginMode === 'login' ? 'Sign In →' : 'Create Account →'}
            </button>
            <div style={{ margin: '20px 0', textAlign: 'center', position: 'relative' }}>
              <div style={{ borderTop: '1px solid #f0f0f0' }} />
              <span style={{ background: '#fff', padding: '0 12px', fontSize: '12px', color: '#bbb', position: 'absolute', top: '-8px', left: '50%', transform: 'translateX(-50%)' }}>or continue with</span>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              {['Google', 'Apple'].map((provider) => (
                <button key={provider} onClick={() => { setLoginOpen(false); showNotification(`Signed in with ${provider} ✓`); }} style={{ flex: 1, background: '#f8f8f8', border: '1.5px solid #e8e8e8', borderRadius: '10px', padding: '12px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', color: '#1a1a1a', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                  {provider === 'Google' ? '🌐' : '🍎'} {provider}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
