import { useEffect, useState } from "react";
import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import {
  FaArrowRight,
  FaCheck,
  FaInstagram,
  FaPinterestP,
  FaRegTrashAlt,
  FaTimes,
} from "react-icons/fa";
import Navbar from "./navbar";

const products = [
  {
    id: 1,
    name: "The Sunday Slip Dress",
    category: "Everyday",
    price: 4290,
    image:
      "https://i.etsystatic.com/65877263/r/il/e24579/8229037745/il_fullxfull.8229037745_sozf.jpg",
    label: "Bestseller",
  },
  {
    id: 2,
    name: "Sculpted Linen Midi",
    category: "New in",
    price: 5890,
    image:
      "https://i.etsystatic.com/6811060/r/il/d93e87/7314903706/il_570xN.7314903706_94n8.jpg",
    label: "New arrival",
  },
  {
    id: 3,
    name: "The Solstice Maxi",
    category: "Occasion",
    price: 7490,
    image:
      "https://m.media-amazon.com/images/I/71VkakiiF5L._AC_UY1100_.jpg",
    label: "Limited",
  },
  {
    id: 4,
    name: "Soft Form Shirt Dress",
    category: "Everyday",
    price: 5290,
    image:
      "https://assets.myntassets.com/h_1440,q_75,w_1080/v1/assets/images/8960855/2024/5/3/4abcb541-aa9a-4f01-af67-df9d2d414da31714731417396-Nayo-Coffee-Brown-Shirt-Cotton-Maxi-Dress-5731714731416896-1.jpg",
    label: "Just in",
  },
];

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function ProductCard({ product, addToCart }) {
  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="product-tag">{product.label}</span>
        <button
          className="quick-add"
          type="button"
          onClick={() => addToCart(product)}
          aria-label={`Add ${product.name} to your bag`}
        >
          <span>Add to bag</span>
          <FaArrowRight aria-hidden="true" />
        </button>
      </div>
      <div className="product-info">
        <div>
          <p className="product-category">{product.category}</p>
          <h3>{product.name}</h3>
        </div>
        <p className="product-price">₹{product.price.toLocaleString("en-IN")}</p>
      </div>
    </article>
  );
}

function Collection({
  title,
  description,
  addToCart,
  searchTerm = "",
  products: collection = products,
}) {
  const filteredProducts = collection.filter((product) =>
    `${product.name} ${product.category}`
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase()),
  );

  return (
    <main className="collection-page page-shell">
      <SectionHeading
        eyebrow="Made to be worn, made to be kept"
        title={title}
        description={description}
      />
      {filteredProducts.length > 0 ? (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
            />
          ))}
        </div>
      ) : (
        <p className="empty-search">
          No dresses match “{searchTerm}”. Try another search.
        </p>
      )}
    </main>
  );
}

function Home({ addToCart, searchTerm }) {
  return (
    <main>
      <section className="hero">
        <div className="hero-image" role="img" aria-label="Woman in an elegant flowing dress" />
        <div className="hero-content">
          <p className="eyebrow">The art of getting dressed</p>
          <h1>
            A little more
            <br />
            <em>you,</em> in every
            <br />
            little detail.
          </h1>
          <p className="hero-description">
            Considered dresses for wherever the day takes you.
          </p>
          <Link to="/collection" className="button button-light">
            Discover the collection <FaArrowRight aria-hidden="true" />
          </Link>
        </div>
        <span className="hero-caption">VOLUME 01 — THE EVERYDAY EDIT</span>
      </section>

      <div className="promise-strip" aria-label="Our promises">
        <span>Thoughtful fabrics</span>
        <span aria-hidden="true">✳</span>
        <span>Made for real life</span>
        <span aria-hidden="true">✳</span>
        <span>Designed to stay</span>
      </div>

      <section className="category-section page-shell">
        <SectionHeading
          eyebrow="Find your feeling"
          title="A dress for every version of you."
        />
        <div className="category-grid">
          <Link to="/collection" className="category-card category-everyday">
            <span className="category-number">01 / DAILY DRESSING</span>
            <span className="category-card-title">The everyday edit</span>
            <span className="category-link">
              Explore dresses <FaArrowRight aria-hidden="true" />
            </span>
          </Link>
          <Link to="/occasion" className="category-card category-occasion">
            <span className="category-number">02 / SOMETHING TO CELEBRATE</span>
            <span className="category-card-title">The occasion edit</span>
            <span className="category-link">
              Find your moment <FaArrowRight aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>

      <section className="featured-section page-shell">
        <div className="featured-top">
          <div>
            <p className="eyebrow">Your new forever favourites</p>
            <h2>Meet the collection.</h2>
          </div>
          <Link to="/collection" className="text-link">
            View all dresses <FaArrowRight aria-hidden="true" />
          </Link>
        </div>
        <ProductGrid products={products} addToCart={addToCart} searchTerm={searchTerm} />
      </section>

      <section className="story-banner">
        <p className="eyebrow">A slower kind of fashion</p>
        <h2>
          Less, but lovely.
          <br />
          <em>Always.</em>
        </h2>
        <Link to="/story" className="button button-outline">
          Our point of view <FaArrowRight aria-hidden="true" />
        </Link>
      </section>

      <Newsletter />
    </main>
  );
}

