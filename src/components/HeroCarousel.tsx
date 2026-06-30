function HeroCarousel() {
  return (
    <div
      id="carouselExample"
      className="carousel slide"
      data-bs-ride="carousel"
    >
      <div className="carousel-inner">

        <div className="carousel-item active">
          <img
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
            className="d-block w-100"
            height="450"
          />

          <div className="carousel-caption">
            <h1>Summer Sale</h1>
            <p>Up To 70% OFF</p>
          </div>
        </div>

        <div className="carousel-item">
          <img
            src="https://images.unsplash.com/photo-1498049794561-7780e7231661"
            className="d-block w-100"
            height="450"
          />

          <div className="carousel-caption">
            <h1>New Electronics</h1>
            <p>Latest Gadgets</p>
          </div>
        </div>

      </div>

      <button
        className="carousel-control-prev"
        data-bs-target="#carouselExample"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button
        className="carousel-control-next"
        data-bs-target="#carouselExample"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  );
}

export default HeroCarousel;