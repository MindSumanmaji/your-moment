import React from 'react'
import LegalPageLayout from './LegalPageLayout'

export default function CopyrightPage() {
  const sections = [
    { id: 'section-1', title: '1. Ownership of Content' },
    { id: 'section-2', title: '2. User-Generated Content' },
    { id: 'section-3', title: '3. Permitted Use' },
    { id: 'section-4', title: '4. Prohibited Use' },
    { id: 'section-5', title: '5. DMCA / Copyright Infringement Notice' },
    { id: 'section-6', title: '6. Repeat Infringers' }
  ]

  return (
    <LegalPageLayout
      title="Copyright Policy"
      lastUpdated="July 25, 2026"
      intro="This Copyright Policy explains the ownership of materials on Moment Crafter and our procedures for handling copyright infringement claims."
      sections={sections}
    >
      <section id="section-1" className="legal-section">
        <h2 className="legal-section-title">1. Ownership of Content</h2>
        <p className="legal-text">
          Except for User-Generated Content (as defined below), all content on the Moment Crafter platform, including but not limited to template designs, animations, graphics, user interfaces, visual interfaces, photographs, trademarks, logos, sounds, music, artwork, and computer code (collectively, "Moment Crafter Content"), is owned, controlled, or licensed by or to Moment Crafter.
        </p>
        <p className="legal-text">
          Our content is protected by copyright, trademark, trade dress, and various other intellectual property rights and unfair competition laws.
        </p>
      </section>

      <section id="section-2" className="legal-section">
        <h2 className="legal-section-title">2. User-Generated Content</h2>
        <p className="legal-text">
          "User-Generated Content" refers to the text, images, and other materials that you upload to the Platform to customize templates. 
        </p>
        <ul className="legal-list">
          <li>You retain all of your ownership rights in your User-Generated Content.</li>
          <li>By uploading content, you grant Moment Crafter a worldwide, non-exclusive, royalty-free license to use, reproduce, display, and distribute that content solely for the purpose of operating and providing our Service to you.</li>
          <li>You represent and warrant that you own or have the necessary licenses, rights, consents, and permissions to use and authorize us to use all intellectual property rights in your User-Generated Content.</li>
        </ul>
      </section>

      <section id="section-3" className="legal-section">
        <h2 className="legal-section-title">3. Permitted Use</h2>
        <p className="legal-text">
          We grant you a personal, non-exclusive, non-transferable, limited privilege to enter and use the Site and to generate shareable links for your customized templates. You may share these links with intended recipients for personal, non-commercial use.
        </p>
      </section>

      <section id="section-4" className="legal-section">
        <h2 className="legal-section-title">4. Prohibited Use</h2>
        <p className="legal-text">You agree not to:</p>
        <ul className="legal-list">
          <li>Copy, reproduce, republish, upload, post, publicly display, encode, translate, transmit, or distribute any part of the Service or Moment Crafter Content to any other computer, server, website, or other medium for publication or distribution or for any commercial enterprise, without our express prior written consent.</li>
          <li>Use any "deep-link", "page-scrape", "robot", "spider" or other automatic device, program, algorithm or methodology to access, acquire, copy or monitor any portion of the Service.</li>
          <li>Reverse engineer, decompile, or disassemble any aspect of the Platform.</li>
          <li>Extract or attempt to extract our template files or animation source code for use outside of our Platform.</li>
        </ul>
      </section>

      <section id="section-5" className="legal-section">
        <h2 className="legal-section-title">5. DMCA / Copyright Infringement Notice</h2>
        <p className="legal-text">
          If you are a copyright owner or an agent thereof and believe that any content on Moment Crafter infringes upon your copyrights, you may submit a notification pursuant to the Digital Millennium Copyright Act (DMCA) or applicable local laws by providing our Copyright Agent with the following information in writing:
        </p>
        <ul className="legal-list" style={{ listStyleType: 'lower-alpha' }}>
          <li>A physical or electronic signature of a person authorized to act on behalf of the owner of an exclusive right that is allegedly infringed;</li>
          <li>Identification of the copyrighted work claimed to have been infringed;</li>
          <li>Identification of the material that is claimed to be infringing and information reasonably sufficient to permit us to locate the material;</li>
          <li>Information reasonably sufficient to permit us to contact you, such as an address, telephone number, and email address;</li>
          <li>A statement that you have a good faith belief that use of the material in the manner complained of is not authorized by the copyright owner, its agent, or the law; and</li>
          <li>A statement that the information in the notification is accurate, and under penalty of perjury, that you are authorized to act on behalf of the owner of an exclusive right that is allegedly infringed.</li>
        </ul>
        <p className="legal-text">
          <strong>Copyright notices should be sent to:</strong><br />
          Email: <a href="mailto:momentcrafterofficial@gmail.com">momentcrafterofficial@gmail.com</a>
        </p>
      </section>

      <section id="section-6" className="legal-section">
        <h2 className="legal-section-title">6. Repeat Infringers</h2>
        <p className="legal-text">
          In accordance with applicable law, Moment Crafter has adopted a policy of terminating, in appropriate circumstances and at our sole discretion, users who are deemed to be repeat infringers of intellectual property rights.
        </p>
      </section>
    </LegalPageLayout>
  )
}