function ProductGrid({ products: collection, addToCart, searchTerm }) {
  const filteredProducts = collection.filter((product) =>
    `${product.name} ${product.category}`
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase()),
  );

  if (!filteredProducts.length) {
    return <p className="empty-search">No dresses match “{searchTerm}”.</p>;
  }

  return (
    <div className="product-grid">
      {filteredProducts.map((product) => (
        <ProductCard key={product.id} product={product} addToCart={addToCart} />
      ))}
    </div>
  );
}

function Occasion({ addToCart, searchTerm }) {
  const occasionProducts = products.filter(
    (product) => product.category === "Occasion" || product.label === "Limited",
  );

  return (
    <main className="collection-page page-shell">
      <SectionHeading
        eyebrow="A reason to get dressed up"
        title="The occasion edit"
        description="A little something special for the moments that deserve it."
      />
      <ProductGrid
        products={occasionProducts}
        addToCart={addToCart}
        searchTerm={searchTerm}
      />
    </main>
  );
}

function NewArrivals({ addToCart, searchTerm }) {
  const newProducts = products.filter(
    (product) => product.label === "New arrival" || product.label === "Just in",
  );

  return (
    <Collection
      title="Just landed"
      description="Fresh favourites, thoughtfully made for all the days ahead."
      addToCart={addToCart}
      searchTerm={searchTerm}
      products={newProducts}
    />
  );
}

function Story() {
  return (
    <main className="story-page page-shell">
      <div className="story-photo" role="img" aria-label="A thoughtful fashion editorial" />
      <div className="story-copy">
        <p className="eyebrow">Our point of view</p>
        <h1>Good clothes. Good feelings. No fuss.</h1>
        <p>
          Vogue Aura began with a simple thought: getting dressed should feel
          like coming home to yourself. We make thoughtful, versatile dresses
          that work hard, wear beautifully, and make the everyday feel a little
          more special.
        </p>
        <p>
          Less chasing trends. More pieces you reach for again and again.
          That’s our kind of wardrobe.
        </p>
        <Link to="/collection" className="text-link">
          Get to know the collection <FaArrowRight aria-hidden="true" />
        </Link>
      </div>
    </main>
  );
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <main className="contact-page page-shell">
      <SectionHeading
        eyebrow="We’re all ears"
        title="Say hello."
        description="Questions, kind words, or just want to talk dresses? We’d love to hear from you."
      />
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          Your name
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label>
          Email address
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </label>
        <label>
          What’s on your mind?
          <textarea name="message" rows="5" required />
        </label>
        <button className="button button-dark" type="submit">
          Send your note <FaArrowRight aria-hidden="true" />
        </button>
        {submitted && (
          <p className="form-success" role="status">
          Thanks for your note. This demo form isn’t connected to an inbox yet.
          </p>
        )}
      </form>
    </main>
  );
}

function Newsletter() {
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubscribed(true);
    event.currentTarget.reset();
  }

  return (
    <section className="newsletter">
      <div>
        <p className="eyebrow">A note from us, now and then</p>
        <h2>A little love in your inbox.</h2>
      </div>
      <form onSubmit={handleSubmit}>
        <label className="visually-hidden" htmlFor="newsletter-email">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          placeholder="Your email address"
          required
        />
        <button type="submit" aria-label="Subscribe to the newsletter">
          <FaArrowRight aria-hidden="true" />
        </button>
        {subscribed && (
          <span className="newsletter-success" role="status">
            Thanks! Newsletter signup isn’t connected in this preview yet.
          </span>
        )}
      </form>
    </section>
  );
}

