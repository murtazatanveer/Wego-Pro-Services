// src/components/ContactForm.jsx
import { useState } from "react";
import { firestore } from "../Backend/firebase-config";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Save to Firestore "Requests" collection
      const docRef = await addDoc(collection(firestore, "Requests"), {
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        date: formData.date || new Date().toISOString().split("T")[0],
        message: formData.message,
        createdAt: serverTimestamp(),
        createdAtDate: new Date().toISOString().split("T")[0],
      });

      console.log("Document written with ID: ", docRef.id);
      setSubmitted(true);

      // Clear form
      setFormData({ name: "", phone: "", email: "", date: "", message: "" });

      // Hide success message after 4.5 seconds
      setTimeout(() => setSubmitted(false), 4500);
    } catch (err) {
      console.error("Error adding document: ", err);
      setError("Failed to submit. Please try again.");
      setTimeout(() => setError(""), 4500);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reveal">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
        Contact Us
      </h2>
      <div className="w-16 h-1 bg-blue-600 mb-6 rounded-full"></div>

      {submitted && (
        <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-lg text-center animate-fade-in-up">
          Thank you for contacting ABC Security Services. We will review your
          request and respond as soon as possible.
        </div>
      )}

      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-center animate-fade-in-up">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            disabled={loading}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          />
        </div>

        <div>
          <input
            type="tel"
            name="phone"
            placeholder="Your Phone"
            value={formData.phone}
            onChange={handleChange}
            required
            disabled={loading}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            disabled={loading}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          />
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            disabled={loading}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          />
        </div>

        <div>
          <textarea
            name="message"
            placeholder="Your Message"
            rows="4"
            value={formData.message}
            onChange={handleChange}
            required
            disabled={loading}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none disabled:opacity-50 disabled:cursor-not-allowed"
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md uppercase tracking-wider disabled:opacity-50 disabled:transform-none disabled:cursor-not-allowed"
        >
          {loading ? "SENDING..." : "SEND MESSAGE"}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
