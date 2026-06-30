import HeroCarousel from "../components/HeroCarousel";
import CategorySection from "../components/CategorySection";
import ProductGrid from "../components/ProductGrid";
import Newsletter from "../components/Newsletter";

import { useSearch } from "../context/SearchContext";

function Home() {
  const { search } =
    useSearch();

  return (
    <>
      <HeroCarousel />

      <div className="container py-5">

        <CategorySection />

        <ProductGrid
          title="Trending Products"
          type="trending"
          search={search}
        />

        <ProductGrid
          title="Featured Products"
          type="featured"
          search={search}
        />

      </div>

      <Newsletter />
    </>
  );
}

export default Home;