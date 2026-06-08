import { useState } from "react";

// ─── BRAND TOKENS ───────────────────────────────────────────────────────────
const T = {
  bg:      "#F8F4EF",
  bgAlt:   "#FAFAF8",
  dark:    "#1A1A1A",
  accent:  "#C4774A",
  gold:    "#B89650",
  cream:   "#F0EBE0",
  border:  "#E5DDD6",
  muted:   "#8A8078",
  green:   "#2D4A3E",
  slate:   "#374151",
};

// ─── PRODUCT DATA ────────────────────────────────────────────────────────────
const PRODUCTS = [
  {
    id: 1, name: "GOD'S PLANNED Tee", type: "tshirt", tier: "A", price: 30000,
    tag: "Bestseller", tagColor: T.accent,
    description: "Our signature oversized tee. 'GOD'S PLANNED' rendered in elegant serif — a daily reminder that your story is already written in the stars.",
    colors: [
      { hex: "#FFFFFF", border: "#D5CDC3", name: "White",       ink: "#1A1A1A" },
      { hex: "#1A1A1A", border: "#1A1A1A", name: "Black",       ink: "#FFFFFF" },
      { hex: "#C4774A", border: "#C4774A", name: "Earth Brown", ink: "#1A1A1A" },
    ],
    sizes: ["S","M","L","XL"], design: "gp",
  },
  {
    id: 2, name: "GOD'S PLANNED Premium Tee", type: "tshirt", tier: "B", price: 45000,
    tag: "Premium", tagColor: T.gold,
    description: "Heavyweight cotton, elevated construction. Premium version of our best-selling tee — because your faith deserves the finest.",
    colors: [
      { hex: "#FFFFFF", border: "#D5CDC3", name: "White", ink: "#1A1A1A" },
      { hex: "#1A1A1A", border: "#1A1A1A", name: "Black", ink: "#FFFFFF" },
    ],
    sizes: ["S","M","L","XL"], design: "gp",
  },
  {
    id: 3, name: "FAITH OVER FEAR Hoodie", type: "hoodie", tier: "A", price: 45000,
    tag: "New Drop", tagColor: T.green,
    description: "Oversized hoodie with Gothic-arch 'FAITH OVER FEAR' print and a centered cross. This is a statement you wear, not just say.",
    colors: [
      { hex: "#1A1A1A", border: "#1A1A1A", name: "Black",  ink: "#FFFFFF" },
      { hex: "#F0EBE0", border: "#D5CDC3", name: "Cream",  ink: "#1A1A1A" },
      { hex: "#374151", border: "#374151", name: "Slate",  ink: "#FFFFFF" },
    ],
    sizes: ["S","M","L","XL"], design: "fof",
  },
  {
    id: 4, name: "FAITH OVER FEAR Premium Hoodie", type: "hoodie", tier: "B", price: 60000,
    tag: "Premium", tagColor: T.gold,
    description: "Premium fleece-lined interior, oversized silhouette, embroidered cross detail. The ultimate statement piece for the faithful.",
    colors: [
      { hex: "#1A1A1A", border: "#1A1A1A", name: "Black", ink: "#FFFFFF" },
      { hex: "#F0EBE0", border: "#D5CDC3", name: "Cream", ink: "#1A1A1A" },
    ],
    sizes: ["S","M","L","XL"], design: "fof",
  },
  {
    id: 5, name: "THE LOVE OF GOD Tee", type: "tshirt", tier: "A", price: 30000,
    tag: null, tagColor: null,
    description: "Clean. Bold. True. 'THE LOVE OF GOD' in structured sans-serif across the chest. Minimalism that speaks maximum faith.",
    colors: [
      { hex: "#FFFFFF", border: "#D5CDC3", name: "White", ink: "#1A1A1A" },
      { hex: "#1A1A1A", border: "#1A1A1A", name: "Black", ink: "#FFFFFF" },
    ],
    sizes: ["S","M","L","XL"], design: "log",
  },
];

// ─── SVG PRODUCT MOCKUP ──────────────────────────────────────────────────────
function Mockup({ design, color, px = 200, type = "tshirt" }) {
  const c = color || { hex: "#FFFFFF", border: "#D5CDC3", name: "White", ink: "#1A1A1A" };
  const outline = (c.hex === "#FFFFFF" || c.hex === "#F0EBE0") ? "#D5CDC3" : "transparent";
  const uid = `s-${c.hex.replace("#", "")}-${design}`;
  const isHoodie = type === "hoodie";

  return (
    <svg viewBox="0 0 200 240" width={px} height={px * 1.2} style={{ display: "block", overflow: "visible" }}>
      <defs>
        <filter id={uid}>
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodOpacity="0.10" />
        </filter>
      </defs>

      {isHoodie ? (
        <g filter={`url(#${uid})`}>
          <path d="M65 28 L44 14 L10 50 L34 66 L34 214 L166 214 L166 66 L190 50 L156 14 L135 28 Q118 46 100 46 Q82 46 65 28Z"
            fill={c.hex} stroke={outline} strokeWidth="1.5" />
          <path d="M65 28 Q80 8 100 8 Q120 8 135 28 Q118 46 100 46 Q82 46 65 28Z"
            fill={c.hex} stroke={outline} strokeWidth="1.5" />
          <path d="M68 158 Q68 148 78 148 L122 148 Q132 148 132 158 L132 198 Q132 208 122 208 L78 208 Q68 208 68 198Z"
            fill="none" stroke={c.ink === "#FFFFFF" ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.07)"} strokeWidth="1" />
          <line x1="89" y1="42" x2="83" y2="74" stroke={c.ink === "#FFFFFF" ? "rgba(255,255,255,0.25)" : "rgba(0,0,0,0.1)"} strokeWidth="1.5" />
          <line x1="111" y1="42" x2="117" y2="74" stroke={c.ink === "#FFFFFF" ? "rgba(255,255,255,0.25)" : "rgba(0,0,0,0.1)"} strokeWidth="1.5" />
        </g>
      ) : (
        <g filter={`url(#${uid})`}>
          <path d="M65 24 L44 12 L10 48 L34 63 L34 214 L166 214 L166 63 L190 48 L156 12 L135 24 Q118 10 100 10 Q82 10 65 24Z"
            fill={c.hex} stroke={outline} strokeWidth="1.5" />
          <ellipse cx="100" cy="24" rx="26" ry="13" fill={c.hex} stroke={outline} strokeWidth="1" />
        </g>
      )}

      {design === "gp" && (
        <g>
          <text x="100" y="106" textAnchor="middle"
            fontFamily="'Times New Roman',Georgia,serif" fontSize="21" fontWeight="700"
            fill={c.ink} letterSpacing="2">GOD&apos;S</text>
          <text x="100" y="126" textAnchor="middle"
            fontFamily="'Helvetica Neue',Arial,sans-serif" fontSize="9" fontWeight="400"
            fill={c.ink} letterSpacing="5">PLANNED</text>
          <text x="100" y="142" textAnchor="middle"
            fontFamily="'Times New Roman',Georgia,serif" fontSize="9"
            fill={c.ink} opacity="0.45">✝</text>
        </g>
      )}
      {design === "fof" && (
        <g>
          <text x="56"  y="108" textAnchor="middle" fontFamily="'Times New Roman',Georgia,serif" fontSize="28" fontWeight="700" fill={c.ink} transform="rotate(-14,56,108)">F</text>
          <text x="75"  y="97"  textAnchor="middle" fontFamily="'Times New Roman',Georgia,serif" fontSize="28" fontWeight="700" fill={c.ink} transform="rotate(-6,75,97)">A</text>
          <text x="100" y="106" textAnchor="middle" fontFamily="'Times New Roman',Georgia,serif" fontSize="17" fill={c.ink}>✝</text>
          <text x="125" y="97"  textAnchor="middle" fontFamily="'Times New Roman',Georgia,serif" fontSize="28" fontWeight="700" fill={c.ink} transform="rotate(6,125,97)">T</text>
          <text x="144" y="108" textAnchor="middle" fontFamily="'Times New Roman',Georgia,serif" fontSize="28" fontWeight="700" fill={c.ink} transform="rotate(14,144,108)">H</text>
          <text x="100" y="125" textAnchor="middle" fontFamily="'Helvetica Neue',Arial,sans-serif" fontSize="7" fill={c.ink} letterSpacing="3" opacity="0.7">GOD&apos;S PLANNED</text>
          <text x="100" y="140" textAnchor="middle" fontFamily="'Times New Roman',Georgia,serif" fontSize="15" fill={c.ink} letterSpacing="3">OVER FEAR</text>
        </g>
      )}
      {design === "log" && (
        <g>
          <text x="100" y="110" textAnchor="middle"
            fontFamily="'Helvetica Neue',Arial,sans-serif" fontSize="11.5" fontWeight="700"
            fill={c.ink} letterSpacing="1.5">THE LOVE OF GOD</text>
          <text x="100" y="127" textAnchor="middle"
            fontFamily="'Helvetica Neue',Arial,sans-serif" fontSize="6.5"
            fill={c.ink} letterSpacing="3.5" opacity="0.55">SERVCRISTO</text>
        </g>
      )}
    </svg>
  );
}

