import React, { useState, useRef, useEffect } from "react";
import { FaEnvelope, FaMapMarkedAlt, FaPhone } from "react-icons/fa";
import { sendEmail } from "../services/emailServices"; // EmailJS service
import { saveToFirebase, getFooterContactInfo } from "../services/contactServices"; // Firebase service
import { useScrollReveal } from "../hooks/useScrollReveal";
import { analyticsService } from "../services/analyticsService";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [contactInfo, setContactInfo] = useState({
    email: "",
    phone: "",
    location: "",
    address: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMessage("");
    const btn = buttonRef.current;
    if (btn && !prefersReduce()) {
      btn.classList.add('ripple-active');
    }

    try {
      await saveToFirebase(formData);
      await sendEmail(formData);
      setSuccessMessage("Message sent successfully!");
      
      // Track contact submit event with email and parameters
      analyticsService.trackEvent(
        'contact_submit', 
        { name: formData.name }, 
        formData.email
      );

      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error(error);
      setSuccessMessage("Message saved, but email could not be sent.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadContactInfo = async () => {
      try {
        const info = await getFooterContactInfo();
        if (info) {
          setContactInfo({
            email: info.email || "",
            phone: info.phone || "",
            location: info.location || "",
            address: info.address || "",
          });
        }
      } catch (error) {
        console.error("Failed to load contact info:", error);
      }
    };

    loadContactInfo();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });

  const buttonRef = useRef<HTMLButtonElement | null>(null);

  function prefersReduce() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  return (
    <section id="contact" className="py-20 bg-slate-900 text-white" ref={ref}>
      <div className="container mx-auto px-6">
        <h2 className={`text-4xl md:text-4xl font-bold text-center mb-16 text-white reveal reveal-up ${isVisible ? 'is-visible' : ''}`}>Get in Touch</h2>
        <div className={`grid md:grid-cols-2 gap-12 max-w-6xl mx-auto reveal reveal-up ${isVisible ? 'is-visible' : ''}`} style={{ transitionDelay: '200ms' }}>
          <div>
            <h3 className="text-2xl font-bold mb-6 text-cyan-400">Contact Information</h3>
            <div className="space-y-6">
              <div className="flex items-start group">
                <FaEnvelope className="w-6 h-6 text-cyan-500 mt-1 mr-4 group-hover:scale-110 transition-transform" />
                <div>
                  <h4 className="font-medium mb-1 text-slate-200">Email</h4>
                  <p className="text-slate-400">
                    {contactInfo.email || 'contact@yourdomain.com'}
                  </p>
                </div>
              </div>
              <div className="flex items-start group">
                <FaPhone className="w-6 h-6 text-cyan-500 mt-1 mr-4 group-hover:scale-110 transition-transform" />
                <div>
                  <h4 className="font-medium mb-1 text-slate-200">Phone</h4>
                  <p className="text-slate-400">
                    {contactInfo.phone || '+1 (234) 567-8900'}
                  </p>
                </div>
              </div>
              <div className="flex items-start group">
                <FaMapMarkedAlt className="w-6 h-6 text-cyan-500 mt-1 mr-4 group-hover:scale-110 transition-transform" />
                <div>
                  <h4 className="font-medium mb-1 text-slate-200">Location</h4>
                  <p className="text-slate-400">
                    {contactInfo.location || 'San Francisco, CA'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-slate-300 mb-1"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all text-white outline-none"
                required
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-300 mb-1"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all text-white outline-none"
                required
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-slate-300 mb-1"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all text-white outline-none resize-none"
                required
              ></textarea>
            </div>
            <button
              ref={buttonRef}
              type="submit"
              className="w-full bg-cyan-500 text-white font-semibold py-3 px-6 rounded-lg hover:bg-cyan-600 transition-all hover:scale-[1.02] active:scale-95 shadow-lg shadow-cyan-500/20 disabled:opacity-70 disabled:hover:scale-100 flex justify-center items-center gap-2 relative overflow-hidden"
              disabled={loading}
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <span className="plane absolute -right-8 opacity-0">✈️</span>
                </>
              )}
            </button>
          </form>

          {successMessage && (
            <div className="mt-6 text-center text-green-500">{successMessage}</div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
