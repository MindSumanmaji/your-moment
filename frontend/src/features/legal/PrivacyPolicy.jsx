import React from 'react'
import LegalPageLayout from './LegalPageLayout'

export default function PrivacyPolicy() {
  const sections = [
    { id: 'section-1', title: '1. Information We Collect' },
    { id: 'section-2', title: '2. How We Use Your Information' },
    { id: 'section-3', title: '3. Data Storage & Security' },
    { id: 'section-4', title: '4. Third-Party Services' },
    { id: 'section-5', title: '5. Cookies & Local Storage' },
    { id: 'section-6', title: '6. Your Rights & Choices' },
    { id: 'section-7', title: '7. Children\'s Privacy' },
    { id: 'section-8', title: '8. Changes to This Policy' },
    { id: 'section-9', title: '9. Contact Information' }
  ]

  return (
    <LegalPageLayout
      title="Privacy Policy"
      lastUpdated="July 25, 2026"
      intro="Welcome to Moment Crafter. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our service. Please read this privacy policy carefully."
      sections={sections}
    >
      <section id="section-1" className="legal-section">
        <h2 className="legal-section-title">1. Information We Collect</h2>
        <p className="legal-text">We collect information about you in a variety of ways when you interact with our Platform. The information we may collect includes:</p>
        
        <h3 className="legal-section-subtitle">A. Personal Data</h3>
        <p className="legal-text">When you register an account, we collect personal information such as:</p>
        <ul className="legal-list">
          <li><strong>Identity Data:</strong> Name, email address, and profile photo (collected when you sign up via Google or Email).</li>
          <li><strong>Account Data:</strong> Encrypted authentication tokens managed via Firebase Authentication.</li>
        </ul>

        <h3 className="legal-section-subtitle">B. Template & Content Data</h3>
        <p className="legal-text">When you use our services to create a digital memory, we collect:</p>
        <ul className="legal-list">
          <li><strong>User Content:</strong> Text messages, names, dates, and photographs you upload to customize templates.</li>
          <li><strong>Template Usage:</strong> Data regarding which templates you select, preview, or unlock.</li>
        </ul>

        <h3 className="legal-section-subtitle">C. Transaction Data</h3>
        <p className="legal-text">When you purchase Wishbits, our payment gateway processes the transaction. We collect:</p>
        <ul className="legal-list">
          <li>Purchase history, order IDs, and Wishbit balances.</li>
          <li><em>Note: We do not store your full credit card number or UPI PIN. Payment processing is handled securely by our authorized payment gateway partners.</em></li>
        </ul>

        <h3 className="legal-section-subtitle">D. Device & Usage Data</h3>
        <p className="legal-text">We automatically collect information when you access the Platform, including:</p>
        <ul className="legal-list">
          <li>IP address, browser type, operating system.</li>
          <li>Pages viewed, clickstream data, and time spent on the Platform.</li>
        </ul>
      </section>

      <section id="section-2" className="legal-section">
        <h2 className="legal-section-title">2. How We Use Your Information</h2>
        <div className="legal-info-box">
          <span><strong>In short:</strong> We process your information to provide, improve, and administer our Services, communicate with you, for security and fraud prevention, and to comply with law.</span>
        </div>
        <p className="legal-text">We may use the information collected about you to:</p>
        <ul className="legal-list">
          <li>Create and manage your account.</li>
          <li>Provide, operate, and maintain our Platform.</li>
          <li>Process transactions and manage your Wishbit balance.</li>
          <li>Generate and host unique shareable links for your customized templates.</li>
          <li>Send administrative information, such as updates to our terms or policies.</li>
          <li>Respond to customer service requests and provide support.</li>
          <li>Monitor and analyze usage and trends to improve user experience.</li>
        </ul>
      </section>

      <section id="section-3" className="legal-section">
        <h2 className="legal-section-title">3. Data Storage & Security</h2>
        <p className="legal-text">
          We use administrative, technical, and physical security measures to help protect your personal information. Our database is hosted on secure cloud infrastructure provided by Google Firebase.
        </p>
        <p className="legal-text">
          While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse.
        </p>
      </section>

      <section id="section-4" className="legal-section">
        <h2 className="legal-section-title">4. Third-Party Services</h2>
        <p className="legal-text">We utilize the following third-party services to operate Moment Crafter. These providers have their own privacy policies addressing how they use your information:</p>
        <div className="legal-table-wrapper">
          <table className="legal-table">
            <thead>
              <tr>
                <th>Service</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Google Firebase Auth</strong></td>
                <td>User authentication and account management.</td>
              </tr>
              <tr>
                <td><strong>Google Cloud (Firestore/Storage)</strong></td>
                <td>Secure database and photo storage.</td>
              </tr>
              <tr>
                <td><strong>Payment Gateway</strong></td>
                <td>Processing Wishbit purchases securely.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="legal-text">We do not sell, trade, or rent your personal identification information to others.</p>
      </section>

      <section id="section-5" className="legal-section">
        <h2 className="legal-section-title">5. Cookies & Local Storage</h2>
        <p className="legal-text">
          We use cookies, local storage, and similar tracking technologies to track activity on our Platform and hold certain information. We use these technologies to maintain your session, remember your preferences, and track the items you have interacted with.
        </p>
        <p className="legal-text">
          You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our Service.
        </p>
      </section>

      <section id="section-6" className="legal-section">
        <h2 className="legal-section-title">6. Your Rights & Choices</h2>
        <p className="legal-text">Depending on your location, you may have the following rights regarding your personal data:</p>
        <ul className="legal-list">
          <li><strong>Access:</strong> Request a copy of the information we have about you.</li>
          <li><strong>Correction:</strong> Request that we correct any inaccurate information.</li>
          <li><strong>Deletion:</strong> Request that we delete your personal data or user account.</li>
        </ul>
        <p className="legal-text">To exercise these rights, please contact us at <a href="mailto:momentcrafterofficial@gmail.com">momentcrafterofficial@gmail.com</a>.</p>
      </section>

      <section id="section-7" className="legal-section">
        <h2 className="legal-section-title">7. Children's Privacy</h2>
        <p className="legal-text">
          Our Services are not intended for use by children under the age of 13 (or 18 in certain jurisdictions without parental consent). We do not knowingly collect personal identifiable information from children. If we become aware that we have collected personal data from a child without verification of parental consent, we take steps to remove that information from our servers.
        </p>
      </section>

      <section id="section-8" className="legal-section">
        <h2 className="legal-section-title">8. Changes to This Policy</h2>
        <p className="legal-text">
          We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date at the top of this Privacy Policy.
        </p>
        <p className="legal-text">
          You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
        </p>
      </section>

      <section id="section-9" className="legal-section">
        <h2 className="legal-section-title">9. Contact Information</h2>
        <p className="legal-text">
          If you have any questions, concerns, or requests regarding this Privacy Policy, your personal data, or our practices, please contact us:
        </p>
        <ul className="legal-list" style={{ listStyle: 'none', paddingLeft: '16px', borderLeft: '2px solid rgba(255,255,255,0.1)' }}>
          <li><strong>Email:</strong> <a href="mailto:momentcrafterofficial@gmail.com" style={{ color: '#ec4899', textDecoration: 'none' }}>momentcrafterofficial@gmail.com</a></li>
        </ul>
      </section>
    </LegalPageLayout>
  )
}
