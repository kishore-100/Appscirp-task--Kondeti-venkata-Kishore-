import Image from "next/image";

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  status: "In stock" | "Limited" | "Out of stock";
  badge?: string;
  image: string;
  alt: string;
};

type FilterGroup = {
  title: string;
  options: string[];
};

export const revalidate = 0;

const filterGroups: FilterGroup[] = [
  {
    title: "Categories",
    options: ["Backpacks", "Shoulder Bags", "Accessories", "Mini Bags"],
  },
  {
    title: "Goal For",
    options: ["Daily Commute", "Weekender", "Evening", "Play"],
  },
  {
    title: "Fabric",
    options: ["Organic Cotton", "Denim", "Leather", "Mixed Materials"],
  },
  {
    title: "Benefit",
    options: ["Lightweight", "Water Resistant", "Hands-free", "Structured"],
  },
  {
    title: "Raw Materials",
    options: ["Natural Dyes", "Recycled Fibers", "Vegetable Leather"],
  },
  { title: "Pattern", options: ["Solid", "Striped", "Playful"] },
];

const sortTabs = ["New Items", "Best Sellers", "Recommended"] as const;

const highlightPills = [
  "Conscious Materials",
  "Playful Gifting",
  "Seasonless Staples",
  "Curated by stylists",
];

const catalog: Product[] = [
  {
    id: "artisan-canvas-backpack",
    name: "Artisan Canvas Backpack",
    description: "Hand-dyed charcoal canvas with vegetable straps.",
    price: 248,
    currency: "USD",
    status: "In stock",
    badge: "New",
    image: "/images/artisan-canvas-backpack.jpg",
    alt: "Charcoal artisan canvas backpack with tan leather straps",
  },
  {
    id: "playroom-plush-dino",
    name: "Playroom Plush Dino",
    description: "Organic cotton friend with contrast stitching.",
    price: 58,
    currency: "USD",
    status: "Limited",
    badge: "Gift",
    image: "/images/playful-plush-dinosaur.jpg",
    alt: "Yellow and teal plush dinosaur toy on a white background",
  },
  {
    id: "heritage-leather-belt",
    name: "Heritage Leather Belt",
    description: "Vegetable-tanned leather finished by hand.",
    price: 120,
    currency: "USD",
    status: "In stock",
    image: "/images/heritage-leather-belt.jpg",
    alt: "Camel heritage leather belt coiled next to brass buckle",
  },
  {
    id: "atelier-sling",
    name: "Atelier Saffron Sling",
    description: "Knot strap sling with sculpted silhouette.",
    price: 210,
    currency: "USD",
    status: "Out of stock",
    image: "/images/artisan-saffron-sling.jpg",
    alt: "Saffron colored sculptural sling bag with knot strap",
  },
  {
    id: "atelier-heel",
    name: "Minimal Leather Heel",
    description: "Cloud white heel with gentle square toe.",
    price: 310,
    currency: "USD",
    status: "In stock",
    badge: "Best",
    image: "/images/artisan-leather-heels.jpg",
    alt: "Pair of white minimalist leather heels with block heel",
  },
  {
    id: "striped-weekender",
    name: "Striped Weekender Pouch",
    description: "Recycled cotton stripes with zipper top.",
    price: 68,
    currency: "USD",
    status: "Limited",
    image: "/images/striped-weekender-pouch.jpg",
    alt: "Striped recycled cotton pouch with zipper closure",
  },
  {
    id: "atelier-mini",
    name: "Atelier Mini Pack",
    description: "Compact denim mini with magnetic close.",
    price: 176,
    currency: "USD",
    status: "In stock",
    image: "/images/artisan-canvas-backpack.jpg",
    alt: "Compact denim inspired mini backpack bag",
  },
  {
    id: "heritage-satchel",
    name: "Heritage Satchel",
    description: "Structured satchel with contrast piping.",
    price: 298,
    currency: "USD",
    status: "Limited",
    image: "/images/artisan-canvas-backpack.jpg",
    alt: "Structured satchel bag with contrast leather piping",
  },
  {
    id: "atelier-boot",
    name: "Atelier Boot",
    description: "Stacked leather heel and soft suede finish.",
    price: 360,
    currency: "USD",
    status: "In stock",
    image: "/images/artisan-leather-heels.jpg",
    alt: "Dark leather ankle boot with stacked heel",
  },
  {
    id: "citrus-sling",
    name: "Citrus Sling",
    description: "Bright sling to refresh light looks.",
    price: 190,
    currency: "USD",
    status: "In stock",
    image: "/images/artisan-saffron-sling.jpg",
    alt: "Citrus inspired sling bag in saffron hue",
  },
  {
    id: "atelier-wrap",
    name: "Atelier Wrap Belt",
    description: "Wrap leather belt with raw brass rivets.",
    price: 98,
    currency: "USD",
    status: "Limited",
    image: "/images/heritage-leather-belt.jpg",
    alt: "Wrap style tan leather belt with brass rivets",
  },
  {
    id: "play-zip-pouch",
    name: "Play Zip Pouch",
    description: "Painted detail pouch for daily curios.",
    price: 82,
    currency: "USD",
    status: "In stock",
    image: "/images/striped-weekender-pouch.jpg",
    alt: "Colorful paint inspired cotton zip pouch",
  },
];

