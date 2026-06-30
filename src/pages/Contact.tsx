import { useRef } from "react";

function Contact() {
  const nameRef =
    useRef<HTMLInputElement>(null);

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    alert("Message Sent");

    nameRef.current?.focus();
  };

  return (
    <div className="container py-5">
      <h1>Contact Us</h1>

      <form
        className="card p-4"
        onSubmit={handleSubmit}
      >
        <input
          ref={nameRef}
          type="text"
          className="form-control mb-3"
          placeholder="Name"
        />

        <input
          type="email"
          className="form-control mb-3"
          placeholder="Email"
        />

        <textarea
          className="form-control mb-3"
          rows={5}
          placeholder="Message"
        ></textarea>

        <button className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
}

export default Contact;