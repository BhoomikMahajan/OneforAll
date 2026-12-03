
import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ShoppingBasket, MapPin, ShieldCheck, ShoppingCart, Search,
  Plus, Minus, X, Menu, ArrowRight, CheckCircle2, Bike, Store,
  ClipboardList, Calculator, HandCoins, Send, Mail, Trash2,
  PackageSearch
} from 'lucide-react';

import './style.css';
import { getProductImage } from './productImages';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const categories = [
  'All Items',
  'Fresh Vegetables',
  'Staples & Atta',
  'Dairy & Bakery',
  'Oils & Ghee',
  'House Cleaning',
  'Fruits'
];

const money = n =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(n || 0);

const demo = [
  {
    _id: 'demo1',
    name: 'Tomatoes',
    category: 'Fresh Vegetables',
    unit: '1 kg',
    price: 28,
    marketPrice: 40,
    description: 'Fresh, ripe tomatoes',
    image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=600&q=80',
    inStock: true
  },
  {
    _id: 'demo2',
    name: 'Potatoes',
    category: 'Fresh Vegetables',
    unit: '1 kg',
    price: 24,
    marketPrice: 32,
    description: 'Everyday cooking potatoes',
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=600&q=80',
    inStock: true
  },
  {
    _id: 'demo3',
    name: 'Onions',
    category: 'Fresh Vegetables',
    unit: '1 kg',
    price: 30,
    marketPrice: 42,
    description: 'Quality onions',
    image: 'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=600&q=80',
    inStock: true
  },
  {
    _id: 'demo4',
    name: 'Wheat Atta',
    category: 'Staples & Atta',
    unit: '5 kg',
    price: 210,
    marketPrice: 260,
    description: 'Whole wheat flour',
    image: 'https://images.unsplash.com/photo-1627485937980-221c88ac04f9?w=600&q=80',
    inStock: true
  },
  {
    _id: 'demo5',
    name: 'Milk',
    category: 'Dairy & Bakery',
    unit: '1 litre',
    price: 56,
    marketPrice: 62,
    description: 'Fresh toned milk',
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600&q=80',
    inStock: true
  },
  {
    _id: 'demo6',
    name: 'Basmati Rice',
    category: 'Staples & Atta',
    unit: '1 kg',
    price: 95,
    marketPrice: 125,
    description: 'Aromatic basmati rice',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&q=80',
    inStock: true
  },
  {
    _id: 'demo7',
    name: 'Paneer',
    category: 'Dairy & Bakery',
    unit: '200 g',
    price: 78,
    marketPrice: 95,
    description: 'Soft fresh paneer',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&q=80',
    inStock: true
  },
  {
    _id: 'demo8',
    name: 'Apples',
    category: 'Fruits',
    unit: '1 kg',
    price: 140,
    marketPrice: 180,
    description: 'Crisp apples',
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600&q=80',
    inStock: true
  }
];

