import React from 'react'
import LegalPageLayout from './LegalPageLayout'

export default function RefundPolicy() {
  const sections = [
    { id: 'section-1', title: '1. Overview' },
    { id: 'section-2', title: '2. No Refunds on Wishbits' },
    { id: 'section-3', title: '3. Technical Issues and Failed Transactions' },
    { id: 'section-4', title: '4. Contact Information' }
  ]

  return (
    <LegalPageLayout
      title="Refund & Cancellation Policy"
      lastUpdated="July 25, 2026"
      intro="At Moment Crafter, we strive to provide you with the best experience. This policy outlines the conditions regarding payments, purchase finality, and refund exceptions."
      sections={sections}
    >
      <section id="section-1" className="legal-section">
        <h2 className="legal-section-title">1. Overview</h2>
        <p className="legal-text">
          Moment Crafter operates on a "freemium" model. Many templates are available for free. However, premium templates require the purchase and use of Wishbits (our virtual currency).
        </p>
      </section>

      <section id="section-2" className="legal-section">
        <h2 className="legal-section-title">2. No Refunds on Wishbits</h2>
        <div className="legal-info-box">
          <span><strong>Important Rule:</strong> All purchases of Wishbits are final. Once purchased, Wishbits are strictly non-refundable under any normal circumstances.</span>
        </div>
        <p className="legal-text">
          We do not offer refunds, exchanges, or credits for Wishbits for reasons including, but not limited to:
        </p>
        <ul className="legal-list">
          <li>Change of mind or deciding not to use the platform.</li>
          <li>Forgetting to use purchased Wishbits.</li>
          <li>Dissatisfaction with a template after it has been unlocked and customized (as templates can be previewed before unlocking).</li>
          <li>Issues arising from your own internet connectivity, device incompatibility, or unsupported browsers.</li>
          <li>Your account being suspended or terminated due to a violation of our Terms of Service.</li>
        </ul>
      </section>

      <section id="section-3" className="legal-section">
        <h2 className="legal-section-title">3. Technical Issues and Failed Transactions</h2>
        <p className="legal-text">
          We will only investigate and process refund requests in the event of payment processing errors:
        </p>
        <ul className="legal-list">
          <li><strong>Duplicate Payment:</strong> If you were charged more than once for the same Wishbit package due to a technical error on our end or the payment gateway, we will refund the duplicate charge.</li>
          <li><strong>Payment Failure with Deduction:</strong> If money was deducted from your bank account or card but the Wishbits were not credited to your Moment Crafter account within 24 hours, we will either credit the Wishbits or issue a refund upon request.</li>
        </ul>
        <p className="legal-text">
          To report a billing error or failed transaction, please contact us at <a href="mailto:momentcrafterofficial@gmail.com">momentcrafterofficial@gmail.com</a> with:
        </p>
        <ol className="legal-list" style={{ listStyleType: 'decimal' }}>
          <li>Your registered email address.</li>
          <li>The Transaction/Order ID.</li>
          <li>Proof of deduction (e.g., bank statement or SMS/email screenshot).</li>
        </ol>
      </section>

      <section id="section-4" className="legal-section">
        <h2 className="legal-section-title">4. Contact Information</h2>
        <p className="legal-text">If you have any questions or concerns regarding our Refund Policy, please reach out to us at:</p>
        <p className="legal-text">
          <strong>Email:</strong> <a href="mailto:momentcrafterofficial@gmail.com">momentcrafterofficial@gmail.com</a>
        </p>
      </section>
    </LegalPageLayout>
  )
}