const toCurrency = (value: number, currency: string) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);

const fetchProducts = async (): Promise<Product[]> => {
  await new Promise((resolve) => setTimeout(resolve, 50));
  return catalog;
};

export default async function HomePage() {
  const productList = await fetchProducts();

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Motta Muse Product Listing",
    description:
      "Product listing page featuring artisan accessories, footwear and playful gifting edits.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: productList.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: product.name,
        url: `https://design-task-plp-demo.com/products/${product.id}`,
        image: `https://design-task-plp-demo.com${product.image}`,
        offers: {
          "@type": "Offer",
          priceCurrency: product.currency,
          price: product.price,
          availability:
            product.status === "Out of stock"
              ? "https://schema.org/OutOfStock"
              : "https://schema.org/InStock",
        },
      })),
    },
  };

  return (
    <div className="page-wrapper">
      <header className="site-header">
        <button aria-label="Toggle navigation" className="nav-toggle">
          ☰
        </button>
        <p className="brand-mark">LOGO</p>
        <nav className="nav-links" aria-label="Primary">
          <a href="#">Shop</a>
          <a href="#">Skills</a>
          <a href="#">Stories</a>
          <a href="#">About</a>
          <a href="#">Contact Us</a>
        </nav>
        <div className="utility-links" aria-label="User shortcuts">
          <a href="#">Search</a>
          <a href="#">Wishlist</a>
          <a href="#">Bag</a>
        </div>
      </header>

      <main className="content-shell">
        <section className="hero">
          <h2>Discover Our Products</h2>
          <h1>Seasonless objects of desire</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur. Amet est sed euismod rhoncus
            scelerisque. Diceret intellegam mediocritatem vix sit ei, ei autem
            nusquam docendi. Lorem ipsum dolor sit amet consectetur amet est.
          </p>

          <div className="pill-row" role="list">
            {highlightPills.map((pill) => (
              <button key={pill} role="listitem">
                {pill}
              </button>
            ))}
          </div>
        </section>

        <section className="product-layout">
          <aside className="filter-panel" aria-label="Product filters">
            <div className="filter-header">
              <span>Categories</span>
              <button type="button" aria-label="Clear filters">
                Clear All
              </button>
            </div>

            <div className="filters-collapsible">
              {filterGroups.map((group) => (
                <div className="filter-group" key={group.title}>
                  <h3>{group.title}</h3>
                  <div className="filter-options">
                    {group.options.map((option) => (
                      <label key={option}>
                        <span>{option}</span>
                        <input type="checkbox" aria-label={option} />
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </aside>

          <div className="product-panel">
            <div className="product-toolbar">
              <div className="toolbar-tabs">
                {sortTabs.map((tab, idx) => (
                  <button
                    key={tab}
                    aria-pressed={idx === 0}
                    type="button"
                    aria-label={`${tab} tab`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="sort-control">
                <span>Sort by</span>
                <select aria-label="Sort products">
                  <option>Recommended</option>
                  <option>Newest</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                </select>
              </div>
            </div>

            <div className="product-grid">
              {productList.map((product) => (
                <article className="product-card" key={product.id}>
                  <div className="asset-frame">
                    {product.badge && <span className="badge">{product.badge}</span>}
                    <span
                      className={`status-pill ${
                        product.status === "Out of stock" ? "out" : ""
                      }`}
                    >
                      {product.status}
                    </span>
                    <Image
                      src={product.image}
                      alt={product.alt}
                      fill
                      sizes="(max-width: 768px) 50vw, 240px"
                    />
                  </div>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <div className="price-row">
                    <span>{toCurrency(product.price, product.currency)}</span>
                    <button className="wishlist-btn" aria-label="Add to wishlist">
                      ♡
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-shell">
          <div>
            <h4>Be the first to know</h4>
            <form className="newsletter">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                placeholder="Enter your email"
                required
              />
              <button type="submit">Subscribe</button>
            </form>
          </div>
          <div>
            <h4>Contact Us</h4>
            <div className="footer-links">
              <span>customercare@mottamuse.com</span>
              <span>+91 98765 43210</span>
              <span>Currency: USD $</span>
            </div>
          </div>
          <div>
            <h4>Quick Links</h4>
            <div className="footer-links">
              <a href="#">Shipping & Returns</a>
              <a href="#">Payments & Pricing</a>
              <a href="#">FAQs</a>
              <a href="#">Terms & Conditions</a>
            </div>
          </div>
          <div>
            <h4>Follow Us</h4>
            <div className="footer-links">
              <a href="#">Instagram</a>
              <a href="#">Pinterest</a>
              <a href="#">YouTube</a>
            </div>
          </div>
        </div>
        <div className="footer-meta">
          © {new Date().getFullYear()} Motta Muse. Crafted for the design task.
        </div>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </div>
  );
}
