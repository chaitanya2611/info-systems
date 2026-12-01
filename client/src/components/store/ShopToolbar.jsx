import { Search, SlidersHorizontal } from "lucide-react";

export default function ShopToolbar({ query, setQuery, sort, setSort, categories, category, setCategory }) {
  return (
    <>
      <div className="shop-toolbar">
        <label className="search-box">
          <Search size={18} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" />
        </label>
        <label className="sort-box">
          <SlidersHorizontal size={18} />
          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="default">Default</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
          </select>
        </label>
      </div>
      <div className="filters">
        {categories.map((item) => <button key={item} className={`filter-btn ${category === item ? "active" : ""}`} onClick={() => setCategory(item)}>{item}</button>)}
      </div>
    </>
  );
}
