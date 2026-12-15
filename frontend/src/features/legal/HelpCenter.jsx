import React, { useState, useContext, useEffect } from 'react'
import { ViewContext } from '../../context/NavContext'
import '../../styles/legal.css'
import Footer from '../../layout/Footer'

export default function HelpCenter() {
  const [, navigateTo] = useContext(ViewContext)
  const [searchQuery, setSearchQuery] = useState('')
  const [openFaqId, setOpenFaqId] = useState(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    document.body.classList.add('view-legal')
    return () => document.body.classList.remove('view-legal')
  }, [])

  const faqs = [
    {
      id: 'faq-1',
      category: 'getting-started',
      question: 'How do I create a Moment?',
      answer: 'Browse our template gallery, select a design you like, and click "Try it out". You can then customize the text and upload your own photos. Once you are happy with the preview, you can unlock and share it.'
    },
    {
      id: 'faq-2',
      category: 'getting-started',
      question: 'Is Moment Crafter free?',
      answer: 'Yes! We offer many beautiful templates completely free of charge. We also have premium templates that can be unlocked using Wishbits.'
    },
    {
      id: 'faq-3',
      category: 'payments',
      question: 'How do I buy Wishbits?',
      answer: 'Log in to your account, click on your profile icon in the top right, and select "Wishbits". Choose a Wishbit package and complete the payment using UPI, Credit/Debit Card, or Net Banking.'
    },
    {
      id: 'faq-4',
      category: 'payments',
      question: 'Do my Wishbits expire?',
      answer: 'No, Wishbits do not expire. They will remain in your account until you use them to unlock premium templates.'
    },
    {
      id: 'faq-5',
      category: 'payments',
      question: 'Can I get a refund for my Wishbits?',
      answer: 'All Wishbit purchases are final and non-refundable. We only process refunds or corrections for duplicate charges or failed transaction deductions. Please refer to our Refund Policy for full details.'
    },
    {
      id: 'faq-6',
      category: 'sharing',
      question: 'How do I share a Moment?',
      answer: 'After customizing and unlocking a template, you will get a unique shareable link. Simply copy this link and send it via WhatsApp, Instagram, or any other messaging app.'
    },
    {
      id: 'faq-7',
      category: 'sharing',
      question: 'Does the recipient need an account to view it?',
      answer: 'No! The recipient simply clicks the link you send them, and they can view the animated moment directly in their browser without signing up.'
    },
    {
      id: 'faq-8',
      category: 'editing',
      question: 'Can I edit a Moment after sharing it?',
      answer: 'Yes, you can edit your created moments from the "My Moments" dashboard. Changes will automatically reflect on the shared link.'
    }
  ]

  const filteredFaqs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const toggleFaq = (id) => {
    setOpenFaqId(openFaqId === id ? null : id)
  }

  const handleBack = () => {
    navigateTo('landing')
  }

  return (
    <div className="legal-page">
      <div className="legal-container" style={{ display: 'block', maxWidth: '800px' }}>
        <header className="help-header">
          <h1 className="legal-title" style={{ textAlign: 'center', fontSize: '40px' }}>How can we help?</h1>
          <div className="search-container">
            <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <input 
              type="text" 
              placeholder="Search for answers (e.g., refunds, Wishbits, sharing...)" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </header>

        <div className="hc-faq-section">
          {searchQuery && filteredFaqs.length === 0 ? (
            <div className="no-results">
              No results found for "{searchQuery}". Please try a different search or contact support.
            </div>
          ) : (
            <div className="hc-faq-list">
              {filteredFaqs.map(faq => (
                <div key={faq.id} className={`hc-faq-item ${openFaqId === faq.id ? 'open' : ''}`}>
                  <button className="hc-faq-question" onClick={() => toggleFaq(faq.id)}>
                    {faq.question}
                    <svg className="hc-faq-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                  </button>
                  <div className="hc-faq-answer-wrapper">
                    <div className="hc-faq-answer">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="help-footer">
          <h3>Still need help?</h3>
          <p>We're here for you. Get in touch with our support team.</p>
          <button className="contact-support-btn" onClick={() => navigateTo('contact')}>
            Contact Support
          </button>
        </div>
      </div>

      <Footer />

      <style jsx>{`
        .help-header {
          padding: 60px 0 40px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .search-container {
          position: relative;
          width: 100%;
          max-width: 600px;
          margin-top: 32px;
        }

        .search-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          width: 20px;
          height: 20px;
          color: #888;
        }

        .search-input {
          width: 100%;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 16px 16px 16px 48px;
          font-size: 16px;
          color: #eee;
          transition: all 0.2s;
        }

        .search-input:focus {
          outline: none;
          background: rgba(0, 0, 0, 0.4);
          border-color: #ec4899;
          box-shadow: 0 0 0 4px rgba(236, 72, 153, 0.1);
        }

        .hc-faq-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .hc-faq-item {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 12px;
          overflow: hidden;
          transition: all 0.2s;
        }

        .hc-faq-item:hover {
          border-color: rgba(255, 255, 255, 0.1);
        }

        .hc-faq-item.open {
          border-color: rgba(236, 72, 153, 0.3);
          background: rgba(255, 255, 255, 0.03);
        }

        .hc-faq-question {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px 24px;
          background: none;
          border: none;
          color: #eee;
          font-size: 16px;
          font-weight: 500;
          text-align: left;
          cursor: pointer;
        }

        .hc-faq-icon {
          width: 20px;
          height: 20px;
          color: #888;
          transition: transform 0.3s ease;
        }

        .hc-faq-item.open .hc-faq-icon {
          transform: rotate(180deg);
          color: #ec4899;
        }

        .hc-faq-answer-wrapper {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows 0.3s ease;
        }

        .hc-faq-item.open .hc-faq-answer-wrapper {
          grid-template-rows: 1fr;
        }

        .hc-faq-answer {
          overflow: hidden;
          padding: 0 24px;
          color: #999;
          font-size: 15px;
          line-height: 1.6;
        }

        .hc-faq-item.open .hc-faq-answer {
          padding: 0 24px 24px;
        }

        .no-results {
          text-align: center;
          padding: 40px;
          color: #888;
          background: rgba(255, 255, 255, 0.02);
          border-radius: 12px;
          border: 1px dashed rgba(255, 255, 255, 0.1);
        }

        .help-footer {
          margin-top: 60px;
          padding-top: 40px;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          text-align: center;
        }

        .help-footer h3 {
          font-size: 20px;
          color: #eee;
          margin: 0 0 8px;
        }

        .help-footer p {
          color: #888;
          margin: 0 0 24px;
        }

        .contact-support-btn {
          background: rgba(255, 255, 255, 0.05);
          color: #eee;
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 12px 24px;
          border-radius: 8px;
          font-size: 15px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }

        .contact-support-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </div>
  )
}
