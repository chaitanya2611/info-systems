import { useMemo, useState } from "react";
import OfferCarousel from "../components/store/OfferCarousel.jsx";
import ProductCard from "../components/store/ProductCard.jsx";
import ShopToolbar from "../components/store/ShopToolbar.jsx";

function sortProducts(products, sort) {
  return [...products].sort((a, b) => {
    if (sort === "price-low") return a.price - b.price;
    if (sort === "price-high") return b.price - a.price;
    return 0;
  });
}

function groupIntoShelves(products) {
  const shelves = new Map();
  products.forEach((product) => {
    const shelfName = product.category || "Featured";
    shelves.set(shelfName, [...(shelves.get(shelfName) || []), product]);
  });
  return Array.from(shelves, ([name, items]) => ({ name, items }));
}

export default function StorePage({ products, carouselSlides, categories, category, setCategory, addToCart }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("default");

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const matches = products.filter((product) => {
      const inCategory = category === "All" || product.category === category;
      const inSearch = !normalizedQuery || [product.name, product.category, product.description].join(" ").toLowerCase().includes(normalizedQuery);
      return inCategory && inSearch;
    });
    return sortProducts(matches, sort);
  }, [category, products, query, sort]);

  const productShelves = useMemo(() => groupIntoShelves(filteredProducts), [filteredProducts]);

  return (
    <>
      <OfferCarousel slides={carouselSlides} />

      <section className="content-section" id="products">
        <ShopToolbar query={query} setQuery={setQuery} sort={sort} setSort={setSort} categories={categories} category={category} setCategory={setCategory} />
        <div className="product-shelves">
          {productShelves.length ? productShelves.map((shelf) => (
            <section className="category-shelf" key={shelf.name}>
              <div className="shelf-heading">
                <h3>{shelf.name}</h3>
              </div>
              <div className="shelf-row">
                {shelf.items.map((product) => <ProductCard key={product._id} product={product} addToCart={addToCart} />)}
              </div>
            </section>
          )) : <div className="empty-state product-empty">No matching products. Try a different search or category.</div>}
        </div>
      </section>
    </>
  );
}
