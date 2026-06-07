import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Check,
  ChevronRight,
  Heart,
  Instagram,
  Menu,
  Minus,
  Play,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { concerns, products } from "./data/products.js";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const ritualStepVariants = {
  hidden: { opacity: 0, x: 54, scale: 0.96 },
  visible: { opacity: 1, x: 0, scale: 1 },
};

const ritualPanelVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.05,
    },
  },
};

const getRoute = () => {
  const path = window.location.pathname;
  if (path.startsWith("/products/")) {
    return { name: "product", productId: path.split("/products/")[1] };
  }
  if (path === "/shop") return { name: "shop" };
  if (path === "/cart") return { name: "cart" };
  return { name: "home" };
};

const getSearchQuery = () => new URLSearchParams(window.location.search).get("q") || "";

const getShopPath = (query) => {
  const trimmed = query.trim();
  return trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : "/shop";
};

const heroDesktopVideo =
  "https://res.cloudinary.com/doyxhc1xf/video/upload/v1780780109/hero-video-desktop-2_ilqiat.mp4";

const heroMobileVideo =
  "https://res.cloudinary.com/doyxhc1xf/video/upload/v1780780108/hero-video-mobile-2_blweqt.mp4";

const productDesktopVideo =
  "https://res.cloudinary.com/doyxhc1xf/video/upload/v1780781639/products-video-desktop_xet2du.mp4";

const productMobileVideo =
  "https://res.cloudinary.com/doyxhc1xf/video/upload/v1780781639/products-video-mobile_czgyxa.mp4";

const modelImages = [
  "/models/model-glow-01.jpeg",
  "/models/model-glow-02.jpeg",
  "/models/model-glow-03.jpeg",
  "/models/model-glow-04.jpeg",
];

const peopleImages = [
  "/community/indian-product-user-01.png",
  "/community/indian-product-user-02.png",
  "/community/indian-product-user-03.png",
  "/community/indian-product-user-04.png",
];

function VideoBackdrop({ src, mobileSrc, className = "" }) {
  const playVideo = (event) => {
    const video = event.currentTarget;
    video.muted = true;
    video.play?.().catch(() => {});
  };

  return (
    <div className={`video-shell ${className}`}>
      {mobileSrc ? (
        <>
          <video
            className="desktop-video"
            muted
            defaultMuted
            playsInline
            autoPlay
            loop
            preload="auto"
            src={src}
            onCanPlay={playVideo}
            onLoadedData={playVideo}
          />
          <video
            className="mobile-video"
            muted
            defaultMuted
            playsInline
            autoPlay
            loop
            preload="auto"
            src={mobileSrc}
            onCanPlay={playVideo}
            onLoadedData={playVideo}
          />
        </>
      ) : (
        <video
          muted
          defaultMuted
          playsInline
          autoPlay
          loop
          preload="auto"
          src={src}
          onCanPlay={playVideo}
          onLoadedData={playVideo}
        />
      )}
      <div className="video-fallback" />
    </div>
  );
}

