"use client";

import { useEffect, useMemo, useState } from "react";
import { products, type Product, type ProductCategory } from "@/lib/products";
import { site } from "@/lib/site";

const filters: Array<{ key: "all" | ProductCategory; label: string; note: string }> = [
  { key: "all", label: "ดูทั้งหมด", note: "อุปกรณ์ทุกหมวด" },
  { key: "rods", label: "คันเบ็ด", note: "เลือกความยาวและเวท" },
  { key: "reels", label: "รอกตกปลา", note: "หมุนลื่น คุมสายอยู่" },
  { key: "lines", label: "สายตกปลา", note: "แรงดึงตามหมาย" },
  { key: "lures", label: "เหยื่อ", note: "ปรับตามชั้นน้ำ" },
  { key: "hooks", label: "ปลายสาย", note: "ตะขอและตัวต่อ" },
  { key: "accessories", label: "ของใช้หน้างาน", note: "จัดของให้พร้อม" },
];

const jobs: Array<{ key: "all" | ProductCategory; number: string; title: string; detail: string }> = [
  { key: "rods", number: "01", title: "เริ่มจากคัน", detail: "คันเบ็ดสำหรับกำหนดระยะและน้ำหนักเหยื่อ" },
  { key: "reels", number: "02", title: "คุมจังหวะเก็บสาย", detail: "รอกที่เข้าคู่กับคันและวิธีตก" },
  { key: "lures", number: "03", title: "ปรับเหยื่อตามน้ำ", detail: "เหยื่อและอุปกรณ์ปลายสายสำหรับแต่ละหมาย" },
  { key: "all", number: "04", title: "จัดกล่องให้พร้อม", detail: "อุปกรณ์เสริมที่ช่วยแก้งานระหว่างตกปลา" },
];

function formatPrice(price: number) {
  return new Intl.NumberFormat("th-TH", { maximumFractionDigits: 0 }).format(price);
}

