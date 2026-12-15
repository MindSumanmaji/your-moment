import React, { useState } from 'react'
import { useContext, useEffect } from 'react'
import { ViewContext } from '../../context/NavContext'
import '../../styles/legal.css'
import Footer from '../../layout/Footer'

export default function ContactUs() {
  const [, navigateTo] = useContext(ViewContext)
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState({ type: '', msg: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
    document.body.classList.add('view-legal')
    return () => document.body.classList.remove('view-legal')
  }, [])

  const handleBack = () => {
    navigateTo('landing')
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setStatus({ type: '', msg: '' })
    
    // Simulate API call for now (can hook up to backend later)
    setTimeout(() => {
      setIsSubmitting(false)
      setStatus({ type: 'success', msg: 'Message sent successfully! We will get back to you within 24-48 hours.' })
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 1500)
  }
  return (
    <div className="legal-page">
      <div className="legal-container" style={{ display: 'block', maxWidth: '1000px' }}>
        <nav className="legal-breadcrumb">
          <a href="#" onClick={(e) => { e.preventDefault(); handleBack() }}>Home</a>
          <span className="legal-breadcrumb-sep">›</span>
          <span className="legal-breadcrumb-current">Contact Us</span>
        </nav>

        <header className="legal-header" style={{ marginBottom: '32px' }}>
          <h1 className="legal-title">Contact Us</h1>
          <p className="legal-intro">We'd love to hear from you. Please fill out the form below or reach out via email.</p>
        </header>

        <div className="contact-grid">
          {/* Form Side */}
          <div className="contact-form-side">
            <div className="contact-card">
              <h2 className="contact-card-title">Send a Message</h2>
              {status.msg && (
                <div className={`contact-status ${status.type}`}>
                  {status.msg}
                </div>
              )}
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                  >
                    <option value="" disabled>Select a topic</option>
                    <option value="general">General Inquiry</option>
                    <option value="payment">Payment/Wishbit Issue</option>
                    <option value="refund">Refund Request</option>
                    <option value="technical">Technical Support</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can we help you?"
                  ></textarea>
                </div>

                <button type="submit" className="contact-submit-btn" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>

          {/* Info Side */}
          <div className="contact-info-side">
            <div className="info-block">
              <div className="info-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              </div>
              <div className="info-content">
                <h3>Email Support</h3>
                <p><a href="mailto:momentcrafterofficial@gmail.com">momentcrafterofficial@gmail.com</a></p>
              </div>
            </div>

            <div className="info-block">
              <div className="info-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              </div>
              <div className="info-content">
                <h3>Response Time</h3>
                <p>We typically respond within 24-48 hours during business days.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />

      <style jsx>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 40px;
          align-items: start;
        }

        .contact-card {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 12px;
          padding: 32px;
        }

        .contact-card-title {
          font-size: 20px;
          font-weight: 600;
          color: #eee;
          margin: 0 0 24px;
        }

        .contact-status {
          padding: 12px 16px;
          border-radius: 8px;
          margin-bottom: 24px;
          font-size: 14px;
          line-height: 1.5;
        }

        .contact-status.success {
          background: rgba(16, 185, 129, 0.1);
          color: #10b981;
          border: 1px solid rgba(16, 185, 129, 0.2);
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-group label {
          display: block;
          font-size: 13px;
          font-weight: 500;
          color: #aaa;
          margin-bottom: 8px;
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
          width: 100%;
          background: rgba(0, 0, 0, 0.2);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          padding: 12px 16px;
          color: #eee;
          font-family: inherit;
          font-size: 15px;
          transition: all 0.2s;
        }

        .form-group select {
          appearance: none;
          background-image: url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23999999%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E");
          background-repeat: no-repeat;
          background-position: right 16px top 50%;
          background-size: 10px auto;
        }

        .form-group select option {
          color: #eee;
          background-color: #1a1a1a;
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #ec4899;
          background: rgba(0, 0, 0, 0.4);
        }

        .contact-submit-btn {
          width: 100%;
          background: #ec4899;
          color: white;
          border: none;
          border-radius: 8px;
          padding: 14px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .contact-submit-btn:hover:not(:disabled) {
          background: #db2777;
        }

        .contact-submit-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .info-block {
          display: flex;
          gap: 16px;
          margin-bottom: 32px;
        }

        .info-icon {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: rgba(236, 72, 153, 0.1);
          color: #ec4899;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .info-icon svg {
          width: 24px;
          height: 24px;
        }

        .info-content h3 {
          font-size: 15px;
          font-weight: 600;
          color: #ddd;
          margin: 0 0 4px;
        }

        .info-content p {
          font-size: 14px;
          color: #888;
          line-height: 1.5;
          margin: 0;
        }

        .info-content a {
          color: #ec4899;
          text-decoration: none;
          transition: color 0.2s;
        }

        .info-content a:hover {
          color: #db2777;
          text-decoration: underline;
        }

        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr;
          }
          .contact-info-side {
            order: -1;
            display: grid;
            grid-template-columns: 1fr;
            gap: 0;
          }
        }
      `}</style>
    </div>
  )
}