function CartDrawer({ cart, onClose, onRemove }) {
  const [checkoutMessage, setCheckoutMessage] = useState("");
  const total = cart.reduce((sum, product) => sum + product.price, 0);

  return (
    <div className="drawer-backdrop" onMouseDown={onClose}>
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="drawer-heading">
          <div>
            <p className="eyebrow">Your good choices</p>
            <h2 id="cart-title">Your bag ({cart.length})</h2>
          </div>
          <button
            className="icon-button"
            type="button"
            onClick={onClose}
            aria-label="Close bag"
          >
            <FaTimes aria-hidden="true" />
          </button>
        </div>
        {cart.length ? (
          <>
            <ul className="cart-items">
              {cart.map((product, index) => (
                <li className="cart-item" key={`${product.id}-${index}`}>
                  <img src={product.image} alt="" />
                  <div className="cart-item-copy">
                    <p>{product.name}</p>
                    <span>₹{product.price.toLocaleString("en-IN")}</span>
                  </div>
                  <button
                    className="remove-item"
                    type="button"
                    onClick={() => onRemove(index)}
                    aria-label={`Remove ${product.name} from your bag`}
                  >
                    <FaRegTrashAlt aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
            <div className="cart-total">
              <span>Subtotal</span>
              <strong>₹{total.toLocaleString("en-IN")}</strong>
            </div>
            <p className="cart-note">Shipping and taxes calculated at checkout.</p>
            <button
              className="button button-dark checkout-button"
              type="button"
              onClick={() =>
                setCheckoutMessage(
                  "Checkout isn’t connected in this preview yet.",
                )
              }
            >
              Continue to checkout <FaArrowRight aria-hidden="true" />
            </button>
            {checkoutMessage && (
              <p className="checkout-message" role="status">
                {checkoutMessage}
              </p>
            )}
          </>
        ) : (
          <div className="cart-empty">
            <span className="empty-bag-icon">
              <FaCheck aria-hidden="true" />
            </span>
            <p>Your bag is taking a little breather.</p>
            <Link to="/collection" className="text-link" onClick={onClose}>
              Find your new favourite <FaArrowRight aria-hidden="true" />
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main page-shell">
        <div className="footer-brand">
          <Link to="/" className="brand-mark">
            VOGUE <span>AURA</span>
          </Link>
          <p>Feel like yourself. Only a little more dressed up.</p>
        </div>
        <div className="footer-links">
          <p className="footer-label">Explore</p>
          <Link to="/collection">All dresses</Link>
          <Link to="/occasion">Occasion edit</Link>
          <Link to="/story">Our story</Link>
          <Link to="/contact">Get in touch</Link>
        </div>
        <div className="footer-social">
          <p className="footer-label">A little more us</p>
          <p>Follow along for outfit notes and everyday inspiration.</p>
          <div className="social-icons">
            <a href="https://www.instagram.com/" aria-label="Instagram">
              <FaInstagram aria-hidden="true" />
            </a>
            <a href="https://www.pinterest.com/" aria-label="Pinterest">
              <FaPinterestP aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom page-shell">
        <span>© 2026 Vogue Aura</span>
        <span>Made with care, worn with joy.</span>
      </div>
    </footer>
  );
}

function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!notice) return undefined;
    const timeoutId = window.setTimeout(() => setNotice(""), 2600);
    return () => window.clearTimeout(timeoutId);
  }, [notice]);

  function addToCart(product) {
    setCart((currentCart) => [...currentCart, product]);
    setNotice(`${product.name} is in your bag.`);
  }

  function removeFromCart(indexToRemove) {
    setCart((currentCart) =>
      currentCart.filter((_, index) => index !== indexToRemove),
    );
  }

  return (
    <>
      <ScrollToTop />
      <div className="announcement">
        <span>Complimentary shipping on orders over ₹5,000</span>
        <span className="announcement-detail">A little something, on us.</span>
      </div>
      <Navbar
        cartCount={cart.length}
        onCartOpen={() => setCartOpen(true)}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />
      <Routes>
        <Route
          path="/"
          element={<Home addToCart={addToCart} searchTerm={searchTerm} />}
        />
        <Route
          path="/collection"
          element={
            <Collection
              title="The dress collection"
              description="Easy pieces, thoughtful details, and a little room to be yourself."
              addToCart={addToCart}
              searchTerm={searchTerm}
            />
          }
        />
        <Route path="/women" element={<Navigate to="/collection" replace />} />
        <Route path="/men" element={<Navigate to="/collection" replace />} />
        <Route
          path="/new-arrivals"
          element={<NewArrivals addToCart={addToCart} searchTerm={searchTerm} />}
        />
        <Route
          path="/occasion"
          element={<Occasion addToCart={addToCart} searchTerm={searchTerm} />}
        />
        <Route path="/story" element={<Story />} />
        <Route path="/about" element={<Navigate to="/story" replace />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
      {cartOpen && (
        <CartDrawer
          cart={cart}
          onClose={() => setCartOpen(false)}
          onRemove={removeFromCart}
        />
      )}
      {notice && (
        <div className="toast-notice" role="status">
          <FaCheck aria-hidden="true" />
          {notice}
        </div>
      )}
    </>
  );
}

export default App;