function Icon({ name }: { name: "arrow" | "close" | "search" | "phone" | "pin" }) {
  if (name === "close") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m6 6 12 12M18 6 6 18" />
      </svg>
    );
  }
  if (name === "search") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="10.8" cy="10.8" r="6.4" />
        <path d="m16 16 4.6 4.6" />
      </svg>
    );
  }
  if (name === "phone") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7.8 4.6 9.7 8 7.9 9.7c1 2.1 2.7 3.8 4.8 4.8l1.7-1.8 3.4 1.9-.7 3.5c-.1.6-.7 1-1.4 1C9.3 18.7 5.3 14.7 4.9 8.3c0-.7.4-1.3 1-1.4l1.9-.3Z" />
      </svg>
    );
  }
  if (name === "pin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 10.1c0 4.5-7 10.2-7 10.2S5 14.6 5 10.1a7 7 0 1 1 14 0Z" />
        <circle cx="12" cy="10" r="2.2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

function ProductDialog({ product, onClose }: { product: Product | null; onClose: () => void }) {
  useEffect(() => {
    if (!product) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={onClose}>
      <div
        className="product-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-dialog-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="dialog-close" type="button" onClick={onClose} aria-label="ปิดรายละเอียดสินค้า">
          <Icon name="close" />
        </button>
        <div className="dialog-image-wrap">
          <img src={product.image} alt={product.name} className="dialog-image" />
          <span className="dialog-image-label">ภาพสินค้าในแคตตาล็อก</span>
        </div>
        <div className="dialog-copy">
          <div className="dialog-scroll">
            <p className="section-kicker">{product.categoryLabel}</p>
            <h2 id="product-dialog-title">{product.name}</h2>
            <p className="dialog-price">฿{formatPrice(product.price)}</p>
            <p className="dialog-description">{product.description}</p>
            <div className="spec-block">
              <p className="spec-heading">รายละเอียดที่ควรรู้</p>
              <ul>
                {product.specs.map((spec) => (
                  <li key={spec}>{spec}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="dialog-actions">
            <a className="button button--rust" href={`tel:${site.phone}`}>
              <Icon name="phone" /> สอบถามสินค้านี้
            </a>
            <a className="dialog-email" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Bettokpla() {
  const [activeFilter, setActiveFilter] = useState<"all" | ProductCategory>("all");
  const [query, setQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const visibleProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesFilter = activeFilter === "all" || product.category === activeFilter;
      const matchesQuery =
        !normalizedQuery ||
        `${product.name} ${product.categoryLabel} ${product.description}`.toLowerCase().includes(normalizedQuery);
      return matchesFilter && matchesQuery;
    });
  }, [activeFilter, query]);

  const chooseFilter = (key: "all" | ProductCategory) => {
    setActiveFilter(key);
    document.querySelector("#catalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="site-shell" id="top">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="กลับไปด้านบน">
          <span className="wordmark-mark">B</span>
          <span>
            <strong>BETTOKPLA</strong>
            <small>FISHING EQUIPMENT</small>
          </span>
        </a>
        <nav className={`site-nav ${mobileMenuOpen ? "site-nav--open" : ""}`} id="site-nav" aria-label="เมนูหลัก">
          <a href="#catalog" onClick={() => setMobileMenuOpen(false)}>แคตตาล็อก</a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)}>ร้านของเรา</a>
          <a className="header-contact" href={`tel:${site.phone}`}>
            {site.phone}
          </a>
        </nav>
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-expanded={mobileMenuOpen}
          aria-controls="site-nav"
          aria-label={mobileMenuOpen ? "ปิดเมนู" : "เปิดเมนู"}
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          <span className="mobile-menu-icon" aria-hidden="true"><span /><span /></span>
          <span>{mobileMenuOpen ? "ปิดเมนู" : "เมนู"}</span>
        </button>
      </header>

      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-content page-width">
          <div className="hero-copy">
            <p className="hero-kicker">อุปกรณ์ตกปลา / อุดรธานี / 2026</p>
            <h1 id="hero-title">
              ของที่พร้อมลงน้ำ
              <br />
              <em>เลือกให้ตรงงาน</em>
            </h1>
            <p className="hero-lede">คัน รอก สาย เหยื่อ และเครื่องมือที่ช่วยให้คุณจัดชุดได้ไว ก่อนออกไปเจอหมายจริง</p>
            <div className="hero-actions">
              <button className="button button--paper" type="button" onClick={() => chooseFilter("all")}>
                เปิดดูอุปกรณ์ <Icon name="arrow" />
              </button>
              <a className="text-link text-link--light" href={`tel:${site.phone}`}>
                คุยกับร้าน <Icon name="arrow" />
              </a>
            </div>
          </div>
          <aside className="hero-note" aria-label="ข้อมูลร้าน">
            <span className="hero-note-index">01 / FIELD NOTE</span>
            <p>อุปกรณ์ที่ดีไม่ต้องพูดเยอะ แค่ทำงานได้เมื่ออยู่ริมฝั่ง</p>
            <span className="hero-note-rule" />
            <small>BETTOKPLA CO., LTD.</small>
          </aside>
        </div>
        <div className="hero-foot page-width">
          <span>คัดของสำหรับคนตกปลาจริง</span>
          <span className="hero-foot-line" />
          <span>เลื่อนเพื่อเลือกงาน</span>
        </div>
      </section>

      <section className="job-section page-width" id="jobs" aria-labelledby="jobs-title">
        <div className="section-intro">
          <p className="section-kicker">เลือกตามสถานการณ์</p>
          <h2 id="jobs-title">เริ่มจากงานที่คุณกำลังจะทำ</h2>
          <p>ไม่ต้องไล่ดูทุกชิ้น เลือกจุดเริ่มต้น แล้วค่อยเทียบรายละเอียดที่สำคัญ</p>
        </div>
        <div className="job-grid">
          {jobs.map((job) => (
            <button
              key={job.number}
              className={`job-card ${activeFilter === job.key ? "job-card--active" : ""}`}
              type="button"
              onClick={() => chooseFilter(job.key)}
            >
              <span className="job-number">{job.number}</span>
              <span className="job-title">{job.title}</span>
              <span className="job-detail">{job.detail}</span>
              <span className="job-arrow">
                <Icon name="arrow" />
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="catalog-section" id="catalog" aria-labelledby="catalog-title">
        <div className="page-width">
          <div className="catalog-header">
            <div>
              <p className="section-kicker">02 / CATALOGUE</p>
              <h2 id="catalog-title">กระดานอุปกรณ์</h2>
            </div>
            <p className="catalog-count">
              แสดง <strong>{visibleProducts.length}</strong> จาก {products.length} รายการ
            </p>
          </div>
          <div className="catalog-tools">
            <div className="filter-row" aria-label="กรองหมวดสินค้า">
              {filters.map((filter) => (
                <button
                  key={filter.key}
                  type="button"
                  className={`filter-button ${activeFilter === filter.key ? "filter-button--active" : ""}`}
                  onClick={() => setActiveFilter(filter.key)}
                >
                  <span>{filter.label}</span>
                  <small>{filter.note}</small>
                </button>
              ))}
            </div>
            <label className="search-field">
              <span className="sr-only">ค้นหาสินค้า</span>
              <Icon name="search" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="ค้นหาคัน, รอก, เหยื่อ..."
              />
            </label>
          </div>
          {visibleProducts.length > 0 ? (
            <div className="product-board">
              {visibleProducts.map((product, index) => (
                <button
                  className={`product-card ${index === 0 ? "product-card--lead" : ""}`}
                  type="button"
                  key={product.id}
                  onClick={() => setSelectedProduct(product)}
                >
                  <span className="product-image-wrap">
                    <img src={product.image} alt="" className="product-image" loading={index > 5 ? "lazy" : "eager"} />
                    <span className="product-index">{String(index + 1).padStart(2, "0")}</span>
                  </span>
                  <span className="product-card-copy">
                    <span className="product-category">{product.categoryLabel}</span>
                    <span className="product-name">{product.name}</span>
                    <span className="product-bottomline">
                      <span>กดเพื่อดูรายละเอียด</span>
                      <strong>฿{formatPrice(product.price)}</strong>
                    </span>
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p className="section-kicker">ไม่พบรายการ</p>
              <h3>ลองใช้คำค้นที่กว้างขึ้น</h3>
              <button className="text-link" type="button" onClick={() => { setQuery(""); setActiveFilter("all"); }}>
                ล้างตัวกรอง <Icon name="arrow" />
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="about-section page-width" id="about" aria-labelledby="about-title">
        <div className="about-stamp">ตกปลา<br />ให้สนุก<br />ตั้งแต่<br />ยังไม่ลงน้ำ</div>
        <div className="about-copy">
          <p className="section-kicker">03 / ABOUT THE SHOP</p>
          <h2 id="about-title">เบตตกปลา<br /><span>ของคนที่เตรียมตัวมา</span></h2>
          <p>{site.description} เรารวบรวมของที่เอาไปเทียบกันได้จริง ให้คุณเลือกจากขนาด วิธีใช้ และงบที่เหมาะกับหมายของตัวเอง</p>
          <div className="contact-grid">
            <a href={`tel:${site.phone}`}><Icon name="phone" /><span><small>โทรคุยกับร้าน</small>{site.phone}</span></a>
            <a href="#top"><Icon name="pin" /><span><small>ที่อยู่บริษัท</small>อุดรธานี</span></a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="page-width footer-inner">
          <div>
            <strong>BETTOKPLA</strong>
            <span>อุปกรณ์ตกปลาและเครื่องมือประมง</span>
          </div>
          <div className="footer-address">{site.address}</div>
          <div className="footer-copy">© 2026 BETTOKPLA Co., Ltd.</div>
        </div>
      </footer>

      <ProductDialog product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </main>
  );
}
