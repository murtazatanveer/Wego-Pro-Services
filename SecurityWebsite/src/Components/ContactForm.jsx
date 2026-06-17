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
      // 1. Save to Firestore "Requests" collection
      const docRef = await addDoc(collection(firestore, "Requests"), {
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        date: formData.date || new Date().toISOString().split("T")[0],
        message: formData.message,
        createdAt: serverTimestamp(),
        createdAtDate: new Date().toISOString().split("T")[0],
      });

      console.log("Firestore document written with ID: ", docRef.id);

      // 2. Send email via Netlify Function
      const emailResponse = await fetch("/.netlify/functions/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          date: formData.date,
          message: formData.message,
        }),
      });

      const emailData = await emailResponse.json();

      if (!emailResponse.ok) {
        console.warn(
          "Email sending failed (but Firestore saved):",
          emailData.message,
        );
        // We don't show error to user because Firestore already saved the data
      } else {
        console.log("Email sent successfully:", emailData.message);
      }

      // 3. Show success message
      setSubmitted(true);

      // 4. Clear form
      setFormData({ name: "", phone: "", email: "", date: "", message: "" });

      // 5. Hide success message after 4.5 seconds
      setTimeout(() => setSubmitted(false), 4500);
    } catch (err) {
      console.error("Error submitting form:", err);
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
          Thank you for contacting Wego Pro Services. We will review your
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
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md uppercase tracking-wider disabled:opacity-50 disabled:transform-none disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              <span>SENDING...</span>
            </>
          ) : (
            "SEND MESSAGE"
          )}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