function App() {
  const [products, setProducts] = useState(demo);
  const [apiOnline, setApiOnline] = useState(false);

  const [category, setCategory] = useState('All Items');
  const [search, setSearch] = useState('');

  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);

  const [spend, setSpend] = useState(8000);
  const [faqOpen, setFaqOpen] = useState(-1);

  const [bulk, setBulk] = useState({
    societyName: '',
    contactPerson: '',
    phone: '',
    flats: '',
    needs: ''
  });

  const [email, setEmail] = useState('');
  const [notice, setNotice] = useState('');
  const [mobileNav, setMobileNav] = useState(false);

  // Admin states
  const [adminOpen, setAdminOpen] = useState(false);
  const [admin, setAdmin] = useState({
    email: '',
    password: ''
  });
  const [adminToken, setAdminToken] = useState('');
  const [adminMsg, setAdminMsg] = useState('');
  const [adminOrders, setAdminOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState('');


  // Track Order states
  const [trackOrderId, setTrackOrderId] = useState('');
  const [trackPhone, setTrackPhone] = useState('');
  const [trackedOrder, setTrackedOrder] = useState(null);
  const [trackError, setTrackError] = useState('');
  const [trackLoading, setTrackLoading] = useState(false);

  // Load products from backend
  useEffect(() => {
    fetch(`${API}/products`)
      .then(r => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then(d => {
        setProducts(d);
        setApiOnline(true);
      })
      .catch(() => setApiOnline(false));
  }, []);

  // Product filtering
  const visible = useMemo(
    () =>
      products.filter(
        p =>
          (category === 'All Items' || p.category === category) &&
          p.name.toLowerCase().includes(search.toLowerCase())
      ),
    [products, category, search]
  );

  // Cart calculations
  const cartItems = Object.entries(cart)
    .map(([id, quantity]) => ({
      product:
        products.find(p => p._id === id) ||
        demo.find(p => p._id === id),
      quantity
    }))
    .filter(x => x.product);

  const total = cartItems.reduce(
    (s, x) => s + x.product.price * x.quantity,
    0
  );

  const marketTotal = cartItems.reduce(
    (s, x) => s + x.product.marketPrice * x.quantity,
    0
  );

  const changeQty = (p, delta) =>
    setCart(old => {
      const n = { ...old };
      const v = (n[p._id] || 0) + delta;

      if (v <= 0) delete n[p._id];
      else n[p._id] = v;

      return n;
    });

  // Submit society bulk enquiry
  const submitBulk = async e => {
    e.preventDefault();
    setNotice('');

    try {
      const r = await fetch(`${API}/leads/bulk`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(bulk)
      });

      const d = await r.json();

      if (!r.ok) throw Error(d.message || 'Could not send enquiry');

      setNotice(d.message);

      setBulk({
        societyName: '',
        contactPerson: '',
        phone: '',
        flats: '',
        needs: ''
      });
    } catch (e) {
      setNotice(
        apiOnline
          ? e.message
          : 'Backend is offline. Start the server and connect MongoDB to save this enquiry.'
      );
    }
  };

  // Newsletter subscription
  const subscribe = async e => {
    e.preventDefault();

    try {
      const r = await fetch(`${API}/leads/newsletter`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email })
      });

      const d = await r.json();

      if (!r.ok) throw Error(d.message);

      setNotice(d.message);
      setEmail('');
    } catch (e) {
      setNotice(
        apiOnline
          ? e.message
          : 'Backend is offline. Start the server to save subscriptions.'
      );
    }
  };

  // Place order
  const checkout = async () => {
    const name = prompt('Your full name');
    if (!name) return;

    const phone = prompt('10-digit mobile number');

    if (!/^\d{10}$/.test(phone || '')) {
      setNotice('Please enter a valid 10-digit phone number.');
      return;
    }

    const address = prompt('Full delivery address in Indore');
    if (!address) return;

    try {
      const r = await fetch(`${API}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          customer: { name, phone },
          address,
          paymentMethod: 'Cash on Delivery',
          items: cartItems.map(x => ({
            productId: x.product._id,
            quantity: x.quantity
          }))
        })
      });

      const d = await r.json();

      if (!r.ok) throw Error(d.message);

      setNotice(
        `Order placed successfully! Your Order ID is: ${d.orderId}. Save this ID to track your order.`
      );

      // Clear cart after successful order
      setCart({});
      setCartOpen(false);
    } catch (e) {
      setNotice(
        apiOnline
          ? e.message
          : 'Order placement needs the backend and MongoDB to be running.'
      );
    }
  };

  // Track an existing order
  const trackOrder = async e => {
    e.preventDefault();

    setTrackError('');
    setTrackedOrder(null);
    setTrackLoading(true);

    try {
      const r = await fetch(`${API}/orders/track`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          orderId: trackOrderId.trim(),
          phone: trackPhone.trim()
        })
      });

      const d = await r.json();

      if (!r.ok) {
        throw Error(
          d.message ||
          'Order not found. Please check your details.'
        );
      }

      setTrackedOrder(d.order);
    } catch (e) {
      setTrackError(
        e.message || 'Unable to track your order. Please try again.'
      );
    } finally {
      setTrackLoading(false);
    }
  };

  // Admin login
  
const adminLogin = async e => {
  e.preventDefault();

  setAdminMsg('');
  setOrdersError('');

  try {
    const response = await fetch(`${API}/admin/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(admin)
    });

    const data = await response.json();

    if (!response.ok) {
      throw Error(data.message || 'Admin login failed');
    }

    setAdminToken(data.token);
    setAdminMsg(`Signed in as ${data.email}.`);

    await fetchAdminOrders(data.token);

  } catch (error) {
    setAdminMsg(
      error.message || 'Could not sign in.'
    );
  }
};

