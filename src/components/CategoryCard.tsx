interface Props {
  category: {
    id: number;
    name: string;
    image: string;
  };
}

function CategoryCard({
  category,
}: Props) {
  return (
    <div className="card shadow h-100 border-0 category-card">

      <img
        src={category.image}
        className="card-img-top"
        height="200"
      />

      <div className="card-body text-center">
        <h5>{category.name}</h5>
      </div>

    </div>
  );
}

export default CategoryCard;