function Header({ cartCount, navigate, routeName, searchTerm, setSearchTerm, cartPulse, addedItem }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const nav = [
    ["Home", "/"],
    ["Shop", "/shop"],
    ["Rituals", "/#rituals"],
    ["Journal", "/#journal"],
  ];

  const go = (path) => {
    setOpen(false);
    navigate(path);
  };

  const handleSearch = (event) => {
    const value = event.target.value;
    setSearchTerm(value);
    if (routeName !== "shop") {
      navigate(getShopPath(value));
      return;
    }
    window.history.replaceState({}, "", getShopPath(value));
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 72);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const hideHeaderAtTop = routeName === "home" || routeName === "shop";
  const showHeader = !hideHeaderAtTop || scrolled || open;

  return (
    <motion.header
      className="fixed left-0 right-0 top-0 z-50 px-4 pt-4 md:px-8"
      initial={{
        y: hideHeaderAtTop ? -110 : 0,
        opacity: hideHeaderAtTop ? 0 : 1,
      }}
      animate={{ y: showHeader ? 0 : -110, opacity: showHeader ? 1 : 0 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      style={{ pointerEvents: showHeader ? "auto" : "none" }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-plum/10 bg-mist/90 px-4 py-3 shadow-soft backdrop-blur-xl">
        <button className="brand-button" onClick={() => go("/")}>
          <img
            src="/brand/glow-and-beam-logo.png"
            alt="Glow and Beam"
            className="brand-logo"
          />
        </button>
        <nav className="hidden items-center gap-2 md:flex">
          {nav.map(([item, path]) => (
            <button
              key={item}
              onClick={() => go(path)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                routeName === item.toLowerCase()
                  ? "bg-shell text-ink"
                  : "text-ink/70 hover:bg-shell hover:text-ink"
              }`}
            >
              {item}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <label className="search-control hidden md:flex">
            <Search size={18} />
            <input
              type="search"
              value={searchTerm}
              onChange={handleSearch}
              placeholder="Search products"
              aria-label="Search products"
            />
          </label>
          <motion.button
            className="cart-button"
            onClick={() => go("/cart")}
            animate={cartPulse ? { scale: [1, 1.12, 1] } : { scale: 1 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <ShoppingBag size={18} />
            <span>{cartCount}</span>
          </motion.button>
          <button
            className="icon-button md:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={19} />
          </button>
        </div>
      </div>
      <AnimatePresence>
        {addedItem && (
          <motion.div
            className="cart-toast"
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.24 }}
          >
            <ShoppingBag size={16} />
            <span>Added {addedItem}</span>
          </motion.div>
        )}
        {open && (
          <motion.div
            className="fixed inset-0 z-50 bg-ink/35 p-4 backdrop-blur-sm md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="ml-auto flex h-full max-w-xs flex-col rounded-[28px] bg-shell p-5 shadow-product"
              initial={{ x: 60, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 60, opacity: 0 }}
            >
              <button className="icon-button self-end" onClick={() => setOpen(false)}>
                <X size={18} />
              </button>
              <nav className="mt-8 grid gap-3">
                <label className="search-control mobile-search">
                  <Search size={18} />
                  <input
                    type="search"
                    value={searchTerm}
                    onChange={handleSearch}
                    placeholder="Search products"
                    aria-label="Search products"
                  />
                </label>
                {nav.map(([item, path]) => (
                  <button
                    key={item}
                    onClick={() => go(path)}
                    className="rounded-2xl bg-mist px-4 py-4 text-left text-xl font-extrabold text-ink"
                  >
                    {item}
                  </button>
                ))}
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function Hero({ navigate }) {
  const { scrollY } = useScroll();
  const heroScale = useTransform(scrollY, [0, 680], [1, 0.88]);
  const heroY = useTransform(scrollY, [0, 680], [0, 72]);

  return (
    <section id="top" className="relative min-h-screen overflow-hidden pt-28">
      <div className="absolute inset-0 z-0">
        <VideoBackdrop
          src={heroDesktopVideo}
          mobileSrc={heroMobileVideo}
          className="cinema-video"
        />
        <div className="hero-video-overlay" />
      </div>
      <motion.div
        className="relative z-10 mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl px-4 pb-14 pt-6 md:px-8 md:pt-16"
        style={{ scale: heroScale, y: heroY }}
      >
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="hero-copy-panel flex min-h-[560px] flex-col justify-center"
        >
          <div className="mb-5 flex w-fit items-center gap-2 rounded-full border border-plum/10 bg-mist/82 px-4 py-2 text-sm font-semibold text-plum shadow-soft backdrop-blur">
            <BadgeCheck size={16} />
            Skin-first glow, made for Indian routines
          </div>
          <h1 className="hero-title max-w-4xl text-ink">
            Your glow, turned all the way up.
          </h1>
          <p className="hero-copy-text mt-7 max-w-xl text-lg leading-8 text-ink/72">
            <span className="hidden md:inline">
              Vibrant skincare rituals, glossy textures, and premium K-beauty
              picks curated for everyday radiance.
            </span>
            <span className="md:hidden">Fresh glow, every day.</span>
          </p>
          <div className="hero-actions mt-8 flex flex-col gap-3 sm:flex-row">
            <button onClick={() => navigate("/shop")} className="primary-button">
              Shop glow essentials <ArrowRight size={18} />
            </button>
            <a href="#rituals" className="secondary-button">
              See the ritual <Play size={17} />
            </a>
          </div>
          <div className="hero-proof-strip mt-10 grid max-w-sm grid-cols-3 gap-2 rounded-[28px] border border-plum/10 bg-mist/80 p-3 shadow-soft backdrop-blur-xl">
            {["4.73/5", "26 reviews", "6 hero SKUs"].map((item) => (
              <div key={item} className="rounded-2xl bg-shell px-3 py-4 text-center text-sm font-bold text-ink">
                {item}
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function OfferRibbon() {
  return (
    <div className="overflow-hidden border-y border-plum/10 bg-vibrant py-4 text-shell">
      <motion.div
        className="flex min-w-max gap-8 text-sm font-bold uppercase tracking-[0.2em]"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      >
        {Array.from({ length: 2 }).map((_, group) => (
          <div className="flex gap-8" key={group}>
            <span>Buy 2 products, unlock a ritual gift</span>
            <span>Derm-backed K-beauty</span>
            <span>Free shipping above Rs. 999</span>
            <span>Glow weekend: extra 15% off</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function ProductCard({ product, addToCart, navigate }) {
  return (
    <motion.article
      className="product-card group"
      variants={fadeUp}
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 240, damping: 22 }}
    >
      <button
        className="product-image-button"
        onClick={() => navigate(`/products/${product.id}`)}
      >
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full transition duration-700 group-hover:scale-108"
        />
        <div className="product-badge">
          {product.badge}
        </div>
      </button>
      <div className="product-card-copy">
        <div className="product-meta">
          <span>{product.category}</span>
          <span className="flex items-center gap-1">
            <Star size={13} fill="currentColor" /> {product.rating}
          </span>
        </div>
        <h3 className="product-title">{product.name}</h3>
        <p className="product-short">{product.short}</p>
        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <p className="product-price">{formatPrice(product.price)}</p>
            <p className="product-compare">
              {formatPrice(product.compareAt)}
            </p>
          </div>
          <button className="add-button" onClick={() => addToCart(product)}>
            <Plus size={17} />
            Add
          </button>
        </div>
      </div>
    </motion.article>
  );
}

function ProductGrid({ filtered, addToCart, navigate }) {
  if (filtered.length === 0) {
    return (
      <div className="empty-results">
        <Search size={22} />
        <h3>No products found.</h3>
        <p>Try searching cleanser, cream, toner, serum, dryness, or glow.</p>
      </div>
    );
  }

  return (
    <motion.div
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-120px" }}
      transition={{ staggerChildren: 0.08 }}
    >
      {filtered.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          addToCart={addToCart}
          navigate={navigate}
        />
      ))}
    </motion.div>
  );
}

function ProductTileList({ filtered, navigate }) {
  if (filtered.length === 0) {
    return (
      <div className="empty-results">
        <Search size={22} />
        <h3>No products found.</h3>
        <p>Try searching cleanser, cream, toner, serum, dryness, or glow.</p>
      </div>
    );
  }

  return (
    <motion.div
      className="product-tile-list"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-120px" }}
      transition={{ staggerChildren: 0.1 }}
    >
      {filtered.map((product) => (
        <motion.article
          className="product-listing-tile"
          key={product.id}
          variants={fadeUp}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="product-tile-copy">
            <div className="product-meta">
              <span>{product.category}</span>
              <span className="flex items-center gap-1">
                <Star size={13} fill="currentColor" /> {product.rating}
              </span>
            </div>
            <h2>{product.name}</h2>
            <p>{product.short}. {product.benefit} for a polished daily skincare ritual.</p>
            <div className="product-tile-price">
              <strong>{formatPrice(product.price)}</strong>
              <span>{formatPrice(product.compareAt)}</span>
            </div>
            <button className="primary-button" onClick={() => navigate(`/products/${product.id}`)}>
              Shop now <ArrowRight size={18} />
            </button>
          </div>
          <button
            className="product-tile-image"
            onClick={() => navigate(`/products/${product.id}`)}
          >
            <img src={product.image} alt={product.name} />
            <span>{product.badge}</span>
          </button>
        </motion.article>
      ))}
    </motion.div>
  );
}

function HomePage({ filtered, addToCart, navigate, searchTerm }) {
  return (
    <>
      <Hero navigate={navigate} />
      <OfferRibbon />
      <section id="shop" className="section-block product-section mx-auto max-w-7xl px-4 md:px-8">
        <div className="section-heading">
          <p className="eyebrow">Glow & Beam edit</p>
          <h2 className="section-title">Shop the hero shelf.</h2>
        </div>
        {searchTerm && (
          <p className="mb-6 font-bold text-ink/62">
            Showing results for "{searchTerm}"
          </p>
        )}
        <ProductGrid filtered={filtered} addToCart={addToCart} navigate={navigate} />
        <div className="mt-10 text-center">
          <button className="secondary-button mx-auto" onClick={() => navigate("/shop")}>
            Open full listing page <ArrowRight size={18} />
          </button>
        </div>
      </section>
      <FeaturedProductStories navigate={navigate} />
      <RitualStory />
      <ReviewsSection />
      <InstagramGallery />
      <Editorial />
    </>
  );
}

function FeaturedProductStories({ navigate }) {
  const features = [
    {
      eyebrow: "Day glow feature",
      title: "Hydration that wears beautifully under makeup.",
      copy: "Pair the Active Water Cream with the White Blossom Toner for a cushioned, glossy base that still feels light.",
      image: "/models/model-active-water-in-hands.png",
      product: products.find((item) => item.id === "active-water-cream"),
      accent: "Fresh skin finish",
    },
    {
      eyebrow: "Cleanse feature",
      title: "A soft cleanse that keeps the glow intact.",
      copy: "Start with the Hydrating Foam Cleanser when skin needs a fresh, cushiony reset without that stripped feeling.",
      image: "/models/model-foam-cleanser-in-hands.png",
      product: products.find((item) => item.id === "foam-cleanser"),
      accent: "Soft cleanse finish",
    },
  ];

  return (
    <section className="section-block feature-stories-section">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="section-heading">
          <p className="eyebrow">Model-led product features</p>
          <h2 className="section-title">Two routines, styled for real skin.</h2>
        </div>
        <div className="feature-stories-grid">
          {features.map((feature, index) => (
            <motion.article
              className={`feature-story-card ${index % 2 ? "is-reversed" : ""}`}
              key={feature.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-90px" }}
              transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                className="feature-story-image"
                type="button"
                aria-label={`Open ${feature.product?.name || feature.title}`}
                onClick={() => feature.product && navigate(`/products/${feature.product.id}`)}
              >
                <img src={feature.image} alt={feature.accent} />
              </button>
              <div className="feature-story-copy">
                <p className="eyebrow">{feature.eyebrow}</p>
                <h3>{feature.title}</h3>
                <p>{feature.copy}</p>
                <button
                  className="secondary-button"
                  onClick={() => feature.product && navigate(`/products/${feature.product.id}`)}
                >
                  View product <ArrowRight size={18} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ListingPage({ filtered, addToCart, navigate, searchTerm, setSearchTerm }) {
  const [activeConcern, setActiveConcern] = useState("All");
  const [sortMode, setSortMode] = useState("bestsellers");

  const listedProducts = useMemo(() => {
    const byConcern =
      activeConcern === "All"
        ? filtered
        : filtered.filter((product) => product.concern === activeConcern);

    return [...byConcern].sort((a, b) => {
      if (sortMode === "price-low") return a.price - b.price;
      if (sortMode === "price-high") return b.price - a.price;
      if (sortMode === "rating") return b.rating - a.rating;
      return b.reviews - a.reviews;
    });
  }, [activeConcern, filtered, sortMode]);

  return (
    <main className="page-shell">
      <section className="listing-hero">
        <VideoBackdrop
          src={productDesktopVideo}
          mobileSrc={productMobileVideo}
          className="product-drop-video"
        />
        <motion.div
          className="listing-hero-card"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          Shop the Complete Glow Collection
        </motion.div>
      </section>
      <section className="section-block mx-auto max-w-7xl px-4 md:px-8">
        <div className="listing-toolbar">
          <div>
            <p className="font-bold text-ink/64">
              {listedProducts.length} products found
              {searchTerm ? ` for "${searchTerm}"` : ""}
            </p>
            {searchTerm && (
              <button
                className="clear-search"
                onClick={() => {
                  setSearchTerm("");
                  navigate("/shop");
                }}
              >
                Clear search
              </button>
            )}
          </div>
          <div className="listing-controls" aria-label="Shop filters and sorting">
            <div className="filter-pills" aria-label="Filter by concern">
              {concerns.map((concern) => (
                <button
                  key={concern}
                  className={activeConcern === concern ? "active" : ""}
                  onClick={() => setActiveConcern(concern)}
                >
                  {concern}
                </button>
              ))}
            </div>
            <label className="sort-control">
              <span>Sort</span>
              <select value={sortMode} onChange={(event) => setSortMode(event.target.value)}>
                <option value="bestsellers">Glow bestsellers</option>
                <option value="rating">Highest rated</option>
                <option value="price-low">Price low to high</option>
                <option value="price-high">Price high to low</option>
              </select>
            </label>
          </div>
        </div>
        <ProductTileList filtered={listedProducts} navigate={navigate} />
      </section>
    </main>
  );
}

function ProductPage({ product, addToCart, navigate }) {
  const related = products.filter((item) => item.id !== product?.id).slice(0, 3);

  if (!product) {
    return (
      <main className="page-shell mx-auto max-w-4xl px-4 text-center md:px-8">
        <h1 className="section-title mx-auto">Product not found.</h1>
        <button className="primary-button mx-auto mt-8" onClick={() => navigate("/shop")}>
          Back to shop
        </button>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <section className="product-detail">
        <div className="product-media">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="product-copy">
          <button className="back-link" onClick={() => navigate("/shop")}>
            <ArrowLeft size={17} /> Back to listing
          </button>
          <p className="eyebrow">{product.category} / {product.concern}</p>
          <h1 className="section-title">{product.name}</h1>
          <div className="mt-4 flex items-center gap-2 text-sm font-bold text-plum">
            <Star size={16} fill="currentColor" /> {product.rating} rating
            <span className="text-ink/38">({product.reviews} reviews)</span>
          </div>
          <p className="mt-6 text-lg leading-8 text-ink/70">
            Designed as a premium detail page with vivid media, ritual guidance,
            trust points, offer clarity, and sticky purchase actions.
          </p>
          <div className="my-7 flex items-end gap-3">
            <span className="text-4xl font-black text-ink">{formatPrice(product.price)}</span>
            <span className="pb-1 text-lg font-bold text-ink/38 line-through">
              {formatPrice(product.compareAt)}
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {["K-beauty ritual", product.benefit, "Ships in 24h"].map((item) => (
              <div className="benefit-tile" key={item}>
                <Check size={17} />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button className="primary-button" onClick={() => addToCart(product, false)}>
              Add to cart <ShoppingBag size={18} />
            </button>
            <button className="secondary-button">
              <Heart size={18} /> Save routine
            </button>
          </div>
        </div>
      </section>
      <section className="section-block mx-auto max-w-7xl px-4 md:px-8">
        <p className="eyebrow">Complete the routine</p>
        <h2 className="section-title mb-8">Pair it with these.</h2>
        <ProductGrid filtered={related} addToCart={addToCart} navigate={navigate} />
      </section>
    </main>
  );
}

function RitualStory() {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0.2, 0.62], [0.84, 1.08]);
  const rotate = useTransform(scrollYProgress, [0.2, 0.62], [-5, 3]);

  return (
    <section id="rituals" className="relative overflow-hidden bg-[linear-gradient(135deg,#7a3d16_0%,#d64884_34%,#ff5da4_62%,#d99a2b_100%)] py-20 text-shell md:py-28">
      <div className="absolute inset-0 opacity-50">
        <VideoBackdrop src="/videos/ritual-story.mp4" className="ritual-video" />
      </div>
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-[0.9fr_1.1fr] md:px-8">
        <div className="sticky top-28 h-fit">
          <p className="eyebrow text-rose">Scroller motion system</p>
          <h2 className="section-title max-w-xl text-shell">
            A product ritual that scales as the shopper moves.
          </h2>
          <p className="mt-5 max-w-md leading-8 text-shell/72">
            This section is where a brand film, texture macro, or influencer
            ritual reel can sit behind the motion cards.
          </p>
        </div>
        <motion.div
          className="ritual-panel"
          style={{ scale, rotate }}
          variants={ritualPanelVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.32 }}
        >
          {products.slice(0, 4).map((product, index) => (
            <motion.button
              className="ritual-step"
              key={product.id}
              variants={ritualStepVariants}
              transition={{ duration: 0.58, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ x: 8, scale: 1.02 }}
            >
              <span>0{index + 1}</span>
              <div>
                <h3>{product.benefit}</h3>
                <p>{product.name}</p>
              </div>
              <ChevronRight size={19} />
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ReviewsSection() {
  const reviews = [
    {
      name: "Aarohi M.",
      location: "Mumbai",
      copy: "The cleanser feels soft, not squeaky. My morning routine finally looks polished on the shelf too.",
      image: peopleImages[0],
      product: products[2],
    },
    {
      name: "Naina K.",
      location: "Delhi",
      copy: "The day cream sits beautifully under sunscreen. Lightweight, glowy, and very easy for humid days.",
      image: peopleImages[1],
      product: products[4],
    },
    {
      name: "Isha R.",
      location: "Bengaluru",
      copy: "Loved the serum texture. It absorbs quickly and gives that healthy finish without feeling sticky.",
      image: peopleImages[2],
      product: products[1],
    },
  ];

  return (
    <section className="section-block reviews-section">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="section-heading">
          <p className="eyebrow">Customer notes</p>
          <h2 className="section-title">Reviews that feel real.</h2>
        </div>
        <div className="reviews-grid">
          {reviews.map((review) => (
            <motion.article
              className="review-card"
              key={review.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="review-media">
                <img src={review.image} alt={`${review.name} using Glow & Beam`} />
                <span>
                  <img src={review.product.image} alt={review.product.name} />
                </span>
              </div>
              <div className="review-stars">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={15} fill="currentColor" />
                ))}
              </div>
              <p>{review.copy}</p>
              <div className="review-author">
                <strong>{review.name}</strong>
                <span>{review.location}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function InstagramGallery() {
  const gallery = [
    { image: peopleImages[0], label: "Fresh base", handle: "@aanya.glows", size: "tile-a" },
    { image: peopleImages[1], label: "Daily dew", handle: "@skinwithria", size: "tile-b" },
    { image: peopleImages[2], label: "Soft glow", handle: "@meera.routine", size: "tile-c" },
    { image: peopleImages[3], label: "Shelf story", handle: "@tanvi.skin", size: "tile-d" },
    { image: peopleImages[1], label: "Cleanse ritual", handle: "@naina.dew", size: "tile-e" },
    { image: peopleImages[0], label: "Night skin", handle: "@isha.glowlog", size: "tile-f" },
    { image: peopleImages[3], label: "Toner prep", handle: "@kiara.shelf", size: "tile-g" },
    { image: peopleImages[2], label: "Real skin", handle: "@aarohi.skin", size: "tile-h" },
  ];

  return (
    <section className="section-block instagram-section">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="instagram-heading">
          <div>
            <p className="eyebrow">Instagram gallery</p>
            <h2 className="section-title">Glow moments from the shelf.</h2>
          </div>
          <span>@glowandbeam</span>
        </div>
        <div className="instagram-grid">
          {gallery.map((item, index) => (
            <motion.article
              className={`instagram-tile ${item.size || ""}`}
              key={`${item.label}-${index}`}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.48, delay: index * 0.03 }}
            >
              <img src={item.image} alt={item.label} />
              <div className="instagram-tile-meta">
                <span>
                  <Instagram size={15} />
                  {item.handle}
                </span>
                <strong>{item.label}</strong>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Editorial() {
  return (
    <section id="journal" className="section-block mx-auto grid max-w-7xl gap-6 px-4 md:grid-cols-3 md:px-8">
      {[
        ["Ingredient Index", "Ginger water, peptides, ceramides, and brightening botanicals explained in plain language."],
        ["Routine Finder", "A quiz-like purchase path for dry, oily, sensitive, and combination skin types."],
        ["Creator Shelf", "Short vertical video cards for application texture, real skin finish, and morning/night usage."],
      ].map(([title, copy]) => (
        <motion.article
          key={title}
          className="editorial-card"
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 22 }}
          viewport={{ once: true }}
        >
          <p className="eyebrow">Concept module</p>
          <h3>{title}</h3>
          <p>{copy}</p>
        </motion.article>
      ))}
    </section>
  );
}

function CartPage({ cart, updateCart, removeLine, navigate }) {
  const subtotal = cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  const discount = subtotal > 2500 ? 350 : 0;
  const total = subtotal - discount;

  return (
    <main className="page-shell">
      <section className="cart-page">
        <div className="cart-heading">
          <p className="eyebrow">Cart page</p>
          <h1 className="section-title">Your glow bag.</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-ink/68">
            This page is separate from the mini cart so the client can imagine a
            premium checkout path with offers, samples, and routine bundles.
          </p>
        </div>
        <div className="cart-layout">
          <div className="grid gap-4">
            {cart.length === 0 ? (
              <div className="empty-cart">
                <Sparkles className="mx-auto mb-4 text-plum" />
                <p>Your cart is empty.</p>
                <button className="primary-button mx-auto mt-5" onClick={() => navigate("/shop")}>
                  Start shopping
                </button>
              </div>
            ) : (
              cart.map((line) => (
                <div key={line.product.id} className="cart-line cart-line-page">
                  <button onClick={() => navigate(`/products/${line.product.id}`)}>
                    <img src={line.product.image} alt={line.product.name} />
                  </button>
                  <div className="min-w-0 flex-1">
                    <h3>{line.product.name}</h3>
                    <p>{formatPrice(line.product.price)}</p>
                    <div className="mt-3 flex items-center gap-2">
                      <button onClick={() => updateCart(line.product.id, line.quantity - 1)}>
                        <Minus size={15} />
                      </button>
                      <span>{line.quantity}</span>
                      <button onClick={() => updateCart(line.product.id, line.quantity + 1)}>
                        <Plus size={15} />
                      </button>
                      <button className="ml-auto text-xs font-bold text-plum" onClick={() => removeLine(line.product.id)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
          <aside className="summary-card">
            <p className="eyebrow">Order summary</p>
            <div className="summary-row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="summary-row"><span>Glow offer</span><span>-{formatPrice(discount)}</span></div>
            <div className="summary-row"><span>Shipping</span><span>Free</span></div>
            <div className="summary-total"><span>Total</span><span>{formatPrice(total)}</span></div>
            <button className="primary-button w-full justify-center">
              Continue checkout <ArrowRight size={18} />
            </button>
          </aside>
        </div>
      </section>
    </main>
  );
}

function Footer() {
  return (
    <footer className="mx-auto flex max-w-7xl flex-col gap-4 px-4 pb-10 pt-4 text-sm text-ink/58 md:flex-row md:items-center md:justify-between md:px-8">
      <span>Glow & Beam premium revamp demo</span>
      <span>Video-first commerce with separate listing, detail, and cart pages.</span>
    </footer>
  );
}

export default function App() {
  const [route, setRoute] = useState(getRoute);
  const [searchTerm, setSearchTerm] = useState(getSearchQuery);
  const [cartPulse, setCartPulse] = useState(0);
  const [addedItem, setAddedItem] = useState("");
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("glow-beam-cart")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const onPopState = () => {
      setRoute(getRoute());
      setSearchTerm(getSearchQuery());
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    localStorage.setItem("glow-beam-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (!addedItem) return undefined;
    const timeout = window.setTimeout(() => setAddedItem(""), 1800);
    return () => window.clearTimeout(timeout);
  }, [addedItem]);

  const navigate = (path) => {
    const [pathname, hash] = path.split("#");
    const nextPath = pathname || window.location.pathname;
    window.history.pushState({}, "", `${nextPath}${hash ? `#${hash}` : ""}`);
    setRoute(getRoute());
    window.setTimeout(() => {
      if (hash) {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 30);
  };

  const filtered = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return products.filter((product) => {
      const matchesSearch =
        !query ||
        [
          product.name,
          product.short,
          product.category,
          product.concern,
          product.badge,
          product.benefit,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query);
      return matchesSearch;
    });
  }, [searchTerm]);

  const hydratedCart = cart
    .map((line) => ({
      ...line,
      product: products.find((product) => product.id === line.id),
    }))
    .filter((line) => line.product);

  const addToCart = (product, openCartPage = false) => {
    setCartPulse((count) => count + 1);
    setAddedItem(product.name);
    setCart((lines) => {
      const found = lines.find((line) => line.id === product.id);
      if (found) {
        return lines.map((line) =>
          line.id === product.id ? { ...line, quantity: line.quantity + 1 } : line,
        );
      }
      return [...lines, { id: product.id, quantity: 1 }];
    });
    if (openCartPage) navigate("/cart");
  };

  const updateCart = (id, quantity) => {
    setCart((lines) =>
      lines
        .map((line) => (line.id === id ? { ...line, quantity } : line))
        .filter((line) => line.quantity > 0),
    );
  };

  const removeLine = (id) => {
    setCart((lines) => lines.filter((line) => line.id !== id));
  };

  const cartCount = cart.reduce((sum, line) => sum + line.quantity, 0);
  const activeProduct = products.find((product) => product.id === route.productId);

  let page = (
    <HomePage
      filtered={filtered}
      addToCart={addToCart}
      navigate={navigate}
      searchTerm={searchTerm}
    />
  );

  if (route.name === "shop") {
    page = (
      <ListingPage
        filtered={filtered}
        addToCart={addToCart}
        navigate={navigate}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />
    );
  }

  if (route.name === "product") {
    page = <ProductPage product={activeProduct} addToCart={addToCart} navigate={navigate} />;
  }

  if (route.name === "cart") {
    page = (
      <CartPage
        cart={hydratedCart}
        updateCart={updateCart}
        removeLine={removeLine}
        navigate={navigate}
      />
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_12%_6%,rgba(255,93,164,0.38),transparent_28rem),radial-gradient(circle_at_88%_18%,rgba(245,196,107,0.28),transparent_28rem),linear-gradient(180deg,#ffe8f0_0%,#ffd2e3_34%,#ffe1aa_72%,#fff5ee_100%)] text-ink">
      <Header
        cartCount={cartCount}
        navigate={navigate}
        routeName={route.name}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        cartPulse={cartPulse}
        addedItem={addedItem}
      />
      <AnimatePresence mode="wait">
        <motion.div
          key={`${route.name}-${route.productId || ""}`}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {page}
        </motion.div>
      </AnimatePresence>
      <Footer />
    </div>
  );
}
