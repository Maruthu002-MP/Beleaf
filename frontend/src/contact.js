import { useState } from "react";
import axios from "axios";
import "./App.css";

import round from './assets/round.png'
import cone from './assets/cone.png'

const BACKEND_URL= import.meta.env.MODE === "development" ? "http://localhost:5000" : ""

export default function IconicsLanding() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${BACKEND_URL}/api/contact`, formData);
      alert(res.data.message);
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      console.log(err);
      alert("Something went wrong!");
    }
  }

  return (
    <div className="page">

      
      <section className="contact">
        <div className="contact-3d left">
          <img src={round}/>
        </div>
        <div className="contact-3d right">
          <img src={cone}/>
        </div>

        <div className="contact-box">
          <span className="tag center">GET IN TOUCH</span>
          <h2>Ask anything from anywhere!</h2>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="row">
              <div className="field">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="E.g. Jhon"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field">
                <label>Email address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="info@"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="field full">
              <label>Message</label>
              <textarea
                name="message"
                placeholder="Let us know"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button className="submit-btn" type="submit">
              SUBMIT
            </button>
          </form>
        </div>
      </section>

    </div>
  );
}
