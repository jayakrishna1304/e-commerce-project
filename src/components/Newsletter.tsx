import { useState } from "react";
import { toast } from "react-toastify";

function Newsletter() {
  const [email, setEmail] =
    useState("");

  const handleSubscribe =
    () => {
      if (!email.trim()) {
        toast.error(
          "Please enter email"
        );
        return;
      }

      toast.success(
        "Subscribed Successfully!"
      );

      setEmail("");
    };

  return (
    <section className="newsletter">
      <div className="container text-center">

        <h2 className="mb-3">
          Subscribe To Our Newsletter
        </h2>

        <p>
          Get latest deals and offers.
        </p>

        <div className="row justify-content-center">

          <div className="col-md-6">

            <input
              className="form-control mb-3"
              placeholder="Enter Email"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
            />

            <button
              className="btn btn-warning"
              onClick={
                handleSubscribe
              }
            >
              Subscribe
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Newsletter;