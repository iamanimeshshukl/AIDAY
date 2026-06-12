import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useUser } from '../context/UserContext';
import { 
  ShoppingBag, Trash2, Plus, Minus, Search, CheckCircle, ShieldCheck, Star
} from 'lucide-react';

const productsCatalog = [
  {
    id: 201,
    name: "Organic Cycle Balance Tea",
    category: "Supplements",
    price: 14.99,
    desc: "A soothing botanical blend of raspberry leaf, nettle, and spearmint to support comfortable flow and ease cramps.",
    svgType: "tea",
    imageUrl: "https://images.unsplash.com/photo-1516905073183-7e07f8f1b8c1?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 202,
    name: "Myo-Inositol Complex Powder",
    category: "Supplements",
    price: 29.99,
    desc: "40:1 Myo & D-Chiro Inositol ratio scientifically formulated to support ovarian function, insulin sensitivity, and cycle regulation.",
    svgType: "powder",
    imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 203,
    name: "Biodegradable Bamboo Day Pads",
    category: "Hygiene",
    price: 8.99,
    desc: "Ultra-absorbent, chemical-free organic bamboo fiber pads. Hypoallergenic, compostable, and soft on sensitive skin.",
    svgType: "pads",
    imageUrl: "https://images.unsplash.com/photo-1573461160355-5fa5a0b6d1f6?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 204,
    name: "Medical-Grade Menstrual Cup",
    category: "Hygiene",
    price: 24.99,
    desc: "100% medical-grade silicone cup providing up to 12 hours of leak-proof protection. Ecologically friendly and reusable.",
    svgType: "cup",
    imageUrl: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 205,
    name: "Progesterone Support Roll-On",
    category: "Cycle Wellness",
    price: 18.50,
    desc: "Infused with wild yam extract, lavender, and clary sage essential oils to support balance during your luteal phase.",
    svgType: "oil",
    imageUrl: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 206,
    name: "Women's Health Active Probiotics",
    category: "Supplements",
    price: 22.00,
    desc: "Clinically trialed Lactobacillus strains to support a healthy vaginal microbiome, digestive wellness, and immune defense.",
    svgType: "pills",
    imageUrl: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=900&q=80"
  }
];

