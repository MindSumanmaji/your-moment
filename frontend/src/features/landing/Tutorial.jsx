import React from 'react';
import { Video } from 'lucide-react';
import './Tutorial.css';

const Tutorial = () => {
  const youtubeEmbedUrl = 'https://www.youtube.com/embed/ZpzUUXrpc-8?si=pPTvurngawpl3lnd&rel=0';

  const steps = [
    {
      number: '01',
      title: 'Choose a Template',
      description: 'Explore our curated collection of interactive, musical, and animated templates designed for every occasion.'
    },
    {
      number: '02',
      title: 'Personalize Details',
      description: 'Add custom music, write personal messages, select fonts, and customize visual settings in real time.'
    },
    {
      number: '03',
      title: 'Share the Magic',
      description: 'Get a unique, permanent link to send instantly via messaging apps, social media, or email.'
    }
  ];

  return (
    <section className="tutorial-section" id="tutorial">
      <div className="tut-glow-bg"></div>
      
      {/* Header Area */}
      <div className="tut-header">
        <div className="tut-badge">
          <Video size={16} />
          Quick Tutorial
        </div>
        
        <h2 className="tut-title">
          Craft Your First Moment<br />
          in <span className="tut-highlight">Seconds</span>
        </h2>
        
        <p className="tut-subtitle">
          Watch this quick demo to see how easy it is to create unforgettable web greetings for your loved ones.
        </p>
      </div>

      {/* Grid Content */}
      <div className="tut-grid">
        {/* Video Player Box */}
        <div className="tut-video-wrapper">
          <div className="tut-video-container">
            <iframe
              className="tut-video-iframe"
              src={youtubeEmbedUrl}
              title="Moment Crafter Tutorial"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* Steps List */}
        <div className="tut-steps">
          {steps.map((step, index) => (
            <div key={index} className="tut-step-card">
              <div className="tut-step-number">{step.number}</div>
              <div className="tut-step-info">
                <h4>{step.title}</h4>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tutorial;
