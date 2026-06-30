import CategoryCard from "./CategoryCard";

const categories = [
  {
    id: 1,
    name: "Mobiles",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
  },
  {
    id: 2,
    name: "Laptops",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
  },
  {
    id: 3,
    name: "Watches",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
  },
  {
    id: 4,
    name: "Headphones",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
  }
];

function CategorySection() {
  return (
    <>
      <h2 className="mb-4">
        Shop By Category
      </h2>

      <div className="row">

        {categories.map((item) => (
          <div
            className="col-lg-3 col-md-6 mb-4"
            key={item.id}
          >
            <CategoryCard
              category={item}
            />
          </div>
        ))}

      </div>
    </>
  );
}

export default CategorySection;