const ProductSVG = ({ type }) => {
  switch (type) {
    case 'tea':
      return (
        <svg viewBox="0 0 100 100" style={{ width: '64px', height: '64px', fill: 'none', stroke: 'var(--primary-light)', strokeWidth: 2.5 }}>
          <path d="M30 40 C30 20, 60 20, 60 40 L60 75 C60 85, 30 85, 30 75 Z" />
          <path d="M60 45 C75 45, 75 60, 60 60" />
          <path d="M45 25 L45 15 M38 23 L33 17 M52 23 L57 17" strokeLinecap="round" />
          <path d="M20 85 L80 85" strokeLinecap="round" />
        </svg>
      );
    case 'powder':
      return (
        <svg viewBox="0 0 100 100" style={{ width: '64px', height: '64px', fill: 'none', stroke: 'var(--secondary)', strokeWidth: 2.5 }}>
          <rect x="30" y="30" width="40" height="50" rx="6" />
          <path d="M35 30 L35 20 L65 20 L65 30" />
          <ellipse cx="50" cy="55" rx="12" ry="6" strokeDasharray="3" />
          <line x1="50" y1="45" x2="50" y2="65" />
        </svg>
      );
    case 'pads':
      return (
        <svg viewBox="0 0 100 100" style={{ width: '64px', height: '64px', fill: 'none', stroke: 'var(--primary-light)', strokeWidth: 2.5 }}>
          <path d="M35 15 C35 15, 20 50, 35 85 L65 85 C80 50, 65 15, 65 15 Z" />
          <path d="M25 50 C20 40, 20 60, 25 50" />
          <path d="M75 50 C80 40, 80 60, 75 50" />
          <path d="M50 25 L50 75 M40 35 L40 65 M60 35 L60 65" strokeDasharray="2" />
        </svg>
      );
    case 'cup':
      return (
        <svg viewBox="0 0 100 100" style={{ width: '64px', height: '64px', fill: 'none', stroke: 'var(--secondary)', strokeWidth: 2.5 }}>
          <path d="M30 25 C30 65, 45 80, 50 85 C55 80, 70 65, 70 25 Z" />
          <ellipse cx="50" cy="25" rx="20" ry="6" />
          <path d="M50 85 L50 93" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'oil':
      return (
        <svg viewBox="0 0 100 100" style={{ width: '64px', height: '64px', fill: 'none', stroke: 'var(--primary-light)', strokeWidth: 2.5 }}>
          <rect x="35" y="25" width="30" height="55" rx="4" />
          <circle cx="50" cy="18" r="6" />
          <line x1="35" y1="40" x2="65" y2="40" />
          <line x1="50" y1="50" x2="50" y2="65" />
          <line x1="42" y1="58" x2="58" y2="58" />
        </svg>
      );
    case 'pills':
      return (
        <svg viewBox="0 0 100 100" style={{ width: '64px', height: '64px', fill: 'none', stroke: 'var(--secondary)', strokeWidth: 2.5 }}>
          <rect x="35" y="30" width="30" height="55" rx="8" />
          <path d="M35 55 L65 55" />
          <circle cx="45" cy="42" r="3" fill="var(--secondary)" />
          <circle cx="55" cy="45" r="2.5" fill="var(--secondary)" />
          <circle cx="50" cy="68" r="4" />
        </svg>
      );
    default:
      return null;
  }
};

const Marketplace = () => {
  const { t } = useLanguage();
  const { cart, addToCart, removeFromCart, updateCartQty, checkoutCart, orders } = useUser();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterCat, setFilterCat] = useState('all');
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  const filteredProducts = productsCatalog.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.desc.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCat === 'all' || p.category.toLowerCase() === filterCat.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    checkoutCart();
    setCheckoutSuccess(true);
    setTimeout(() => setCheckoutSuccess(false), 4000);
  };

  return (
    <div className="fade-in" style={{ paddingBottom: '40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
        <ShoppingBag size={28} style={{ color: 'var(--primary-light)' }} />
        <div>
          <h1>{t('marketplaceTitle')}</h1>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{t('marketplaceSub')}</p>
        </div>
      </div>

      {checkoutSuccess && (
        <div className="alert-banner alert-success fade-in" style={{ background: 'rgba(13, 148, 136, 0.15)', color: 'var(--primary-light)', padding: '16px' }}>
          <CheckCircle size={20} />
          <div>
            <strong style={{ display: 'block' }}>{t('orderSuccessful')}</strong>
            <span style={{ fontSize: '12px' }}>Your invoice is encrypted and safely recorded in your order ledger.</span>
          </div>
        </div>
      )}

      {/* Search & Filter bar */}
      <div className="glass-card" style={{ padding: '16px', display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', marginBottom: '24px' }}>
        <div style={{ display: 'flex', itemsAlign: 'center', gap: '8px', background: 'var(--bg-input)', border: '1px solid var(--border-input)', padding: '8px 12px', borderRadius: '8px', flexGrow: 1 }}>
          <Search size={18} style={{ color: 'var(--text-muted)' }} />
          <input 
            type="text" 
            placeholder="Search supplements, feminine hygiene, cycle wellness..."
            style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', outline: 'none', width: '100%', fontSize: '14px' }}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            id="productSearchInput"
          />
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          {['all', 'supplements', 'hygiene', 'cycle wellness'].map(cat => (
            <button 
              key={cat} 
              className={`btn ${filterCat === cat ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '8px 14px', fontSize: '12px', textTransform: 'capitalize' }}
              onClick={() => setFilterCat(cat)}
              id={`productFilterBtn_${cat.replace(' ', '_')}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="dashboard-grid" style={{ gridTemplateColumns: '1fr' }}>
        
        {/* Sub-grid: Catalog & Shopping cart drawer */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px' }}>
            {/* Catalog list */}
            <div>
              <h2>Wellness Catalog</h2>
              <div className="product-grid">
                {filteredProducts.map(p => (
                  <div key={p.id} className="glass-card product-card">
                    <div className="product-image-placeholder">
                      <img
                        className="product-image-img"
                        src={p.imageUrl}
                        alt={p.name}
                        loading="lazy"
                      />
                      <div className="product-image-badge">
                        <Star size={12} />
                        <span>Zenher pick</span>
                      </div>
                    </div>
                    <div>
                      <span style={{ fontSize: '10px', color: 'var(--secondary)', fontWeight: 700, textTransform: 'uppercase' }}>
                        {p.category}
                      </span>
                      <h3 style={{ fontSize: '17px', margin: '4px 0 8px' }}>{p.name}</h3>
                      <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '16px' }}>{p.desc}</p>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                      <span style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-primary)' }}>
                        ${p.price.toFixed(2)}
                      </span>
                      
                      <button 
                        className="btn btn-primary" 
                        style={{ padding: '8px 14px', fontSize: '12px' }}
                        onClick={() => addToCart(p)}
                        id={`addToCartBtn_${p.id}`}
                      >
                        <ShoppingBag size={14} />
                        <span>{t('addToCart')}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shopping Cart Drawer */}
            <div className="dashboard-grid">
              
              <div className="glass-card">
                <h2>{t('cart')}</h2>
                {cart.length === 0 ? (
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontStyle: 'italic', marginTop: '12px' }}>
                    Your cart is empty. Explore products in the catalog above.
                  </p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '16px' }}>
                    {cart.map(item => (
                      <div 
                        key={item.id} 
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          paddingBottom: '12px',
                          borderBottom: '1px solid var(--card-border)'
                        }}
                      >
                        <div style={{ flexGrow: 1, minWidth: 0, paddingRight: '12px' }}>
                          <h4 style={{ fontSize: '14px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.name}</h4>
                          <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>${item.price.toFixed(2)} each</span>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <button 
                            className="btn btn-secondary" 
                            style={{ padding: '4px 6px' }}
                            onClick={() => updateCartQty(item.id, item.quantity - 1)}
                            id={`cartMinusBtn_${item.id}`}
                          >
                            <Minus size={10} />
                          </button>
                          <span style={{ fontSize: '14px', fontWeight: 700, width: '20px', textAlign: 'center' }}>{item.quantity}</span>
                          <button 
                            className="btn btn-secondary" 
                            style={{ padding: '4px 6px' }}
                            onClick={() => updateCartQty(item.id, item.quantity + 1)}
                            id={`cartPlusBtn_${item.id}`}
                          >
                            <Plus size={10} />
                          </button>
                          
                          <button 
                            className="btn" 
                            style={{ padding: '8px', color: '#ef4444', background: 'transparent' }}
                            onClick={() => removeFromCart(item.id)}
                            id={`cartRemoveBtn_${item.id}`}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    ))}

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', fontWeight: 700, fontSize: '16px' }}>
                      <span>{t('total')}</span>
                      <span>${cartTotal.toFixed(2)}</span>
                    </div>

                    <button 
                      className="btn btn-primary animate-pulse" 
                      style={{ width: '100%', justifyContent: 'center', marginTop: '12px' }}
                      onClick={handleCheckout}
                      id="cartCheckoutBtn"
                    >
                      {t('checkout')}
                    </button>
                  </div>
                )}
              </div>

              {/* Order Receipts Ledger */}
              <div className="glass-card">
                <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <ShieldCheck size={18} style={{ color: 'var(--primary-light)' }} />
                  Encrypted Purchase Ledger
                </h2>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '14px', marginTop: '4px' }}>
                  Billing information and purchase transactions are secured via zero-knowledge tokens.
                </p>

                {orders.length === 0 ? (
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                    No order receipts recorded. Complete checkout to generate transaction logs.
                  </p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '250px', overflowY: 'auto' }}>
                    {orders.map(order => (
                      <div key={order.id} style={{ padding: '12px', background: 'var(--glass-accent)', border: '1px solid var(--card-border)', borderRadius: '6px', fontSize: '13px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600, marginBottom: '6px' }}>
                          <span>Order #{order.id.toString().slice(-6)}</span>
                          <span style={{ color: 'var(--text-muted)' }}>{order.date}</span>
                        </div>
                        <ul style={{ paddingLeft: '14px', listStyleType: 'disc', color: 'var(--text-secondary)', fontSize: '12px' }}>
                          {order.items.map((it, i) => (
                            <li key={i}>{it.name} (x{it.quantity})</li>
                          ))}
                        </ul>
                        <p style={{ marginTop: '6px', textAlign: 'right', fontWeight: 700 }}>Total Paid: ${order.total.toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Marketplace;