const fetchAdminOrders = async token => {
  setOrdersLoading(true);
  setOrdersError('');

  try {
    const response = await fetch(`${API}/orders`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await response.json();

    if (!response.ok) {
      throw Error(data.message || 'Could not fetch orders');
    }

    setAdminOrders(data);
  } catch (error) {
    setOrdersError(error.message);
  } finally {
    setOrdersLoading(false);
  }
};

const updateOrderStatus = async (orderId, status) => {
  try {
    const response = await fetch(
      `${API}/orders/${orderId}/status`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({ status })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw Error(data.message || 'Could not update order');
    }

    setAdminOrders(previous =>
      previous.map(order =>
        order._id === orderId ? data : order
      )
    );

    setAdminMsg('Order status updated successfully!');
  } catch (error) {
    setAdminMsg(error.message);
  }
};


  // Order progress steps
  const orderSteps = [
    'Pending',
    'Confirmed',
    'Packed',
    'Out for delivery',
    'Delivered'
  ];

  const currentStep = trackedOrder
    ? orderSteps.indexOf(trackedOrder.status)
    : -1;

  return (
    <>
      {/* HEADER AND NAVIGATION */}
      <header className="topbar">
        <a className="brand" href="#home">
          <span className="brand-icon">
            <ShoppingBasket />
          </span>
          <span>OneForAll</span>
        </a>

        <span className="location">
          <MapPin size={15} /> Indore
        </span>

        <button
          className="mobile-toggle"
          onClick={() => setMobileNav(!mobileNav)}
        >
          <Menu />
        </button>

        <nav className={mobileNav ? 'nav open' : 'nav'}>
          <a href="#products" onClick={() => setMobileNav(false)}>
            Products
          </a>

          <a href="#savings" onClick={() => setMobileNav(false)}>
            Savings
          </a>

          <a href="#how" onClick={() => setMobileNav(false)}>
            How It Works
          </a>

          <a href="#bulk" onClick={() => setMobileNav(false)}>
            Bulk Orders
          </a>

          <a href="#track-order" onClick={() => setMobileNav(false)}>
            Track Order
          </a>

          <a href="#faqs" onClick={() => setMobileNav(false)}>
            FAQs
          </a>

        </nav>

        <div className="top-actions">
          <button
            className="admin-btn"
            onClick={() => setAdminOpen(true)}
          >
            <ShieldCheck size={17} /> Admin
          </button>

          <button
            className="cart-btn"
            onClick={() => setCartOpen(true)}
          >
            <ShoppingCart size={18} /> Cart
            <span className="cart-count">
              {Object.values(cart).reduce((a, b) => a + b, 0)}
            </span>
          </button>
        </div>
      </header>

      <main id="home">

        {/* HERO SECTION */}
        <section className="hero section">
          <div className="hero-copy">
            <span className="eyebrow pill">
              <CheckCircle2 size={16} /> FOR INDORE FAMILIES
            </span>

            <h1>
              Groceries for your apartment,{' '}
              <em>at mandi-level rates.</em>
            </h1>

            <p className="hero-lead">
              OneForAll pools orders from your apartment society and buys
              directly from Indore's wholesale mandis — so your family gets
              fresh vegetables, staples, dairy and daily essentials delivered
              the same day, without the retail markup.
            </p>

            <div className="hero-buttons">
              <a className="btn primary" href="#products">
                Start Saving Now <ArrowRight size={18} />
              </a>

              <a className="btn secondary" href="#bulk">
                Society Bulk Rates
              </a>
            </div>

            <div className="areas">
              {[
                'Vijay Nagar',
                'Scheme 54',
                'Super Corridor',
                'Nipania',
                'Palasia'
              ].map(x => (
                <span key={x}>
                  <MapPin size={14} />
                  {x}
                </span>
              ))}
            </div>

            <div className="stats">
              <div>
                <b>4,200+</b>
                <small>Families served</small>
              </div>
              <div>
                <b>₹18L+</b>
                <small>Saved by families</small>
              </div>
              <div>
                <b>45 min</b>
                <small>Average delivery</small>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <img
              src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=85"
              alt="Fresh vegetables in a basket"
            />

            <div className="float-card savings-float">
              <span className="float-icon">
                <HandCoins />
              </span>
              <div>
                <b>₹2,340 saved</b>
                <small>this month by Sharma family</small>
              </div>
            </div>

            <div className="float-card delivery-float">
              <Bike />
              <b>Free delivery</b>
              <small>above ₹299</small>
            </div>

            <div className="float-card order-float">
              <span className="float-icon mint">
                <Bike />
              </span>
              <div>
                <b>Order delivered ⭐ 4.9</b>
                <small>Silver Springs · 32 min</small>
              </div>
            </div>
          </div>
        </section>

        {/* PRODUCT CATALOG */}
        <section className="section catalog" id="products">
          <div className="section-heading left">
            <span className="eyebrow">PRODUCT CATALOG</span>
            <h2>
              Everyday essentials at rates your kirana can't match
            </h2>
            <p>
              Sourced daily from Indore's Devi Ahilya Sabzi Mandi and
              wholesale distributors. Prices include doorstep delivery
              to your tower.
            </p>
          </div>

          <div className="catalog-controls">
            <div className="category-list">
              {categories.map(c => (
                <button
                  key={c}
                  className={
                    category === c ? 'category active' : 'category'
                  }
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>

            <label className="searchbox">
              <Search size={18} />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search atta, paneer, ghee..."
              />
            </label>
          </div>

          <div className="product-grid">
            {visible.map(p => (
              <article className="product-card" key={p._id}>
                <div className="product-image">
                  <img
                    src={getProductImage(p.name)}
                    alt={p.name}
                    loading="lazy"
                    onError={e => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        'https://placehold.co/600x600/f4f5ef/555555?text=Product';
                    }}
                  />

                  <span className="discount">
                    {Math.max(
                      0,
                      Math.round((1 - p.price / p.marketPrice) * 100)
                    )}
                    % less
                  </span>
                </div>

                <div className="product-info">
                  <span className="product-category">
                    {p.category}
                  </span>

                  <h3>{p.name}</h3>
                  <p>{p.description}</p>

                  <div className="price-line">
                    <b>{money(p.price)}</b>
                    <del>{money(p.marketPrice)}</del>
                    <small>/ {p.unit}</small>
                  </div>

                  <button
                    className="add-btn"
                    onClick={() => changeQty(p, 1)}
                  >
                    <Plus size={16} />
                    Add to cart {cart[p._id] ? `(${cart[p._id]})` : ''}
                  </button>
                </div>
              </article>
            ))}
          </div>

          {visible.length === 0 && (
            <div className="empty">
              No items found. Try a different search or category.
            </div>
          )}

          <p className="demo-note">
            {apiOnline
              ? 'Live catalog connected to MongoDB API.'
              : 'Preview mode: showing sample products. Start the backend to load products from MongoDB.'}
          </p>
        </section>



        {/* SAVINGS CALCULATOR */}
        <section className="savings-section" id="savings">
          <div className="section savings-layout">
            <div>
              <span className="eyebrow light">
                <Calculator size={15} /> SAVINGS CALCULATOR
              </span>

              <h2>
                See exactly how much your family saves every month
              </h2>

              <p>
                Drag the slider to your family's monthly grocery spend.
                We compare it against typical Indore retail prices —
                and what your whole society saves when ordering together.
              </p>

              <div className="slider-label">
                <span>Monthly grocery spend</span>
                <b>{money(spend)}</b>
              </div>

              <input
                className="range"
                type="range"
                min="2000"
                max="25000"
                step="500"
                value={spend}
                onChange={e => setSpend(Number(e.target.value))}
              />

              <div className="range-ends">
                <span>₹2,000</span>
                <span>₹25,000</span>
              </div>
            </div>

            <div className="saving-card">
              <div className="bar-row">
                <span>Local market / apps</span>
                <b>{money(spend)}</b>
              </div>

              <div className="bar-track">
                <span className="bar grey" style={{ width: '100%' }} />
              </div>

              <div className="bar-row green-text">
                <span>OneForAll rate</span>
                <b>{money(spend * 0.86)}</b>
              </div>

              <div className="bar-track">
                <span className="bar green" style={{ width: '86%' }} />
              </div>

              <div className="bar-row orange-text">
                <span>Society bulk rate</span>
                <b>{money(spend * 0.78)}</b>
              </div>

              <div className="bar-track">
                <span className="bar orange" style={{ width: '78%' }} />
              </div>

              <div className="savings-totals">
                <div>
                  <small>↘ FAMILY SAVES / YEAR</small>
                  <b>{money(spend * 0.14 * 12)}</b>
                </div>

                <div>
                  <small>↘ WITH SOCIETY BULK</small>
                  <b>{money(spend * 0.22 * 12)}</b>
                </div>
              </div>

              <small className="estimate">
                Illustrative estimates, not guaranteed savings.
                Actual prices vary by product and market.
              </small>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="section how-section" id="how">
          <div className="section-heading">
            <span className="eyebrow">HOW IT WORKS</span>
            <h2>Wholesale rates, without the wholesale hassle</h2>
          </div>

          <div className="steps">
            <article>
              <span className="step-icon">
                <ClipboardList />
              </span>
              <span className="step-number">1</span>
              <h3>You order in minutes</h3>
              <p>
                Pick your essentials, choose a delivery slot and pay cash
                or UPI only when the order reaches your door.
              </p>
            </article>

            <article>
              <span className="step-icon">
                <Store />
              </span>
              <span className="step-number">2</span>
              <h3>We buy at mandi rates</h3>
              <p>
                Orders from your whole society are pooled and sourced
                directly from Devi Ahilya Mandi and wholesale distributors.
              </p>
            </article>

            <article>
              <span className="step-icon">
                <Bike />
              </span>
              <span className="step-number">3</span>
              <h3>Delivered same day</h3>
              <p>
                Fresh stock is sorted, quality-checked and delivered to
                your tower within your chosen slot — free above ₹299.
              </p>
            </article>
          </div>
        </section>

        {/* BULK ORDERS */}
        <section className="bulk-section" id="bulk">
          <div className="bulk-photo">
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=85"
              alt="Fresh produce delivery"
            />

            <div className="bulk-badge">
              <b>120+</b>
              <span>
                housing societies in Indore already order together
              </span>
            </div>
          </div>

          <div className="bulk-copy">
            <span className="eyebrow pill">
              <Store size={15} /> FOR HOUSING SOCIETIES
            </span>

            <h2>
              RWA or society committee? Unlock wholesale rates for every flat
            </h2>

            <ul>
              <li>
                <CheckCircle2 /> Custom wholesale price list for your society
              </li>
              <li>
                <CheckCircle2 /> Weekly recurring deliveries to your gate
              </li>
              <li>
                <CheckCircle2 /> One combined bill, flat-wise split
              </li>
              <li>
                <CheckCircle2 /> Free sample basket for the managing committee
              </li>
            </ul>

            <form className="bulk-form" onSubmit={submitBulk}>
              <input
                required
                minLength="2"
                placeholder="Society name *"
                value={bulk.societyName}
                onChange={e =>
                  setBulk({ ...bulk, societyName: e.target.value })
                }
              />

              <input
                required
                minLength="2"
                placeholder="Contact person *"
                value={bulk.contactPerson}
                onChange={e =>
                  setBulk({ ...bulk, contactPerson: e.target.value })
                }
              />

              <input
                required
                pattern="[0-9]{10}"
                maxLength="10"
                placeholder="Phone (10 digits) *"
                value={bulk.phone}
                onChange={e =>
                  setBulk({ ...bulk, phone: e.target.value })
                }
              />

              <input
                type="number"
                min="1"
                placeholder="No. of flats (approx.)"
                value={bulk.flats}
                onChange={e =>
                  setBulk({ ...bulk, flats: e.target.value })
                }
              />

              <textarea
                placeholder="What does your society need most? (optional)"
                value={bulk.needs}
                onChange={e =>
                  setBulk({ ...bulk, needs: e.target.value })
                }
              />

              <button className="btn primary wide">
                Get My Society Quote <ArrowRight size={17} />
              </button>
            </form>

            {notice && <p className="notice">{notice}</p>}
          </div>
        </section>

       {/* TRACK ORDER SECTION */}
       
        <section className="section faq-section" id="track-order">
          <div className="section-heading">
            <span className="eyebrow">
              <PackageSearch size={16} /> ORDER TRACKING
            </span>

            <h2>Track Your Order</h2>

            <p>
              Already placed an order? Enter your Order ID and registered
              phone number to see its latest status.
            </p>
          </div>

          <form
            className="bulk-form"
            onSubmit={trackOrder}
          >
            <input
              type="text"
              required
              placeholder="Enter your Order ID"
              value={trackOrderId}
              onChange={e => setTrackOrderId(e.target.value)}
            />

            <input
              type="tel"
              required
              maxLength="10"
              pattern="[0-9]{10}"
              placeholder="Registered 10-digit phone number"
              value={trackPhone}
              onChange={e => setTrackPhone(e.target.value)}
            />

            <button
              type="submit"
              className="btn primary wide"
              disabled={trackLoading}
            >
              <PackageSearch size={18} />
              {trackLoading ? 'Checking your order...' : 'Track My Order'}
            </button>
          </form>

          {trackError && (
            <p className="notice" role="alert">
              {trackError}
            </p>
          )}

          {trackedOrder && (
            <div
              className="saving-card"
              style={{ marginTop: 28, textAlign: 'left' }}
            >
              <div className="bar-row">
                <h3>Order Details</h3>
                <span className="product-category">
                  {trackedOrder.status}
                </span>
              </div>

              <p>
                <b>Order ID:</b> {trackedOrder.orderId}
              </p>

              <p>
                <b>Customer:</b> {trackedOrder.customer.name}
              </p>

              <p>
                <b>Delivery Address:</b> {trackedOrder.address}
              </p>

              <p>
                <b>Payment Method:</b> {trackedOrder.paymentMethod}
              </p>

              <p>
                <b>Order Date:</b>{' '}
                {new Date(trackedOrder.createdAt).toLocaleString('en-IN')}
              </p>

              <div className="divider" />

              <h3>Delivery Progress</h3>

              {trackedOrder.status === 'Cancelled' ? (
                <p className="notice">
                  This order has been cancelled.
                </p>
              ) : (
                <div className="order-progress">
                  {orderSteps.map((step, index) => {
                    const completed =
                      currentStep >= 0 && index <= currentStep;

                    return (
                      <div
                        key={step}
                        className={
                          completed
                            ? 'progress-step completed'
                            : 'progress-step'
                        }
                      >
                        <span className="progress-dot">
                          {completed ? <CheckCircle2 size={18} /> : index + 1}
                        </span>
                        <span>{step}</span>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="divider" />

              <h3>Ordered Products</h3>

              {trackedOrder.items.map((item, index) => (
                <div className="bar-row" key={index}>
                  <span>
                    {item.name} × {item.quantity}
                  </span>

                  <b>
                    {money(item.unitPrice * item.quantity)}
                  </b>
                </div>
              ))}

              <div className="cart-total">
                <span>Total Amount</span>
                <b>{money(trackedOrder.total)}</b>
              </div>

              <button
                type="button"
                className="btn secondary wide"
                style={{ marginTop: 16 }}
                onClick={() => {
                  setTrackedOrder(null);
                  setTrackError('');
                  setTrackOrderId('');
                  setTrackPhone('');
                }}
              >
                Track Another Order
              </button>
            </div>
          )}
        </section>

        {/* CUSTOMER REVIEWS */}
        <section className="section reviews">
          <div className="section-heading">
            <span className="eyebrow">SOCIAL PROOF</span>
            <h2>Trusted by families across Indore</h2>
          </div>

          <div className="review-grid">
            {[
              [
                'Priya Sharma',
                'Apollo DB City, Nipania',
                'Our monthly grocery bill dropped from ₹9,500 to about ₹7,800. The atta and vegetables are genuinely fresher than what we got from apps.'
              ],
              [
                'Rajesh Verma',
                'Silver Springs, AB Road',
                'I manage purchases for our 180-flat society. OneForAll gives us one bill, gate delivery and rates below the local wholesaler. Zero complaints.'
              ],
              [
                'Meena Kothari',
                'Milan Heights, Vijay Nagar',
                'Ordered at 4 PM, everything arrived by 7 PM. Paid cash at the door after checking every item.'
              ]
            ].map(r => (
              <article className="review-card" key={r[0]}>
                <span className="quote-mark">“</span>
                <p>“{r[2]}”</p>

                <div className="review-bottom">
                  <div className="stars">★★★★★</div>
                  <b>{r[0]}</b>
                  <small>{r[1]}</small>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="section faq-section" id="faqs">
          <div className="section-heading">
            <span className="eyebrow">FAQ</span>
            <h2>Questions? We've got answers</h2>
          </div>

          <div className="faq-list">
            {[
              [
                'Which areas of Indore do you deliver to?',
                'We currently focus on Vijay Nagar, Scheme 54, Scheme 78, Super Corridor, Nipania and Palasia. Availability can vary by delivery slot.'
              ],
              [
                'How are your prices lower than the market?',
                'We pool demand across apartments and buy directly from wholesale mandis and distributors, reducing retail markups.'
              ],
              [
                'Is there a minimum order or delivery fee?',
                'Delivery is free on orders above ₹299. A delivery charge may apply to smaller orders.'
              ],
              [
                'How do I pay?',
                'The starter project supports cash on delivery. UPI can be added through a payment provider when you are ready to launch.'
              ],
              [
                'What if something arrives damaged or stale?',
                'Contact customer support with your order details so the team can review the issue and arrange a suitable resolution.'
              ],
              [
                'How do society bulk rates work?',
                'Submit the society form above. The team can prepare a custom rate list based on the society size and recurring demand.'
              ]
            ].map((f, i) => (
              <article className="faq-item" key={f[0]}>
                <button
                  onClick={() =>
                    setFaqOpen(faqOpen === i ? -1 : i)
                  }
                >
                  {f[0]}
                  <span>{faqOpen === i ? '−' : '⌄'}</span>
                </button>

                {faqOpen === i && <p>{f[1]}</p>}
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-grid">
          <div>
            <a className="brand footer-brand" href="#home">
              <span className="brand-icon">
                <ShoppingBasket />
              </span>
              <span>OneForAll</span>
            </a>

            <p>
              Indore's hyperlocal grocery collective. Wholesale rates
              for apartment families and housing societies.
            </p>

            <div className="socials">
              <a href="#footer" aria-label="Instagram">◎</a>
              <a href="#footer" aria-label="Facebook">f</a>
              <a href="#footer" aria-label="Twitter">𝕏</a>
            </div>
          </div>

          <div>
            <h3>QUICK LINKS</h3>
            <a href="#products">Products</a>
            <a href="#track-order">Track Order</a>
            <a href="#savings">Savings Calculator</a>
            <a href="#bulk">Society Bulk Orders</a>
            <a href="#faqs">FAQs</a>

            <button
              className="footer-link"
              onClick={() => setAdminOpen(true)}
            >
              Admin Portal
            </button>
          </div>

          <div>
            <h3>DELIVERY ZONES</h3>

            {[
              'Vijay Nagar',
              'Scheme 54',
              'Scheme 78',
              'Super Corridor',
              'Nipania',
              'Palasia'
            ].map(x => (
              <span className="zone" key={x}>
                <MapPin size={15} />
                {x}, Indore
              </span>
            ))}

            <span className="zone">
              <Mail size={15} />
              hello@oneforall.in
            </span>
          </div>

          <div>
            <h3>WEEKLY RATE LIST</h3>
            <p>
              Get this week's mandi-rate list for your society every
              Sunday morning.
            </p>

            <form className="newsletter" onSubmit={subscribe}>
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />

              <button aria-label="Subscribe">
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 OneForAll, Indore. All rights reserved.</span>

          <div>
            <a href="#footer">Privacy Policy</a>
            <a href="#footer">Terms of Service</a>
            <a href="#footer">Refund Policy</a>
          </div>
        </div>
      </footer>

      {/* CART DRAWER */}
      {cartOpen && (
        <div
          className="overlay"
          onClick={() => setCartOpen(false)}
        >
          <aside
            className="drawer"
            onClick={e => e.stopPropagation()}
          >
            <div className="drawer-head">
              <h2>Your cart</h2>
              <button onClick={() => setCartOpen(false)}>
                <X />
              </button>
            </div>

            {cartItems.length === 0 ? (
              <div className="empty-cart">
                🛒
                <h3>Your cart is empty</h3>
                <p>Add your everyday essentials to get started.</p>

                <button
                  className="btn primary"
                  onClick={() => setCartOpen(false)}
                >
                  Browse products
                </button>
              </div>
            ) : (
              <>
                <div className="cart-list">
                  {cartItems.map(({ product: p, quantity }) => (
                    <div className="cart-row" key={p._id}>
                      <div>
                        <b>{p.name}</b>
                        <small>
                          {p.unit} · {money(p.price)} each
                        </small>
                      </div>

                      <div className="qty">
                        <button onClick={() => changeQty(p, -1)}>
                          <Minus size={14} />
                        </button>

                        <b>{quantity}</b>

                        <button onClick={() => changeQty(p, 1)}>
                          <Plus size={14} />
                        </button>
                      </div>

                      <b>{money(p.price * quantity)}</b>

                      <button
                        className="remove"
                        onClick={() =>
                          setCart(old => {
                            const n = { ...old };
                            delete n[p._id];
                            return n;
                          })
                        }
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <div>
                    <span>Market estimate</span>
                    <del>{money(marketTotal)}</del>
                  </div>

                  <div>
                    <span>You save</span>
                    <b className="green-text">
                      {money(marketTotal - total)}
                    </b>
                  </div>

                  <div className="cart-total">
                    <span>Total</span>
                    <b>{money(total)}</b>
                  </div>

                  <small>
                    {total >= 299
                      ? 'Free delivery unlocked!'
                      : `Add ${money(299 - total)} more for free delivery.`}
                  </small>

                  <button
                    className="btn primary wide"
                    onClick={checkout}
                  >
                    Place order · {money(total)}
                  </button>

                  <p className="tiny">
                    Demo checkout: cash on delivery. Backend must be
                    connected to save orders.
                  </p>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {/* ADMIN DRAWER */}
      {adminOpen && (
        <div
          className="overlay"
          onClick={() => setAdminOpen(false)}
        >
          <aside
            className="drawer admin-drawer"
            onClick={e => e.stopPropagation()}
          >
            <div className="drawer-head">
              <h2>Admin portal</h2>

              <button onClick={() => setAdminOpen(false)}>
                <X />
              </button>
            </div>

            <p>
              Sign in using the credentials configured in{' '}
              <code>server/.env</code>.
            </p>

            <form className="admin-form" onSubmit={adminLogin}>
              <label>
                Email
                <input
                  type="email"
                  required
                  value={admin.email}
                  onChange={e =>
                    setAdmin({ ...admin, email: e.target.value })
                  }
                />
              </label>

              <label>
                Password
                <input
                  type="password"
                  required
                  value={admin.password}
                  onChange={e =>
                    setAdmin({ ...admin, password: e.target.value })
                  }
                />
              </label>

              <button className="btn primary wide">
                Sign in
              </button>
            </form>

            {adminMsg && <p className="notice">{adminMsg}</p>}

            
            {adminToken && (
              <div className="admin-orders">

                <div className="admin-success">
                  <CheckCircle2 />
                  Admin authenticated successfully!
                </div>

                <h3 style={{ marginTop: 25 }}>
                  Manage Customer Orders
                </h3>

                <button
                  type="button"
                  className="btn secondary wide"
                  onClick={() => fetchAdminOrders(adminToken)}
                  disabled={ordersLoading}
                >
                  {ordersLoading ? 'Refreshing...' : 'Refresh Orders'}
                </button>

                {ordersError && (
                  <p className="notice" role="alert">
                    {ordersError}
                  </p>
                )}

                {ordersLoading && (
                  <p>Loading orders...</p>
                )}

                {!ordersLoading &&
                  !ordersError &&
                  adminOrders.length === 0 && (
                    <p>No orders found.</p>
                  )}

                {adminOrders.map(order => (
                  <div
                    key={order._id}
                    className="saving-card"
                    style={{
                      marginTop: 18,
                      padding: 20
                    }}
                  >
                    <h3>
                      Order #{order._id.slice(-6).toUpperCase()}
                    </h3>

                    <p>
                      <b>Customer:</b> {order.customer.name}
                    </p>

                    <p>
                      <b>Phone:</b> {order.customer.phone}
                    </p>

                    <p>
                      <b>Total:</b> {money(order.total)}
                    </p>

                    <p>
                      <b>Address:</b> {order.address}
                    </p>

                    <p>
                      <b>Payment:</b> {order.paymentMethod}
                    </p>

                    <p>
                      <b>Current Status:</b> {order.status}
                    </p>

                    <label
                      style={{
                        display: 'grid',
                        gap: 8,
                        marginTop: 15
                      }}
                    >
                      <b>Update Order Status</b>

                      <select
                        value={order.status}
                        onChange={e =>
                          updateOrderStatus(
                            order._id,
                            e.target.value
                          )
                        }
                        style={{
                          padding: 12,
                          borderRadius: 10,
                          border: '1px solid #dce5ed',
                          width: '100%',
                          background: 'white'
                        }}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Packed">Packed</option>
                        <option value="Out for delivery">
                          Out for delivery
                        </option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </label>

                    <p className="tiny">
                      Order placed: {
                        new Date(order.createdAt).toLocaleString('en-IN')
                      }
                    </p>
                  </div>
                ))}

              </div>
            )}

          </aside>
        </div>
      )}

      {/* GENERAL NOTIFICATION */}
      {notice && !bulk.societyName && (
        <div className="toast" role="status">
          <span>{notice}</span>
          <button onClick={() => setNotice('')}>
            <X size={16} />
          </button>
        </div>
      )}
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);