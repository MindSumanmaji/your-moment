import React, { useContext } from 'react'
import { ViewContext } from '../../context/NavContext'
import LegalPageLayout from './LegalPageLayout'

export default function TermsOfService() {
  const [, navigateTo] = useContext(ViewContext)
  const sections = [
    { id: 'section-1', title: '1. Acceptance of Terms' },
    { id: 'section-2', title: '2. Description of Service' },
    { id: 'section-3', title: '3. User Accounts & Registration' },
    { id: 'section-4', title: '4. Wishbits (Virtual Currency)' },
    { id: 'section-5', title: '5. User Content & Templates' },
    { id: 'section-6', title: '6. Acceptable Use Policy' },
    { id: 'section-7', title: '7. Intellectual Property' },
    { id: 'section-8', title: '8. Limitation of Liability' },
    { id: 'section-9', title: '9. Termination' },
    { id: 'section-10', title: '10. Governing Law & Jurisdiction' },
    { id: 'section-11', title: '11. Contact Information' }
  ]

  return (
    <LegalPageLayout
      title="Terms of Service"
      lastUpdated="July 25, 2026"
      intro="Please read these terms carefully before using Moment Crafter. By accessing or using our service, you agree to be bound by these Terms."
      sections={sections}
    >
      <section id="section-1" className="legal-section">
        <h2 className="legal-section-title">1. Acceptance of Terms</h2>
        <p className="legal-text">
          By accessing and using Moment Crafter ("Platform", "Service", "we", "us"), operated by Moment Crafter, you accept and agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, you may not use the Service.
        </p>
      </section>

      <section id="section-2" className="legal-section">
        <h2 className="legal-section-title">2. Description of Service</h2>
        <p className="legal-text">Moment Crafter is an online platform that allows users to:</p>
        <ul className="legal-list">
          <li>Browse and preview pre-designed digital templates for various occasions.</li>
          <li>Customize templates with personal messages, names, and photographs.</li>
          <li>Generate a unique, shareable link for each customized template.</li>
          <li>Share the link with intended recipients.</li>
        </ul>
        <p className="legal-text">
          The Platform offers both free and premium templates. Premium templates require the use of "Wishbits" as defined in Section 4.
        </p>
      </section>

      <section id="section-3" className="legal-section">
        <h2 className="legal-section-title">3. User Accounts & Registration</h2>
        <p className="legal-text">
          To access certain features, including purchasing Wishbits and unlocking premium templates, you must create an account.
        </p>
        <ul className="legal-list">
          <li>You agree to provide accurate, current, and complete information during registration.</li>
          <li>You are responsible for maintaining the confidentiality of your account credentials.</li>
          <li>You agree to notify us immediately of any unauthorized use of your account.</li>
          <li>We reserve the right to suspend or terminate accounts that violate these Terms.</li>
        </ul>
      </section>

      <section id="section-4" className="legal-section">
        <h2 className="legal-section-title">4. Wishbits (Virtual Currency)</h2>
        <div className="legal-info-box">
          <span><strong>Important:</strong> Wishbits are the virtual currency used exclusively on our platform to unlock premium templates. They are not legal tender.</span>
        </div>
        
        <h3 className="legal-section-subtitle">4.1 Definition & Purchase</h3>
        <p className="legal-text">
          "Wishbits" are a virtual currency within the Moment Crafter platform that can be purchased using real money through our authorized payment gateway(s). Pricing and Wishbit packages are displayed on the purchase page.
        </p>
 
        <h3 className="legal-section-subtitle">4.2 Usage & Expiry</h3>
        <p className="legal-text">
          Wishbits may be used exclusively to unlock premium templates on the Platform. Wishbits have no monetary value outside the Platform and cannot be exchanged for cash, transferred to other users, or used on any third-party service. <strong>Wishbits do not expire.</strong>
        </p>
 
        <h3 className="legal-section-subtitle">4.3 Refunds on Wishbits</h3>
        <p className="legal-text">
          Once purchased, Wishbits are strictly non-refundable except under the limited technical payment failure circumstances described in our <a href="/refund" onClick={(e) => { e.preventDefault(); navigateTo('refund') }}>Refund Policy</a>.
        </p>
      </section>

      <section id="section-5" className="legal-section">
        <h2 className="legal-section-title">5. User Content & Templates</h2>
        <p className="legal-text">
          When you upload photos, text, or other materials ("User Content") to customize a template:
        </p>
        <ul className="legal-list">
          <li>You retain all ownership rights to your User Content.</li>
          <li>You grant us a non-exclusive license to host, display, and share the customized template containing your User Content for the purpose of operating the Service.</li>
          <li>You are solely responsible for ensuring you have the right to use and upload any User Content.</li>
          <li>We do not claim ownership over the templates themselves; the structural design and layout remain the intellectual property of Moment Crafter.</li>
        </ul>
      </section>

      <section id="section-6" className="legal-section">
        <h2 className="legal-section-title">6. Acceptable Use Policy</h2>
        <p className="legal-text">You agree not to use the Service to:</p>
        <ul className="legal-list">
          <li>Upload or share content that is illegal, harmful, threatening, abusive, defamatory, obscene, or otherwise objectionable.</li>
          <li>Upload content that infringes on the intellectual property rights or privacy rights of others.</li>
          <li>Attempt to gain unauthorized access to the Service, other users' accounts, or computer systems.</li>
          <li>Interfere with or disrupt the operation of the Service.</li>
          <li>Use the Service for any commercial purpose without our express written consent.</li>
        </ul>
      </section>

      <section id="section-7" className="legal-section">
        <h2 className="legal-section-title">7. Intellectual Property</h2>
        <p className="legal-text">
          The Service and its original content, features, and functionality (excluding User Content), including all template designs, UI/UX elements, graphics, and code, are and will remain the exclusive property of Moment Crafter and its licensors. The Service is protected by copyright, trademark, and other laws.
        </p>
      </section>

      <section id="section-8" className="legal-section">
        <h2 className="legal-section-title">8. Limitation of Liability</h2>
        <p className="legal-text">
          In no event shall Moment Crafter, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from:
        </p>
        <ul className="legal-list">
          <li>Your access to or use of or inability to access or use the Service.</li>
          <li>Any conduct or content of any third party on the Service.</li>
          <li>Any content obtained from the Service.</li>
          <li>Unauthorized access, use or alteration of your transmissions or content.</li>
        </ul>
      </section>

      <section id="section-9" className="legal-section">
        <h2 className="legal-section-title">9. Termination</h2>
        <p className="legal-text">
          We may terminate or suspend your account and bar access to the Service immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever and without limitation, including but not limited to a breach of the Terms.
        </p>
        <p className="legal-text">
          Upon termination, your right to use the Service will immediately cease. If you wish to terminate your account, you may simply discontinue using the Service.
        </p>
      </section>

      <section id="section-10" className="legal-section">
        <h2 className="legal-section-title">10. Governing Law & Jurisdiction</h2>
        <p className="legal-text">
          These Terms shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law provisions.
        </p>
        <p className="legal-text">
          Any disputes arising out of or in connection with these Terms shall be subject to the exclusive jurisdiction of the competent courts in India. Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights.
        </p>
      </section>

      <section id="section-11" className="legal-section">
        <h2 className="legal-section-title">11. Contact Information</h2>
        <p className="legal-text">
          If you have any questions about these Terms, please contact us at:
        </p>
        <p className="legal-text">
          <strong>Email:</strong> <a href="mailto:momentcrafterofficial@gmail.com">momentcrafterofficial@gmail.com</a>
        </p>
      </section>
    </LegalPageLayout>
  )
}
