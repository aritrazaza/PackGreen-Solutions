import { useMemo, useState } from "react";
import { PRODUCT_CATEGORIES } from "../assets/products";
import { Section } from "@astryxdesign/core/Section";
import { Button } from "@astryxdesign/core/Button";

const categoryLabel = (name) => name.replace(" Products", "");

const Products = ({ showAll = false }) => {
  const categories = useMemo(
    () => PRODUCT_CATEGORIES.map((c) => ({ ...c, label: categoryLabel(c.name) })),
    []
  );
  const [active, setActive] = useState("All");

  const visibleCategories =
    active === "All" ? categories : categories.filter((c) => c.label === active);

  const homeItems = categories.map((c) => ({
    name: c.label,
    image: c.items[0]?.image,
    count: c.items.length,
  }));

  const goToProducts = (e) => {
    e.preventDefault();
    window.history.pushState({}, "", "/products");
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  return (
    <Section id="products" variant="muted" padding={0}>
      <div className="pg-section-pad pg-section-muted">
        <div className="pg-container">
          <div className="pg-products-head">
            <div style={{ maxWidth: 720 }}>
              <p className="pg-eyebrow">Products</p>
              <h2 className="pg-h2">
                {showAll ? "Our product range" : "Packaging and products made from natural materials"}
              </h2>
              <p className="pg-lead">
                {showAll
                  ? "Browse our range across natural materials. If you need a specific size, quantity, or custom option, we can help."
                  : "From packaging to everyday essentials, we offer options made with bamboo, jute, paper, leaf, wood, and more."}
              </p>
            </div>
            {!showAll && (
              <Button label="View all products" variant="ghost" href="/products" onClick={goToProducts} />
            )}
          </div>

          {showAll && (
            <div className="pg-filter-row">
              {["All", ...categories.map((c) => c.label)].map((label) => (
                <Button
                  key={label}
                  label={label}
                  size="sm"
                  variant={active === label ? "primary" : "secondary"}
                  onClick={() => setActive(label)}
                />
              ))}
            </div>
          )}

          {!showAll ? (
            <div className="pg-grid-products">
              {homeItems.map((item) => (
                <a key={item.name} href="/products" onClick={goToProducts} className="pg-link-plain">
                  <div className="pg-photo-frame">
                    <img src={item.image} alt={item.name} loading="lazy" width="1200" height="900" className="pg-photo" />
                  </div>
                  <div className="pg-product-meta">
                    <div className="pg-product-row">
                      <h3 className="pg-product-name">{item.name}</h3>
                      <span className="pg-product-count">{item.count} items</span>
                    </div>
                    <p className="pg-product-sub">View products</p>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <div>
              {visibleCategories.map((category) => (
                <div key={category.slug} className="pg-category-block">
                  <div className="pg-category-head">
                    <h3 className="pg-category-title">{category.label}</h3>
                    <span className="pg-product-count">
                      {category.items.length} {category.items.length === 1 ? "item" : "items"}
                    </span>
                  </div>
                  <div className="pg-grid-items">
                    {category.items.map((product) => (
                      <article key={product.image}>
                        <div className="pg-photo-frame-sm">
                          <img src={product.image} alt={product.name} loading="lazy" width="800" height="800" className="pg-photo-square" />
                        </div>
                        <p className="pg-item-name">{product.name}</p>
                        <p className="pg-item-cat">{category.label}</p>
                      </article>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Section>
  );
};

export default Products;
