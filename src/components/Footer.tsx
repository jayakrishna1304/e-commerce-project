function Footer() {
  return (
    <footer className="pt-5 pb-3">

      <div className="container">

        <div className="row">

          <div className="col-md-4 mb-4">
            <h4 className="footer-title">
              TechStore
            </h4>

            <p>
              Your one-stop destination
              for premium electronics.
            </p>

            <div className="social-icons">
              <i className="bi bi-facebook"></i>
              <i className="bi bi-instagram"></i>
              <i className="bi bi-twitter-x"></i>
              <i className="bi bi-youtube"></i>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <h4 className="footer-title">
              Quick Links
            </h4>

            <a
              href="#"
              className="footer-link"
            >
              Home
            </a>

            <a
              href="#"
              className="footer-link"
            >
              Products
            </a>

            <a
              href="#"
              className="footer-link"
            >
              Contact
            </a>

            <a
              href="#"
              className="footer-link"
            >
              Profile
            </a>
          </div>

          <div className="col-md-4 mb-4">
            <h4 className="footer-title">
              Contact
            </h4>

            <p>
              📧 support@techstore.com
            </p>

            <p>
              📞 +91 9876543210
            </p>

            <p>
              📍 Hyderabad, India
            </p>
          </div>

        </div>

        <div className="footer-bottom text-center">
          © 2026 TechStore. All Rights Reserved.
        </div>

      </div>

    </footer>
  );
}

export default Footer;