import { useState } from "react";

const Contact = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `${email}\n${firstName}\n${lastName}`;
    alert(message);
  };
  return (
    <section className="contact-section">
      <h2>Contact Us</h2>
      <div>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="firstName">
              First Name
              <br />
              <input
                type="text"
                id="firstName"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </label>
          </div>
          <div>
            <label htmlFor="lastName">
              Last Name <br />
              <input
                type="text"
                id="lastName"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </label>
          </div>
          <div>
            <label htmlFor="email">
              {" "}
              Email <br />
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
          </div>
          <button type="submit">Submit</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