// ─── UTILITIES ────────────────────────────────────────────────────────────────
const fmt = (n) => `UGX ${n.toLocaleString()}`;

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function GodsPlannedStore() {
  /* ── state ── */
  const [page,       setPage]       = useState("home");
  const [cart,       setCart]       = useState([]);
  const [cartOpen,   setCartOpen]   = useState(false);
  const [modal,      setModal]      = useState(null);   // product for detail modal
  const [mSize,      setMSize]      = useState("");
  const [mColorIdx,  setMColorIdx]  = useState(0);
  const [filter,     setFilter]     = useState("all");
  const [priceFlt,   setPriceFlt]   = useState("all");
  const [search,     setSearch]     = useState("");
  const [cStep,      setCStep]      = useState(1);
  const [payMethod,  setPayMethod]  = useState("mtn");
  const [form,       setForm]       = useState({
    name:"", email:"", phone:"", address:"", city:"", notes:"", momoNum:""
  });
  const [order,      setOrder]      = useState(null);
  const [toast,      setToast]      = useState("");
  const [mMenu,      setMMenu]      = useState(false);
  const [cardClr,    setCardClr]    = useState({});  // {productId: colorIdx}

  /* ── helpers ── */
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };
  const navTo = (p) => { setPage(p); setMMenu(false); window.scrollTo(0, 0); };
  const cartTotal = cart.reduce((s, i) => s + i.product.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const addToCart = (product, size, colorIdx) => {
    if (!size) { showToast("⚠ Please select a size"); return; }
    const key = `${product.id}|${size}|${colorIdx}`;
    const exists = cart.find(i => i.key === key);
    if (exists) setCart(cart.map(i => i.key === key ? { ...i, qty: i.qty + 1 } : i));
    else         setCart([...cart, { key, product, size, colorIdx, qty: 1 }]);
    showToast("✓ Added to cart");
    setModal(null);
    setTimeout(() => setCartOpen(true), 350);
  };
  const removeFromCart = (key) => setCart(cart.filter(i => i.key !== key));
  const updateQty = (key, d) => setCart(
    cart.map(i => i.key === key ? { ...i, qty: Math.max(1, i.qty + d) } : i)
  );
  const openModal = (product) => {
    setModal(product); setMSize(""); setMColorIdx(cardClr[product.id] || 0);
  };
  const filtered = PRODUCTS.filter(p => {
    const tOk  = filter  === "all" || p.type === filter;
    const prOk = priceFlt === "all"
      || (priceFlt === "budget"  && p.price <= 30000)
      || (priceFlt === "premium" && p.price >  30000);
    const sOk  = !search || p.name.toLowerCase().includes(search.toLowerCase());
    return tOk && prOk && sOk;
  });
  const placeOrder = () => {
    if (!form.name || !form.phone) { showToast("Please fill in your name and phone number"); return; }
    const id = "GP" + Math.random().toString(36).slice(2, 8).toUpperCase();
    setOrder({
      id, items: [...cart], total: cartTotal,
      customer: { ...form }, payment: payMethod,
      date: new Date().toLocaleDateString("en-UG", { weekday:"long", year:"numeric", month:"long", day:"numeric" }),
    });
    setCart([]); setCartOpen(false); setPage("confirmation"); setCStep(1);
    window.scrollTo(0, 0);
  };

  /* ── global CSS ── */
  const globalCSS = `
    *{margin:0;padding:0;box-sizing:border-box;}
    html{scroll-behavior:smooth;}
    body{overflow-x:hidden;background:${T.bg};}
    ::-webkit-scrollbar{width:4px;}
    ::-webkit-scrollbar-track{background:${T.bg};}
    ::-webkit-scrollbar-thumb{background:${T.border};}
    input,textarea{transition:border-color .2s;}
    input:focus,textarea:focus{border-color:${T.accent}!important;outline:none;}
    @keyframes fadeUp{from{opacity:0;transform:translateY(16px);}to{opacity:1;transform:translateY(0);}}
    @keyframes slideRight{from{opacity:0;transform:translateX(-16px);}to{opacity:1;transform:translateX(0);}}
    @keyframes pulse{0%,100%{opacity:1;}50%{opacity:.6;}}
    .fade-up{animation:fadeUp .5s ease both;}
    .nav-link{font-family:'Helvetica Neue',Arial,sans-serif;font-size:11px;letter-spacing:3px;text-transform:uppercase;cursor:pointer;color:${T.dark};transition:color .2s;padding:4px 0;}
    .nav-link:hover,.nav-link.active{color:${T.accent};}
    .btn-dark{background:${T.dark};color:${T.bg};border:none;padding:15px 36px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:11px;letter-spacing:4px;text-transform:uppercase;cursor:pointer;transition:all .2s;}
    .btn-dark:hover{background:${T.accent};}
    .btn-outline{background:transparent;color:${T.dark};border:1px solid ${T.dark};padding:14px 32px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:11px;letter-spacing:4px;text-transform:uppercase;cursor:pointer;transition:all .2s;}
    .btn-outline:hover{background:${T.dark};color:${T.bg};}
    .btn-accent{background:${T.accent};color:#fff;border:none;padding:15px 36px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:11px;letter-spacing:4px;text-transform:uppercase;cursor:pointer;transition:opacity .2s;}
    .btn-accent:hover{opacity:.88;}
    .product-card{background:${T.bgAlt};overflow:hidden;transition:transform .35s,box-shadow .35s;}
    .product-card:hover{transform:translateY(-6px);box-shadow:0 16px 40px rgba(0,0,0,0.10);}
    .size-btn{width:44px;height:44px;border:1px solid ${T.border};background:transparent;font-family:'Helvetica Neue',Arial,sans-serif;font-size:12px;letter-spacing:1px;cursor:pointer;transition:all .15s;}
    .size-btn:hover,.size-btn.active{background:${T.dark};color:${T.bg};border-color:${T.dark};}
    .filter-btn{padding:9px 18px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:10px;letter-spacing:2px;text-transform:uppercase;cursor:pointer;border:1px solid ${T.border};background:transparent;color:${T.dark};transition:all .15s;}
    .filter-btn:hover,.filter-btn.active-type{background:${T.dark};color:${T.bg};border-color:${T.dark};}
    .filter-btn.active-price{background:${T.accent};color:#fff;border-color:${T.accent};}
    .pay-opt{display:flex;align-items:center;gap:16px;padding:14px 18px;border:1px solid ${T.border};background:${T.bgAlt};cursor:pointer;margin-bottom:10px;transition:all .15s;}
    .pay-opt:hover,.pay-opt.selected{border-color:${T.accent};background:rgba(196,119,74,0.05);}
    .checkout-tab{padding:10px 20px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:10px;letter-spacing:3px;text-transform:uppercase;border:none;background:transparent;cursor:pointer;border-bottom:2px solid transparent;color:${T.muted};transition:all .2s;}
    .checkout-tab.active{color:${T.accent};border-bottom-color:${T.accent};}
    .checkout-tab.done{color:${T.dark};}
    @media(max-width:640px){
      .desk-nav{display:none!important;}
      .mob-menu-btn{display:block!important;}
      .checkout-grid{grid-template-columns:1fr!important;}
      .checkout-summary{position:relative!important;top:0!important;}
    }
    @media(min-width:641px){
      .mob-menu-btn{display:none!important;}
    }
  `;

  /* ═══════════════════════════ NAV ═══════════════════════════════════════ */
  const Nav = () => (
    <nav style={{
      position:"fixed", top:0, left:0, right:0, zIndex:1000,
      background:"rgba(248,244,239,0.96)", backdropFilter:"blur(14px)",
      borderBottom:`1px solid ${T.border}`, height:62,
      display:"flex", alignItems:"center", justifyContent:"space-between",
      padding:"0 clamp(20px,5vw,56px)"
    }}>
      {/* Logo */}
      <div onClick={() => navTo("home")} style={{ cursor:"pointer", userSelect:"none" }}>
        <div style={{ fontFamily:"'Times New Roman',Georgia,serif", fontWeight:700, fontSize:19, letterSpacing:4, lineHeight:1.1, color:T.dark }}>GOD&apos;S</div>
        <div style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:7, letterSpacing:7, color:T.muted }}>PLANNED</div>
      </div>

      {/* Desktop links */}
      <div className="desk-nav" style={{ display:"flex", gap:36, alignItems:"center" }}>
        {["home","shop","about","contact"].map(p => (
          <span key={p} className={`nav-link ${page === p ? "active":""}`} onClick={() => navTo(p)}>{p}</span>
        ))}
      </div>

      {/* Cart + hamburger */}
      <div style={{ display:"flex", gap:8, alignItems:"center" }}>
        <button onClick={() => setCartOpen(!cartOpen)} style={{
          background:"none", border:"none", cursor:"pointer", position:"relative",
          padding:"8px 12px", display:"flex", alignItems:"center", gap:6,
          fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:13
        }}>
          <span>🛍</span>
          {cartCount > 0 && (
            <span style={{
              position:"absolute", top:4, right:2, background:T.accent, color:"#fff",
              borderRadius:"50%", width:17, height:17, fontSize:9, fontWeight:700,
              display:"flex", alignItems:"center", justifyContent:"center"
            }}>{cartCount}</span>
          )}
        </button>
        <button className="mob-menu-btn" onClick={() => setMMenu(!mMenu)}
          style={{ background:"none", border:"none", cursor:"pointer", fontSize:22, padding:"6px" }}>
          {mMenu ? "✕" : "☰"}
        </button>
      </div>
    </nav>
  );

  /* Mobile menu */
  const MobileMenu = () => mMenu && (
    <div style={{
      position:"fixed", top:62, left:0, right:0, zIndex:999,
      background:T.bg, borderBottom:`1px solid ${T.border}`,
      padding:"12px 28px 20px", display:"flex", flexDirection:"column", gap:0,
      boxShadow:"0 8px 24px rgba(0,0,0,0.08)"
    }}>
      {["home","shop","about","contact"].map(p => (
        <div key={p} onClick={() => navTo(p)} style={{
          padding:"13px 0", borderBottom:`1px solid ${T.border}`,
          fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:12, letterSpacing:4,
          textTransform:"uppercase", cursor:"pointer", color: page === p ? T.accent : T.dark
        }}>{p}</div>
      ))}
    </div>
  );

  /* Toast */
  const Toast = () => toast && (
    <div style={{
      position:"fixed", bottom:28, left:"50%", transform:"translateX(-50%)",
      background:T.dark, color:T.bg, padding:"11px 26px",
      fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:13, letterSpacing:1,
      zIndex:9999, whiteSpace:"nowrap", animation:"fadeUp .3s ease",
      boxShadow:"0 4px 20px rgba(0,0,0,0.2)"
    }}>{toast}</div>
  );

  /* ═══════════════════════════ CART SIDEBAR ══════════════════════════════ */
  const CartSidebar = () => (
    <>
      {cartOpen && (
        <div onClick={() => setCartOpen(false)} style={{
          position:"fixed", inset:0, background:"rgba(0,0,0,0.35)", zIndex:1500,
          backdropFilter:"blur(2px)"
        }} />
      )}
      <div style={{
        position:"fixed", top:0, right:0, bottom:0, width:"min(100vw,420px)",
        background:T.bg, zIndex:1600, boxShadow:"-6px 0 32px rgba(0,0,0,0.14)",
        transform: cartOpen ? "translateX(0)" : "translateX(100%)",
        transition:"transform .38s cubic-bezier(.4,0,.2,1)",
        display:"flex", flexDirection:"column"
      }}>
        {/* Header */}
        <div style={{
          padding:"18px 24px", borderBottom:`1px solid ${T.border}`,
          display:"flex", justifyContent:"space-between", alignItems:"center"
        }}>
          <div>
            <h3 style={{ fontFamily:"'Times New Roman',Georgia,serif", fontSize:20, fontWeight:700 }}>Your Bag</h3>
            <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:11, color:T.muted, marginTop:2 }}>
              {cartCount} item{cartCount !== 1 ? "s" : ""}
            </p>
          </div>
          <button onClick={() => setCartOpen(false)}
            style={{ background:"none", border:"none", fontSize:26, cursor:"pointer", color:T.muted, lineHeight:1 }}>×</button>
        </div>

        {/* Items */}
        <div style={{ flex:1, overflowY:"auto", padding:"16px 24px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign:"center", padding:"72px 0" }}>
              <div style={{ fontSize:44, opacity:.18, marginBottom:16 }}>🛍</div>
              <p style={{ fontFamily:"'Times New Roman',Georgia,serif", fontStyle:"italic", fontSize:17, opacity:.5, marginBottom:24 }}>Your bag is empty.</p>
              <button className="btn-dark" onClick={() => { setCartOpen(false); navTo("shop"); }}>Shop Now</button>
            </div>
          ) : cart.map(item => (
            <div key={item.key} style={{ display:"flex", gap:14, padding:"14px 0", borderBottom:`1px solid ${T.border}` }}>
              <div style={{ flexShrink:0, background:T.cream, padding:8, display:"flex", alignItems:"center" }}>
                <Mockup design={item.product.design} color={item.product.colors[item.colorIdx]} px={70} type={item.product.type} />
              </div>
              <div style={{ flex:1, minWidth:0 }}>
                <p style={{ fontFamily:"'Times New Roman',serif", fontSize:14, fontWeight:700, lineHeight:1.3, marginBottom:4 }}>{item.product.name}</p>
                <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:11, color:T.muted, marginBottom:10 }}>
                  {item.product.colors[item.colorIdx]?.name} · Size {item.size}
                </p>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <div style={{ display:"flex", alignItems:"center", border:`1px solid ${T.border}` }}>
                    <button onClick={() => updateQty(item.key, -1)}
                      style={{ background:"none", border:"none", cursor:"pointer", padding:"4px 11px", fontSize:16 }}>−</button>
                    <span style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:13, minWidth:22, textAlign:"center" }}>{item.qty}</span>
                    <button onClick={() => updateQty(item.key, 1)}
                      style={{ background:"none", border:"none", cursor:"pointer", padding:"4px 11px", fontSize:16 }}>+</button>
                  </div>
                  <span style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:14, fontWeight:600, color:T.accent }}>
                    {fmt(item.product.price * item.qty)}
                  </span>
                </div>
              </div>
              <button onClick={() => removeFromCart(item.key)}
                style={{ background:"none", border:"none", cursor:"pointer", color:T.muted, fontSize:18, alignSelf:"flex-start", padding:"0 2px" }}>×</button>
            </div>
          ))}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div style={{ padding:"18px 24px", borderTop:`1px solid ${T.border}`, background:T.bgAlt }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
              <span style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:12, color:T.muted }}>Subtotal</span>
              <span style={{ fontFamily:"'Times New Roman',serif", fontSize:17, fontWeight:700 }}>{fmt(cartTotal)}</span>
            </div>
            <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:11, color:T.muted, marginBottom:18 }}>Delivery calculated at checkout</p>
            <button className="btn-accent" style={{ width:"100%", marginBottom:10 }}
              onClick={() => { setCartOpen(false); navTo("checkout"); }}>
              Checkout — {fmt(cartTotal)}
            </button>
            <button className="btn-outline" style={{ width:"100%" }} onClick={() => setCartOpen(false)}>Continue Shopping</button>
          </div>
        )}
      </div>
    </>
  );

  /* ═══════════════════════════ PRODUCT MODAL ═════════════════════════════ */
  const ProductModal = () => !modal ? null : (
    <div style={{
      position:"fixed", inset:0, zIndex:2000,
      display:"flex", alignItems:"center", justifyContent:"center",
      background:"rgba(0,0,0,0.55)", padding:"24px 16px",
      backdropFilter:"blur(4px)"
    }} onClick={e => e.target === e.currentTarget && setModal(null)}>
      <div style={{
        background:T.bg, maxWidth:820, width:"100%", maxHeight:"92vh",
        overflow:"auto", display:"grid",
        gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",
        animation:"fadeUp .3s ease"
      }}>
        {/* Image pane */}
        <div style={{
          display:"flex", alignItems:"center", justifyContent:"center",
          padding:"48px 40px", minHeight:320,
          background: (modal.colors[mColorIdx]?.hex === "#FFFFFF" || modal.colors[mColorIdx]?.hex === "#F0EBE0") ? T.cream : "#EDEBE6"
        }}>
          <Mockup design={modal.design} color={modal.colors[mColorIdx]} px={220} type={modal.type} />
        </div>

        {/* Info pane */}
        <div style={{ padding:"36px 32px" }}>
          <button onClick={() => setModal(null)} style={{
            float:"right", background:"none", border:"none", fontSize:26,
            cursor:"pointer", color:T.muted, lineHeight:1
          }}>×</button>

          {modal.tag && (
            <span style={{
              display:"inline-block", background:modal.tagColor, color:"#fff",
              fontSize:9, letterSpacing:2, padding:"4px 10px", marginBottom:14,
              fontFamily:"'Helvetica Neue',Arial,sans-serif", textTransform:"uppercase"
            }}>{modal.tag}</span>
          )}
          <h2 style={{ fontFamily:"'Times New Roman',Georgia,serif", fontSize:26, fontWeight:700, lineHeight:1.25, marginBottom:8 }}>{modal.name}</h2>
          <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:20, fontWeight:700, color:T.accent, marginBottom:20 }}>{fmt(modal.price)}</p>
          <p style={{ fontFamily:"'Times New Roman',Georgia,serif", fontStyle:"italic", fontSize:14, lineHeight:1.85, color:T.muted, marginBottom:26, paddingBottom:22, borderBottom:`1px solid ${T.border}` }}>{modal.description}</p>

          {/* Color */}
          <div style={{ marginBottom:22 }}>
            <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:10, letterSpacing:3, textTransform:"uppercase", marginBottom:10 }}>
              Colour: <strong style={{ color:T.dark }}>{modal.colors[mColorIdx]?.name}</strong>
            </p>
            <div style={{ display:"flex", gap:10 }}>
              {modal.colors.map((c, i) => (
                <div key={i} title={c.name} onClick={() => setMColorIdx(i)} style={{
                  width:26, height:26, borderRadius:"50%", background:c.hex,
                  border:i === mColorIdx ? `2px solid ${T.accent}` : `1px solid ${c.border}`,
                  cursor:"pointer",
                  boxShadow:i === mColorIdx ? `0 0 0 3px rgba(196,119,74,0.22)` : "none",
                  transition:"all .15s"
                }} />
              ))}
            </div>
          </div>

          {/* Size */}
          <div style={{ marginBottom:28 }}>
            <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:10, letterSpacing:3, textTransform:"uppercase", marginBottom:10 }}>Size</p>
            <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
              {modal.sizes.map(s => (
                <button key={s} className={`size-btn ${mSize === s ? "active" : ""}`} onClick={() => setMSize(s)}>{s}</button>
              ))}
            </div>
          </div>

          <button className="btn-accent" style={{ width:"100%", marginBottom:10, padding:"16px" }}
            onClick={() => addToCart(modal, mSize, mColorIdx)}>
            Add to Bag
          </button>
          <button className="btn-outline" style={{ width:"100%", padding:"13px" }} onClick={() => setModal(null)}>
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );

  /* ═══════════════════════════ HOME PAGE ═════════════════════════════════ */
  const HomePage = () => (
    <div>
      {/* ── Hero ── */}
      <section style={{
        minHeight:"100vh", display:"flex", flexDirection:"column",
        alignItems:"center", justifyContent:"center", textAlign:"center",
        padding:"80px clamp(20px,6vw,80px) 60px", position:"relative", overflow:"hidden",
        background:`linear-gradient(165deg, ${T.bg} 0%, ${T.cream} 100%)`
      }}>
        {/* Oversized BG word */}
        <div style={{
          position:"absolute", fontFamily:"'Times New Roman',serif", fontWeight:900,
          fontSize:"clamp(100px,25vw,260px)", color:"rgba(0,0,0,0.025)", letterSpacing:8,
          userSelect:"none", pointerEvents:"none", top:"50%", left:"50%",
          transform:"translate(-50%,-52%)", whiteSpace:"nowrap", zIndex:0
        }}>GOD&apos;S</div>

        <div style={{ position:"relative", zIndex:1 }} className="fade-up">
          <div style={{ fontSize:18, color:T.accent, letterSpacing:12, marginBottom:28, opacity:.7 }}>✝</div>
          <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:10, letterSpacing:7, textTransform:"uppercase", color:T.muted, marginBottom:18 }}>
            Faith · Style · Purpose
          </p>
          <h1 style={{
            fontFamily:"'Times New Roman',Georgia,serif", fontWeight:700,
            fontSize:"clamp(64px,13vw,130px)", lineHeight:.88, letterSpacing:-3, color:T.dark
          }}>GOD&apos;S</h1>
          <h1 style={{
            fontFamily:"'Times New Roman',Georgia,serif", fontWeight:700,
            fontSize:"clamp(64px,13vw,130px)", lineHeight:.88, letterSpacing:-3, color:T.accent, marginBottom:32
          }}>PLANNED</h1>
          <p style={{
            fontFamily:"'Times New Roman',Georgia,serif", fontStyle:"italic",
            fontSize:"clamp(15px,2.4vw,20px)", color:T.muted, maxWidth:420,
            lineHeight:1.8, marginBottom:52, margin:"0 auto 52px"
          }}>
            Christian streetwear crafted for believers who carry their convictions with style.
          </p>
          <div style={{ display:"flex", gap:14, flexWrap:"wrap", justifyContent:"center" }}>
            <button className="btn-dark" onClick={() => navTo("shop")}>Shop Collection</button>
            <button className="btn-outline" onClick={() => navTo("about")}>Our Story</button>
          </div>
        </div>

        <div style={{ position:"absolute", bottom:28, left:"50%", transform:"translateX(-50%)", opacity:.3, animation:"pulse 2s ease infinite", fontSize:18 }}>↓</div>
      </section>

      {/* ── Featured strip (dark) ── */}
      <section style={{ padding:"80px clamp(20px,6vw,72px)", background:T.dark }}>
        <div style={{ textAlign:"center", marginBottom:52 }}>
          <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:9, letterSpacing:6, color:T.accent, marginBottom:12, textTransform:"uppercase" }}>Latest Drops</p>
          <h2 style={{ fontFamily:"'Times New Roman',Georgia,serif", fontWeight:700, fontSize:"clamp(32px,5vw,52px)", color:T.bg }}>The Collection</h2>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(230px,1fr))", gap:20, maxWidth:1080, margin:"0 auto" }}>
          {PRODUCTS.slice(0, 4).map(p => {
            const ci = cardClr[p.id] ?? 0;
            return (
              <div key={p.id} onClick={() => openModal(p)} style={{
                background:"#242424", cursor:"pointer", padding:"28px 20px 20px",
                display:"flex", flexDirection:"column", alignItems:"center", gap:14,
                transition:"transform .3s"
              }}
                onMouseEnter={e => e.currentTarget.style.transform = "translateY(-4px)"}
                onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
              >
                <Mockup design={p.design} color={p.colors[ci]} px={150} type={p.type} />
                <div style={{ width:"100%" }}>
                  {p.tag && <span style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:8, letterSpacing:2, background:p.tagColor, color:"#fff", padding:"3px 8px", textTransform:"uppercase" }}>{p.tag}</span>}
                  <p style={{ fontFamily:"'Times New Roman',serif", fontSize:15, color:T.bg, marginTop:8, marginBottom:4 }}>{p.name}</p>
                  <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:13, color:T.accent, fontWeight:600 }}>{fmt(p.price)}</p>
                </div>
                <div style={{ display:"flex", gap:8, width:"100%" }}>
                  {p.colors.map((c, i) => (
                    <div key={i} onClick={e => { e.stopPropagation(); setCardClr({ ...cardClr, [p.id]: i }); }}
                      style={{ width:15, height:15, borderRadius:"50%", background:c.hex, border:i === ci ? `2px solid ${T.accent}` : `1px solid ${c.border}`, cursor:"pointer" }}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ textAlign:"center", marginTop:48 }}>
          <button className="btn-outline" style={{ color:T.bg, borderColor:T.bg }} onClick={() => navTo("shop")} >View All Products</button>
        </div>
      </section>

      {/* ── Values ── */}
      <section style={{ padding:"80px clamp(20px,6vw,72px)", background:T.bg }}>
        <div style={{ maxWidth:860, margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:48, textAlign:"center" }}>
          {[
            { icon:"✝", title:"Faith-First",   text:"Every design carries a message rooted in scripture and conviction." },
            { icon:"✦", title:"Quality Craft",  text:"Premium cotton, thoughtful construction. Pieces built to last seasons." },
            { icon:"♡", title:"Community",      text:"Wear our pieces and join a community of believers walking boldly." },
          ].map((v, i) => (
            <div key={i}>
              <div style={{ fontSize:28, color:T.accent, marginBottom:16 }}>{v.icon}</div>
              <h3 style={{ fontFamily:"'Times New Roman',Georgia,serif", fontSize:20, fontWeight:700, marginBottom:10 }}>{v.title}</h3>
              <p style={{ fontFamily:"'Times New Roman',Georgia,serif", fontStyle:"italic", fontSize:14, lineHeight:1.85, color:T.muted }}>{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Scripture banner ── */}
      <section style={{ background:T.accent, padding:"80px 24px", textAlign:"center" }}>
        <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:9, letterSpacing:6, color:"rgba(255,255,255,.65)", marginBottom:18, textTransform:"uppercase" }}>Your Faith, Your Style</p>
        <h2 style={{ fontFamily:"'Times New Roman',Georgia,serif", fontWeight:700, fontSize:"clamp(26px,5vw,46px)", color:"#fff", lineHeight:1.25, marginBottom:20 }}>
          "For I know the plans<br />I have for you"
        </h2>
        <p style={{ fontFamily:"'Times New Roman',Georgia,serif", fontStyle:"italic", fontSize:15, color:"rgba(255,255,255,.75)", marginBottom:36 }}>Jeremiah 29:11</p>
        <button style={{ background:"#fff", color:T.accent, border:"none", padding:"15px 40px", fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:11, letterSpacing:4, textTransform:"uppercase", cursor:"pointer", fontWeight:600 }}
          onClick={() => navTo("shop")}>Shop Now</button>
      </section>

      <Footer />
    </div>
  );

  /* ═══════════════════════════ SHOP PAGE ═════════════════════════════════ */
  const ShopPage = () => (
    <div style={{ paddingTop:62, background:T.bg, minHeight:"100vh" }}>
      {/* Header */}
      <div style={{ padding:"52px clamp(20px,6vw,72px) 32px" }}>
        <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:9, letterSpacing:6, color:T.muted, marginBottom:12, textTransform:"uppercase" }}>Browse</p>
        <h1 style={{ fontFamily:"'Times New Roman',Georgia,serif", fontWeight:700, fontSize:"clamp(38px,7vw,66px)", marginBottom:36 }}>The Collection</h1>

        {/* Filters */}
        <div style={{ display:"flex", gap:8, flexWrap:"wrap", alignItems:"center", marginBottom:44 }}>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products…"
            style={{
              padding:"9px 15px", border:`1px solid ${T.border}`, background:T.bgAlt,
              fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:13, flex:"1 1 180px", minWidth:130
            }}
          />
          {[{v:"all",l:"All"},{v:"tshirt",l:"T-Shirts"},{v:"hoodie",l:"Hoodies"}].map(b => (
            <button key={b.v} className={`filter-btn ${filter === b.v ? "active-type" : ""}`} onClick={() => setFilter(b.v)}>{b.l}</button>
          ))}
          {[{v:"all",l:"All Prices"},{v:"budget",l:"Under 35k"},{v:"premium",l:"Premium"}].map(b => (
            <button key={b.v} className={`filter-btn ${priceFlt === b.v ? "active-price" : ""}`} onClick={() => setPriceFlt(b.v)}>{b.l}</button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div style={{ padding:"0 clamp(20px,6vw,72px) 80px" }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign:"center", padding:"80px 0", color:T.muted }}>
            <p style={{ fontFamily:"'Times New Roman',serif", fontSize:20, fontStyle:"italic" }}>No products match your filters.</p>
          </div>
        ) : (
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:28 }}>
            {filtered.map(p => {
              const ci = cardClr[p.id] ?? 0;
              return (
                <div key={p.id} className="product-card">
                  {/* Image */}
                  <div onClick={() => openModal(p)} style={{
                    cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center",
                    padding:"36px 28px 20px", position:"relative",
                    background:(p.colors[ci].hex === "#FFFFFF" || p.colors[ci].hex === "#F0EBE0") ? T.cream : "#EDEBE6"
                  }}>
                    {p.tag && (
                      <span style={{
                        position:"absolute", top:14, left:14, background:p.tagColor,
                        color:"#fff", fontSize:8, letterSpacing:2, padding:"4px 9px",
                        fontFamily:"'Helvetica Neue',Arial,sans-serif", textTransform:"uppercase"
                      }}>{p.tag}</span>
                    )}
                    <Mockup design={p.design} color={p.colors[ci]} px={185} type={p.type} />
                  </div>

                  {/* Info */}
                  <div style={{ padding:"16px 20px 22px" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>
                      <h3 style={{ fontFamily:"'Times New Roman',Georgia,serif", fontSize:16, fontWeight:700, lineHeight:1.3, flex:1 }}>{p.name}</h3>
                      <span style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:14, fontWeight:700, color:T.accent, marginLeft:10, whiteSpace:"nowrap" }}>{fmt(p.price)}</span>
                    </div>
                    <p style={{ fontFamily:"'Times New Roman',Georgia,serif", fontStyle:"italic", fontSize:13, color:T.muted, marginBottom:16, lineHeight:1.65 }}>
                      {p.description.slice(0, 75)}…
                    </p>

                    {/* Colour swatches */}
                    <div style={{ display:"flex", gap:8, marginBottom:16 }}>
                      {p.colors.map((c, i) => (
                        <div key={i} title={c.name} onClick={() => setCardClr({ ...cardClr, [p.id]: i })} style={{
                          width:20, height:20, borderRadius:"50%", background:c.hex,
                          border: i === ci ? `2px solid ${T.accent}` : `1px solid ${c.border}`,
                          cursor:"pointer", transition:"all .15s",
                          boxShadow: i === ci ? `0 0 0 2px rgba(196,119,74,0.25)` : "none"
                        }} />
                      ))}
                    </div>

                    <button
                      onClick={() => openModal(p)}
                      style={{
                        width:"100%", padding:"12px", background:T.dark, color:T.bg,
                        border:"none", fontFamily:"'Helvetica Neue',Arial,sans-serif",
                        fontSize:10, letterSpacing:3, textTransform:"uppercase", cursor:"pointer",
                        transition:"background .2s"
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = T.accent}
                      onMouseLeave={e => e.currentTarget.style.background = T.dark}
                    >
                      Select Size & Add
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );

  /* ═══════════════════════════ CHECKOUT PAGE ═════════════════════════════ */
  const CheckoutPage = () => {
    if (cart.length === 0) return (
      <div style={{ paddingTop:62, minHeight:"80vh", display:"flex", alignItems:"center", justifyContent:"center" }}>
        <div style={{ textAlign:"center", padding:40 }}>
          <p style={{ fontFamily:"'Times New Roman',serif", fontSize:20, color:T.muted, fontStyle:"italic", marginBottom:28 }}>Your bag is empty.</p>
          <button className="btn-dark" onClick={() => navTo("shop")}>Shop Now</button>
        </div>
      </div>
    );

    return (
      <div style={{ paddingTop:62, background:T.bg, minHeight:"100vh" }}>
        <div style={{ padding:"52px clamp(20px,5vw,56px)", maxWidth:1060, margin:"0 auto" }}>
          <h1 style={{ fontFamily:"'Times New Roman',Georgia,serif", fontSize:"clamp(28px,5vw,44px)", fontWeight:700, marginBottom:10 }}>Checkout</h1>

          {/* Step tabs */}
          <div style={{ display:"flex", borderBottom:`2px solid ${T.border}`, marginBottom:40 }}>
            {["Order Details","Payment","Review & Place"].map((s, i) => (
              <button key={i}
                className={`checkout-tab ${cStep === i+1 ? "active" : cStep > i+1 ? "done" : ""}`}
                onClick={() => i+1 < cStep && setCStep(i+1)}
                style={{ whiteSpace:"nowrap" }}
              >
                {cStep > i+1 ? "✓ " : `${i+1}. `}{s}
              </button>
            ))}
          </div>

          <div className="checkout-grid" style={{ display:"grid", gridTemplateColumns:"1fr 340px", gap:36, alignItems:"start" }}>
            {/* ── LEFT: form ── */}
            <div>
              {/* Step 1 */}
              {cStep === 1 && (
                <div className="fade-up">
                  <h3 style={{ fontFamily:"'Times New Roman',serif", fontSize:22, marginBottom:22 }}>Contact &amp; Delivery</h3>
                  <div style={{ display:"grid", gap:16 }}>
                    {[
                      { key:"name",    label:"Full Name *",       type:"text",  ph:"Your full name" },
                      { key:"email",   label:"Email Address",     type:"email", ph:"your@email.com" },
                      { key:"phone",   label:"Phone Number *",    type:"tel",   ph:"+256 7XX XXX XXX" },
                      { key:"address", label:"Delivery Address",  type:"text",  ph:"Street, area, landmark" },
                      { key:"city",    label:"City / Town",       type:"text",  ph:"Kampala, Jinja, Entebbe…" },
                    ].map(f => (
                      <div key={f.key}>
                        <label style={{ display:"block", fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:10, letterSpacing:3, textTransform:"uppercase", color:T.muted, marginBottom:7 }}>{f.label}</label>
                        <input type={f.type} value={form[f.key]} placeholder={f.ph}
                          onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                          style={{ width:"100%", padding:"12px 15px", border:`1px solid ${T.border}`, background:T.bgAlt, fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:14 }}
                        />
                      </div>
                    ))}
                    <div>
                      <label style={{ display:"block", fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:10, letterSpacing:3, textTransform:"uppercase", color:T.muted, marginBottom:7 }}>Order Notes</label>
                      <textarea rows={3} value={form.notes} placeholder="Special instructions, preferred delivery time…"
                        onChange={e => setForm({ ...form, notes: e.target.value })}
                        style={{ width:"100%", padding:"12px 15px", border:`1px solid ${T.border}`, background:T.bgAlt, fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:14, resize:"vertical" }}
                      />
                    </div>
                    <button className="btn-accent" style={{ padding:"15px" }}
                      onClick={() => {
                        if (!form.name || !form.phone) { showToast("Please fill in your name and phone number"); return; }
                        setCStep(2);
                      }}>Continue to Payment →</button>
                  </div>
                </div>
              )}

              {/* Step 2 */}
              {cStep === 2 && (
                <div className="fade-up">
                  <h3 style={{ fontFamily:"'Times New Roman',serif", fontSize:22, marginBottom:22 }}>Payment Method</h3>
                  {[
                    { id:"mtn",    icon:"📱", label:"MTN Mobile Money",    sub:"Pay via MTN MoMo — receive a prompt instantly" },
                    { id:"airtel", icon:"📱", label:"Airtel Money",        sub:"Pay via Airtel Money" },
                    { id:"card",   icon:"💳", label:"Visa / Mastercard",   sub:"Secure card payment via Flutterwave" },
                    { id:"cod",    icon:"🤝", label:"Cash on Delivery",    sub:"Pay when your order arrives" },
                  ].map(pm => (
                    <div key={pm.id} className={`pay-opt ${payMethod === pm.id ? "selected" : ""}`} onClick={() => setPayMethod(pm.id)}>
                      <div style={{
                        width:19, height:19, borderRadius:"50%", flexShrink:0,
                        border:`2px solid ${payMethod === pm.id ? T.accent : T.border}`,
                        display:"flex", alignItems:"center", justifyContent:"center"
                      }}>
                        {payMethod === pm.id && <div style={{ width:9, height:9, borderRadius:"50%", background:T.accent }} />}
                      </div>
                      <span style={{ fontSize:20 }}>{pm.icon}</span>
                      <div>
                        <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:14, fontWeight:600, marginBottom:2 }}>{pm.label}</p>
                        <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:11, color:T.muted }}>{pm.sub}</p>
                      </div>
                    </div>
                  ))}

                  {/* Conditional fields */}
                  {(payMethod === "mtn" || payMethod === "airtel") && (
                    <div style={{ marginTop:18, padding:20, background:T.cream, border:`1px solid ${T.border}` }}>
                      <label style={{ display:"block", fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:10, letterSpacing:3, textTransform:"uppercase", color:T.muted, marginBottom:7 }}>
                        {payMethod === "mtn" ? "MTN MoMo" : "Airtel Money"} Number
                      </label>
                      <input value={form.momoNum} placeholder={payMethod === "mtn" ? "077X XXX XXX" : "075X XXX XXX"}
                        onChange={e => setForm({ ...form, momoNum: e.target.value })}
                        style={{ width:"100%", padding:"12px 15px", border:`1px solid ${T.border}`, background:T.bgAlt, fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:14 }}
                      />
                      <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:12, color:T.muted, marginTop:8 }}>
                        ⚡ You&apos;ll receive a prompt to confirm payment of <strong>{fmt(cartTotal)}</strong>
                      </p>
                    </div>
                  )}
                  {payMethod === "card" && (
                    <div style={{ marginTop:18, padding:20, background:T.cream, border:`1px solid ${T.border}` }}>
                      <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:12, color:T.muted, marginBottom:14 }}>🔒 Secure payment powered by Flutterwave</p>
                      <div style={{ display:"grid", gap:12 }}>
                        <input placeholder="Card Number (16 digits)" style={{ padding:"12px 15px", border:`1px solid ${T.border}`, background:T.bgAlt, fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:14 }} />
                        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                          <input placeholder="MM / YY" style={{ padding:"12px 15px", border:`1px solid ${T.border}`, background:T.bgAlt, fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:14 }} />
                          <input placeholder="CVV" style={{ padding:"12px 15px", border:`1px solid ${T.border}`, background:T.bgAlt, fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:14 }} />
                        </div>
                      </div>
                    </div>
                  )}
                  {payMethod === "cod" && (
                    <div style={{ marginTop:18, padding:20, background:T.cream, border:`1px solid ${T.border}` }}>
                      <p style={{ fontFamily:"'Times New Roman',Georgia,serif", fontStyle:"italic", fontSize:14, lineHeight:1.85, color:T.muted }}>
                        Pay cash when your order arrives, or transfer Mobile Money before delivery to:<br />
                        <strong style={{ color:T.dark }}>0786 123 456</strong> — God&apos;s Planned UG
                      </p>
                    </div>
                  )}

                  <div style={{ display:"flex", gap:10, marginTop:22 }}>
                    <button className="btn-outline" style={{ padding:"13px 22px" }} onClick={() => setCStep(1)}>← Back</button>
                    <button className="btn-accent" style={{ flex:1 }} onClick={() => setCStep(3)}>Review Order →</button>
                  </div>
                </div>
              )}

              {/* Step 3 */}
              {cStep === 3 && (
                <div className="fade-up">
                  <h3 style={{ fontFamily:"'Times New Roman',serif", fontSize:22, marginBottom:22 }}>Review &amp; Confirm</h3>

                  {[
                    { title:"Delivery Details", step:1, content: (
                      <p style={{ fontFamily:"'Times New Roman',serif", fontSize:14, lineHeight:1.9 }}>
                        <strong>{form.name}</strong><br />
                        {form.phone}{form.email && <><br />{form.email}</>}
                        {form.address && <><br />{form.address}</>}
                        {form.city && <>, {form.city}</>}
                      </p>
                    )},
                    { title:"Payment Method", step:2, content: (
                      <p style={{ fontFamily:"'Times New Roman',serif", fontSize:14 }}>
                        {{ mtn:"📱 MTN Mobile Money", airtel:"📱 Airtel Money", card:"💳 Visa/Mastercard (Flutterwave)", cod:"🤝 Cash on Delivery" }[payMethod]}
                        {(payMethod === "mtn" || payMethod === "airtel") && form.momoNum && ` — ${form.momoNum}`}
                      </p>
                    )},
                  ].map((sec, i) => (
                    <div key={i} style={{ background:T.bgAlt, border:`1px solid ${T.border}`, padding:20, marginBottom:16 }}>
                      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
                        <h4 style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:10, letterSpacing:3, textTransform:"uppercase", color:T.muted }}>{sec.title}</h4>
                        <span onClick={() => setCStep(sec.step)} style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:11, color:T.accent, cursor:"pointer", textDecoration:"underline" }}>Edit</span>
                      </div>
                      {sec.content}
                    </div>
                  ))}

                  {form.notes && (
                    <div style={{ borderLeft:`3px solid ${T.accent}`, paddingLeft:16, marginBottom:16 }}>
                      <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:10, color:T.muted, marginBottom:4 }}>ORDER NOTES</p>
                      <p style={{ fontFamily:"'Times New Roman',serif", fontStyle:"italic", fontSize:13 }}>{form.notes}</p>
                    </div>
                  )}

                  <button className="btn-dark" style={{ width:"100%", padding:"18px", fontSize:13, letterSpacing:4, marginBottom:12 }} onClick={placeOrder}>
                    Place Order — {fmt(cartTotal)}
                  </button>
                  <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:11, color:T.muted, textAlign:"center", lineHeight:1.7 }}>
                    By placing your order you agree to our terms. We&apos;ll confirm via {form.phone}.
                  </p>
                </div>
              )}
            </div>

            {/* ── RIGHT: summary ── */}
            <div className="checkout-summary" style={{ background:T.bgAlt, border:`1px solid ${T.border}`, padding:24, position:"sticky", top:80 }}>
              <h3 style={{ fontFamily:"'Times New Roman',serif", fontSize:18, fontWeight:700, marginBottom:18, paddingBottom:14, borderBottom:`1px solid ${T.border}` }}>Order Summary</h3>
              {cart.map(item => (
                <div key={item.key} style={{ display:"flex", gap:12, marginBottom:14, paddingBottom:14, borderBottom:`1px solid ${T.border}` }}>
                  <div style={{ flexShrink:0, background:T.cream }}>
                    <Mockup design={item.product.design} color={item.product.colors[item.colorIdx]} px={58} type={item.product.type} />
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <p style={{ fontFamily:"'Times New Roman',serif", fontSize:13, fontWeight:700, lineHeight:1.3, marginBottom:3 }}>{item.product.name}</p>
                    <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:10, color:T.muted }}>
                      {item.product.colors[item.colorIdx]?.name} · {item.size} · ×{item.qty}
                    </p>
                  </div>
                  <span style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:13, fontWeight:600, whiteSpace:"nowrap" }}>{fmt(item.product.price * item.qty)}</span>
                </div>
              ))}
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                <span style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:12, color:T.muted }}>Subtotal</span>
                <span style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:14 }}>{fmt(cartTotal)}</span>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:16 }}>
                <span style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:12, color:T.muted }}>Delivery</span>
                <span style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:12, color:T.green }}>TBD at handover</span>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", padding:"14px 0", borderTop:`2px solid ${T.dark}` }}>
                <span style={{ fontFamily:"'Times New Roman',serif", fontSize:16, fontWeight:700 }}>Total</span>
                <span style={{ fontFamily:"'Times New Roman',serif", fontSize:18, fontWeight:700, color:T.accent }}>{fmt(cartTotal)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  /* ═══════════════════════════ CONFIRMATION PAGE ══════════════════════════ */
  const ConfirmationPage = () => !order ? null : (
    <div style={{ paddingTop:62, background:T.bg, minHeight:"100vh" }}>
      <div style={{ maxWidth:680, margin:"0 auto", padding:"80px clamp(20px,5vw,56px)" }}>
        {/* Success badge */}
        <div style={{ textAlign:"center", marginBottom:52 }} className="fade-up">
          <div style={{ fontSize:38, color:T.accent, marginBottom:14 }}>✝</div>
          <div style={{
            width:62, height:62, borderRadius:"50%", background:T.green,
            display:"flex", alignItems:"center", justifyContent:"center",
            margin:"0 auto 20px", fontSize:24, color:"#fff"
          }}>✓</div>
          <h1 style={{ fontFamily:"'Times New Roman',Georgia,serif", fontWeight:700, fontSize:"clamp(28px,5vw,42px)", marginBottom:14 }}>Order Confirmed!</h1>
          <p style={{ fontFamily:"'Times New Roman',Georgia,serif", fontStyle:"italic", fontSize:16, color:T.muted, lineHeight:1.9, maxWidth:420, margin:"0 auto" }}>
            "Commit to the LORD whatever you do,<br />and he will establish your plans."
          </p>
          <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:11, color:T.muted, letterSpacing:2, marginTop:8 }}>— Proverbs 16:3</p>
        </div>

        {/* Receipt card */}
        <div style={{ background:T.bgAlt, border:`1px solid ${T.border}`, padding:"32px", marginBottom:28 }}>
          {/* Receipt header */}
          <div style={{ textAlign:"center", marginBottom:26, paddingBottom:18, borderBottom:`1px solid ${T.border}` }}>
            <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:8, letterSpacing:5, color:T.muted, marginBottom:6 }}>ORDER RECEIPT</p>
            <h2 style={{ fontFamily:"'Times New Roman',Georgia,serif", fontSize:22, fontWeight:700, marginBottom:4 }}>GOD&apos;S PLANNED</h2>
            <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:11, color:T.muted }}>godsplanned.ug · @godsplanned</p>
          </div>

          {/* Meta */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:22, paddingBottom:18, borderBottom:`1px solid ${T.border}` }}>
            {[
              { l:"Order #",   v: order.id },
              { l:"Date",      v: order.date },
              { l:"Customer",  v: order.customer.name },
              { l:"Payment",   v: { mtn:"MTN Mobile Money", airtel:"Airtel Money", card:"Visa/Mastercard", cod:"Cash on Delivery" }[order.payment] },
            ].map((m, i) => (
              <div key={i}>
                <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:9, letterSpacing:3, textTransform:"uppercase", color:T.muted, marginBottom:5 }}>{m.l}</p>
                <p style={{ fontFamily:"'Times New Roman',serif", fontSize:14, fontWeight:600 }}>{m.v}</p>
              </div>
            ))}
          </div>

          {/* Items */}
          <div style={{ marginBottom:20 }}>
            {order.items.map((item, i) => (
              <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 0", borderBottom:`1px solid #F0E8E0` }}>
                <div>
                  <p style={{ fontFamily:"'Times New Roman',serif", fontSize:14, fontWeight:600, marginBottom:2 }}>{item.product.name}</p>
                  <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:11, color:T.muted }}>
                    {item.product.colors[item.colorIdx]?.name} · Size {item.size} · Qty {item.qty}
                  </p>
                </div>
                <span style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:14, fontWeight:600 }}>{fmt(item.product.price * item.qty)}</span>
              </div>
            ))}
          </div>

          {/* Total */}
          <div style={{ display:"flex", justifyContent:"space-between", padding:"14px 0", borderTop:`2px solid ${T.dark}`, marginBottom:20 }}>
            <span style={{ fontFamily:"'Times New Roman',serif", fontSize:18, fontWeight:700 }}>Total</span>
            <span style={{ fontFamily:"'Times New Roman',serif", fontSize:20, fontWeight:700, color:T.accent }}>{fmt(order.total)}</span>
          </div>

          {/* Delivery */}
          <div style={{ padding:16, background:T.cream }}>
            <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:9, letterSpacing:3, textTransform:"uppercase", color:T.muted, marginBottom:8 }}>Delivering To</p>
            <p style={{ fontFamily:"'Times New Roman',serif", fontSize:14, lineHeight:1.9 }}>
              {order.customer.name}<br />{order.customer.phone}
              {order.customer.address && <><br />{order.customer.address}</>}
              {order.customer.city && <>, {order.customer.city}</>}
            </p>
          </div>

          {/* Notes */}
          {order.customer.notes && (
            <div style={{ borderLeft:`3px solid ${T.accent}`, paddingLeft:16, marginTop:16 }}>
              <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:9, color:T.muted, marginBottom:4 }}>ORDER NOTES</p>
              <p style={{ fontFamily:"'Times New Roman',serif", fontStyle:"italic", fontSize:13 }}>{order.customer.notes}</p>
            </div>
          )}

          {/* Footer message */}
          <div style={{ textAlign:"center", marginTop:26, paddingTop:18, borderTop:`1px solid ${T.border}` }}>
            <p style={{ fontFamily:"'Times New Roman',Georgia,serif", fontStyle:"italic", fontSize:13, color:T.muted, lineHeight:1.9 }}>
              Thank you! We&apos;ll contact you at <strong>{order.customer.phone}</strong> to confirm delivery.
            </p>
            <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:8, letterSpacing:4, color:T.muted, marginTop:10, textTransform:"uppercase" }}>
              God&apos;s Planned · Faith. Style. Purpose.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
          <button className="btn-accent" onClick={() => navTo("shop")}>Continue Shopping</button>
          <button className="btn-outline" onClick={() => navTo("home")}>Back to Home</button>
        </div>
      </div>
    </div>
  );

  /* ═══════════════════════════ ABOUT PAGE ════════════════════════════════ */
  const AboutPage = () => (
    <div style={{ paddingTop:62, background:T.bg }}>
      <div style={{ maxWidth:700, margin:"0 auto", padding:"80px clamp(20px,5vw,56px)" }}>
        <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:9, letterSpacing:6, color:T.muted, marginBottom:18, textTransform:"uppercase" }}>Our Story</p>
        <h1 style={{ fontFamily:"'Times New Roman',Georgia,serif", fontWeight:700, fontSize:"clamp(42px,9vw,76px)", lineHeight:.9, marginBottom:52 }}>Born from<br />Faith.</h1>

        <div style={{ fontFamily:"'Times New Roman',Georgia,serif", fontSize:18, lineHeight:2, color:T.muted, marginBottom:48 }}>
          <p style={{ marginBottom:24, color:T.dark }}>
            God&apos;s Planned was born from a simple conviction: your wardrobe should reflect your values. We are a Christian streetwear brand from Uganda, crafting pieces for believers who carry their faith boldly — in church, on campus, and in the streets.
          </p>
          <div style={{ borderLeft:`3px solid ${T.accent}`, paddingLeft:24, marginBottom:24 }}>
            <p style={{ fontStyle:"italic", fontSize:20, color:T.dark, lineHeight:1.7 }}>"For I know the plans I have for you," declares the LORD, "plans to prosper you and not to harm you, plans to give you hope and a future."</p>
          </div>
          <p style={{ fontSize:13, marginBottom:28, letterSpacing:2 }}>— Jeremiah 29:11</p>
          <p style={{ color:T.dark }}>
            From the signature &ldquo;GOD&apos;S PLANNED&rdquo; tee to the bold &ldquo;FAITH OVER FEAR&rdquo; hoodie, every piece carries a message rooted in scripture. We design for those who wear their conviction on their chest.
          </p>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(145px,1fr))", gap:20, marginBottom:52 }}>
          {[
            { n:"5+",  l:"Designs" },
            { n:"100%",l:"Cotton" },
            { n:"🇺🇬",  l:"Made for Uganda" },
            { n:"✝",   l:"Faith First" },
          ].map((s, i) => (
            <div key={i} style={{ textAlign:"center", padding:24, background:T.bgAlt, border:`1px solid ${T.border}` }}>
              <div style={{ fontFamily:"'Times New Roman',serif", fontSize:32, fontWeight:700, color:T.accent, marginBottom:8 }}>{s.n}</div>
              <div style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:10, letterSpacing:3, textTransform:"uppercase", color:T.muted }}>{s.l}</div>
            </div>
          ))}
        </div>
        <button className="btn-dark" onClick={() => navTo("shop")}>Shop the Collection</button>
      </div>
      <Footer />
    </div>
  );

  /* ═══════════════════════════ CONTACT PAGE ══════════════════════════════ */
  const ContactPage = () => (
    <div style={{ paddingTop:62, background:T.bg }}>
      <div style={{ maxWidth:620, margin:"0 auto", padding:"80px clamp(20px,5vw,56px)" }}>
        <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:9, letterSpacing:6, color:T.muted, marginBottom:18, textTransform:"uppercase" }}>Get in Touch</p>
        <h1 style={{ fontFamily:"'Times New Roman',Georgia,serif", fontWeight:700, fontSize:"clamp(40px,7vw,64px)", marginBottom:48 }}>Contact Us</h1>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))", gap:20, marginBottom:52 }}>
          {[
            { ic:"📱", l:"WhatsApp",   v:"+256 786 123 456",   s:"Mon–Sat, 8AM–8PM" },
            { ic:"📧", l:"Email",      v:"hello@godsplanned.ug", s:"Reply within 24hrs" },
            { ic:"📍", l:"Location",   v:"Kampala, Uganda",    s:"Nationwide delivery" },
            { ic:"📸", l:"Instagram",  v:"@godsplanned",       s:"Follow for new drops" },
          ].map((c, i) => (
            <div key={i} style={{ padding:22, background:T.bgAlt, border:`1px solid ${T.border}` }}>
              <div style={{ fontSize:22, marginBottom:10 }}>{c.ic}</div>
              <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:9, letterSpacing:3, textTransform:"uppercase", color:T.muted, marginBottom:6 }}>{c.l}</p>
              <p style={{ fontFamily:"'Times New Roman',serif", fontSize:14, fontWeight:600, marginBottom:3 }}>{c.v}</p>
              <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:11, color:T.muted }}>{c.s}</p>
            </div>
          ))}
        </div>

        <h3 style={{ fontFamily:"'Times New Roman',serif", fontSize:22, marginBottom:20 }}>Send a Message</h3>
        <div style={{ display:"grid", gap:16 }}>
          {[
            { l:"Your Name",       ph:"Full name" },
            { l:"Email or Phone",  ph:"email@example.com or +256…" },
          ].map(f => (
            <div key={f.l}>
              <label style={{ display:"block", fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:10, letterSpacing:3, textTransform:"uppercase", color:T.muted, marginBottom:7 }}>{f.l}</label>
              <input placeholder={f.ph} style={{ width:"100%", padding:"12px 15px", border:`1px solid ${T.border}`, background:T.bgAlt, fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:14 }} />
            </div>
          ))}
          <div>
            <label style={{ display:"block", fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:10, letterSpacing:3, textTransform:"uppercase", color:T.muted, marginBottom:7 }}>Message</label>
            <textarea rows={5} placeholder="Your message…" style={{ width:"100%", padding:"12px 15px", border:`1px solid ${T.border}`, background:T.bgAlt, fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:14, resize:"vertical" }} />
          </div>
          <button className="btn-accent" onClick={() => showToast("Message sent! We'll get back to you shortly ✓")}>Send Message</button>
        </div>
      </div>
      <Footer />
    </div>
  );

  /* ═══════════════════════════ FOOTER ════════════════════════════════════ */
  const Footer = () => (
    <footer style={{ background:T.dark, color:T.bg, padding:"56px clamp(20px,6vw,72px) 28px" }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:40, marginBottom:48 }}>
          <div>
            <p style={{ fontFamily:"'Times New Roman',serif", fontWeight:700, fontSize:20, letterSpacing:4 }}>GOD&apos;S</p>
            <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:7, letterSpacing:7, color:T.muted, marginBottom:16 }}>PLANNED</p>
            <p style={{ fontFamily:"'Times New Roman',serif", fontStyle:"italic", fontSize:14, lineHeight:1.85, color:T.muted }}>Faith. Style. Purpose.<br />Christian streetwear from Uganda.</p>
          </div>
          <div>
            <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:9, letterSpacing:4, color:T.muted, marginBottom:16, textTransform:"uppercase" }}>Quick Links</p>
            {["home","shop","about","contact"].map(p => (
              <p key={p} onClick={() => navTo(p)} style={{
                fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:12, letterSpacing:3,
                textTransform:"uppercase", cursor:"pointer", marginBottom:10, color:T.muted,
                transition:"color .2s"
              }}
                onMouseEnter={e => e.currentTarget.style.color = T.bg}
                onMouseLeave={e => e.currentTarget.style.color = T.muted}
              >{p}</p>
            ))}
          </div>
          <div>
            <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:9, letterSpacing:4, color:T.muted, marginBottom:16, textTransform:"uppercase" }}>Contact</p>
            {["📱 +256 786 123 456","📧 hello@godsplanned.ug","📍 Kampala, Uganda","📸 @godsplanned"].map((c, i) => (
              <p key={i} style={{ fontFamily:"'Times New Roman',serif", fontSize:13, marginBottom:10, color:T.muted, lineHeight:1.6 }}>{c}</p>
            ))}
          </div>
          <div>
            <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:9, letterSpacing:4, color:T.muted, marginBottom:16, textTransform:"uppercase" }}>We Accept</p>
            {["📱 MTN Mobile Money","📱 Airtel Money","💳 Visa / Mastercard","🤝 Cash on Delivery"].map((pm, i) => (
              <p key={i} style={{ fontFamily:"'Times New Roman',serif", fontSize:13, marginBottom:9, color:T.muted }}>{pm}</p>
            ))}
          </div>
        </div>
        <div style={{ borderTop:"1px solid rgba(255,255,255,0.08)", paddingTop:22, display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:8 }}>
          <p style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", fontSize:11, color:T.muted }}>© {new Date().getFullYear()} God&apos;s Planned. All rights reserved.</p>
          <p style={{ fontFamily:"'Times New Roman',serif", fontStyle:"italic", fontSize:12, color:T.muted }}>"For I know the plans I have for you" — Jer 29:11</p>
        </div>
      </div>
    </footer>
  );

  /* ═══════════════════════════ RENDER ════════════════════════════════════ */
  const renderPage = () => {
    switch (page) {
      case "home":         return <HomePage />;
      case "shop":         return <ShopPage />;
      case "about":        return <AboutPage />;
      case "contact":      return <ContactPage />;
      case "checkout":     return <CheckoutPage />;
      case "confirmation": return <ConfirmationPage />;
      default:             return <HomePage />;
    }
  };

  return (
    <div style={{ fontFamily:"'Times New Roman',Georgia,serif", background:T.bg, color:T.dark }}>
      <style>{globalCSS}</style>
      <Nav />
      <MobileMenu />
      <CartSidebar />
      <ProductModal />
      <Toast />
      {renderPage()}
    </div>
  );
}
