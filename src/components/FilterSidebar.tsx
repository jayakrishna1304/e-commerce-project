interface Props {
  category: string;
  setCategory: Function;
  rating: number;
  setRating: Function;
  sort: string;
  setSort: Function;
}

function FilterSidebar({
  category,
  setCategory,
  rating,
  setRating,
  sort,
  setSort,
}: Props) {
  return (
    <div className="card p-4">

      <h5>Category</h5>

      <select
        className="form-select mb-3"
        value={category}
        onChange={(e) =>
          setCategory(e.target.value)
        }
      >
        <option value="">
          All
        </option>

        <option value="Mobiles">
          Mobiles
        </option>

        <option value="Laptops">
          Laptops
        </option>

        <option value="Gaming">
          Gaming
        </option>

        <option value="Headphones">
          Headphones
        </option>
      </select>

      <h5>Rating</h5>

      <select
        className="form-select mb-3"
        value={rating}
        onChange={(e) =>
          setRating(
            Number(
              e.target.value
            )
          )
        }
      >
        <option value="0">
          All
        </option>

        <option value="4">
          4★ & above
        </option>

        <option value="4.5">
          4.5★ & above
        </option>
      </select>

      <h5>Sort</h5>

      <select
        className="form-select"
        value={sort}
        onChange={(e) =>
          setSort(e.target.value)
        }
      >
        <option value="">
          Default
        </option>

        <option value="low">
          Price Low To High
        </option>

        <option value="high">
          Price High To Low
        </option>
      </select>

    </div>
  );
}

export default FilterSidebar;