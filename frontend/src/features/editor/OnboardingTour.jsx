import { useState, useEffect } from 'react'

const TOUR_STEPS_CONFIG = {
  'birthday-mosaic': [
    {
      formStep: 1,
      selector: '[data-tour="moment-name"]',
      title: 'Moment Name',
      text: 'Start by naming your invitation. This name is only visible to you.',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="intro-select"]',
      title: 'Reveal Animation',
      text: 'Choose how your invitation will open for the receiver (like an envelope opening, scratch card, etc.).',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="sender-identity"]',
      title: 'Sender Name',
      text: 'Your identity is automatically pulled from your account name.',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="font-theme"]',
      title: 'Typography Theme',
      text: 'Select a matching font theme to change the styling of your template text.',
      stateKey: 'selectedFontSet',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="next-step"]',
      title: 'Next Step',
      text: 'Click here to proceed to customizing birthday content fields.',
      placement: 'top'
    },
    {
      formStep: 2,
      selector: '[data-tour="field-recipientName"] input',
      title: 'Birthday Name',
      text: 'Type the name of the birthday person. Notice how it instantly updates on the preview phone!',
      stateKey: 'recipientName',
      placement: 'bottom'
    },
    {
      formStep: 2,
      selector: '[data-tour="field-personalMessage"] textarea',
      title: 'Heartfelt Wish',
      text: 'Enter a sweet birthday wish for the recipient.',
      stateKey: 'personalMessage',
      placement: 'bottom'
    },
    {
      formStep: 2,
      selector: '[data-tour="next-step"]',
      title: 'Upload Photos',
      text: "Let's head over to upload images. Click Next to continue.",
      placement: 'top'
    },
    {
      formStep: 3,
      selector: '[data-tour="field-images"]',
      title: 'Mosaic Photos',
      text: 'Upload 5 beautiful photos. They will show up in the premium rotating 3D mosaic carousel!',
      stateKey: 'images',
      placement: 'top'
    },
    {
      formStep: 3,
      selector: '[data-tour="save-btn"]',
      title: 'Save Draft',
      text: '',
      warningText: 'Unsaved changes will be lost if you leave. You must save as draft!',
      placement: 'top'
    },
    {
      formStep: 3,
      selector: '[data-tour="share-btn"]',
      title: 'Share Moment',
      text: 'All done? Click Share to generate the final surprise link for your loved one!',
      placement: 'top'
    }
  ],
  'heartfelt-remembrance': [
    {
      formStep: 1,
      selector: '[data-tour="moment-name"]',
      title: 'Moment Name',
      text: 'Name your customized anniversary surprise.',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="intro-select"]',
      title: 'Reveal Animation',
      text: 'Choose the loading/reveal transition style.',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="sender-identity"]',
      title: 'Sender Identity',
      text: 'Your profile name.',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="font-theme"]',
      title: 'Font Theme',
      text: 'Select a premium font theme for the anniversary layout.',
      stateKey: 'selectedFontSet',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="next-step"]',
      title: 'Next Step',
      text: 'Click here to customize the Memory Timeline slides.',
      placement: 'top'
    },
    {
      formStep: 2,
      selector: '[data-tour="field-timelineImages"]',
      title: 'Memory Timeline',
      text: 'Customize each memory slide here by uploading a photo, adding a date, headline, story and caption. Use the "Next Moment" button at the bottom of the card to customize other slides.',
      stateKey: 'timelineImages',
      index: 0,
      placement: 'top'
    },
    {
      formStep: 2,
      selector: '[data-tour="next-step"]',
      title: 'Next Step',
      text: 'After completing all memory slides, click Next here to proceed.',
      placement: 'top'
    },
    {
      formStep: 3,
      selector: '[data-tour="field-finalLetter-0"] input',
      title: 'Typing Letter',
      text: 'This template has a typing letter effect. Customize the first line of text here, and others below.',
      stateKey: 'finalLetter',
      index: 0,
      placement: 'bottom'
    },
    {
      formStep: 3,
      selector: '[data-tour="next-step"]',
      title: 'Next Step',
      text: 'Go to the final details.',
      placement: 'top'
    },
    {
      formStep: 4,
      selector: '[data-tour="field-anniversaryDate"] input',
      title: 'Anniversary Date',
      text: 'Type your official anniversary date.',
      stateKey: 'anniversaryDate',
      placement: 'bottom'
    },
    {
      formStep: 4,
      selector: '[data-tour="field-moments"] input',
      title: 'Total Moments Count',
      text: 'Specify how many days/hours or moments you want to highlight.',
      stateKey: 'moments',
      placement: 'bottom'
    },
    {
      formStep: 4,
      selector: '[data-tour="save-btn"]',
      title: 'Save Draft',
      text: '',
      warningText: 'Unsaved changes will be lost if you leave. You must save as draft!',
      placement: 'top'
    },
    {
      formStep: 4,
      selector: '[data-tour="share-btn"]',
      title: 'Share & Publish',
      text: 'All set! Generate the live surprise link for your partner.',
      placement: 'top'
    }
  ],
  'pearl-glow-birthday': [
    {
      formStep: 1,
      selector: '[data-tour="moment-name"]',
      title: 'Moment Name',
      text: 'Start by naming your customized birthday surprise.',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="intro-select"]',
      title: 'Reveal Animation',
      text: 'Select an animated intro animation for the recipient.',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="sender-identity"]',
      title: 'Sender Identity',
      text: 'Your account display name.',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="font-theme"]',
      title: 'Typography Theme',
      text: 'Select a custom font combination for the birthday page.',
      stateKey: 'selectedFontSet',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="next-step"]',
      title: 'Next Step',
      text: 'Go to photo customization.',
      placement: 'top'
    },
    {
      formStep: 2,
      selector: '[data-tour="field-images"]',
      title: 'Holographic Stack Photos',
      text: 'Upload 4 beautiful photos. They will show up in a premium holographic 3D parallax stack!',
      stateKey: 'images',
      placement: 'top'
    },
    {
      formStep: 2,
      selector: '[data-tour="next-step"]',
      title: 'Next Step',
      text: 'Move on to customizing the greeting letter.',
      placement: 'top'
    },
    {
      formStep: 3,
      selector: '[data-tour="field-letterHeader"] input',
      title: 'Letter Header',
      text: 'Type a custom header for the letter (e.g. To My Queen...).',
      stateKey: 'letterHeader',
      placement: 'bottom'
    },
    {
      formStep: 3,
      selector: '[data-tour="field-letterBody"] textarea',
      title: 'Letter Body',
      text: 'Write a sweet and customized birthday message to be displayed next to the interactive memory tree.',
      stateKey: 'letterBody',
      placement: 'bottom'
    },
    {
      formStep: 3,
      selector: '[data-tour="save-btn"]',
      title: 'Save Draft',
      text: '',
      warningText: 'Unsaved changes will be lost if you leave. You must save as draft!',
      placement: 'top'
    },
    {
      formStep: 3,
      selector: '[data-tour="share-btn"]',
      title: 'Share Moment',
      text: 'Generate the live surprise page link to send to your special one.',
      placement: 'top'
    }
  ],
  'chic-compliment': [
    {
      formStep: 1,
      selector: '[data-tour="moment-name"]',
      title: 'Moment Name',
      text: 'Start by naming your customized compliment surprise.',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="intro-select"]',
      title: 'Reveal Animation',
      text: 'Select an animated intro animation for the recipient.',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="sender-identity"]',
      title: 'Sender Identity',
      text: 'Your account display name.',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="font-theme"]',
      title: 'Typography Theme',
      text: 'Select a custom font combination for the compliment page.',
      stateKey: 'selectedFontSet',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="next-step"]',
      title: 'Next Step',
      text: 'Go to photo customization.',
      placement: 'top'
    },
    {
      formStep: 2,
      selector: '[data-tour="field-images"]',
      title: 'Interactive Gift Photos',
      text: 'Upload 4 beautiful photos. They will show up as surprise reveals inside the interactive gift boxes!',
      stateKey: 'images',
      placement: 'top'
    },
    {
      formStep: 2,
      selector: '[data-tour="next-step"]',
      title: 'Next Step',
      text: 'Move on to customizing the greeting letter.',
      placement: 'top'
    },
    {
      formStep: 3,
      selector: '[data-tour="field-letterHeader"] input',
      title: 'Letter Header',
      text: 'Type a custom header for the letter (e.g. To My Cutest Girl,).',
      stateKey: 'letterHeader',
      placement: 'bottom'
    },
    {
      formStep: 3,
      selector: '[data-tour="field-letterBody"] textarea',
      title: 'Letter Body',
      text: 'Write a sweet and customized compliment message to be displayed on the page.',
      stateKey: 'letterBody',
      placement: 'bottom'
    },
    {
      formStep: 3,
      selector: '[data-tour="save-btn"]',
      title: 'Save Draft',
      text: '',
      warningText: 'Unsaved changes will be lost if you leave. You must save as draft!',
      placement: 'top'
    },
    {
      formStep: 3,
      selector: '[data-tour="share-btn"]',
      title: 'Share Moment',
      text: 'Generate the live surprise page link to send to your special one.',
      placement: 'top'
    }
  ],
  'happy-new-year': [
    {
      formStep: 1,
      selector: '[data-tour="moment-name"]',
      title: 'Moment Name',
      text: 'Start by naming your customized Happy New Year countdown surprise.',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="intro-select"]',
      title: 'Reveal Animation',
      text: 'Select an animated intro animation for the recipient.',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="sender-identity"]',
      title: 'Sender Identity',
      text: 'Your account display name.',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="font-theme"]',
      title: 'Typography Theme',
      text: 'Select a custom font combination for the countdown page.',
      stateKey: 'selectedFontSet',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="next-step"]',
      title: 'Next Step',
      text: 'Go to event details.',
      placement: 'top'
    },
    {
      formStep: 2,
      selector: '[data-tour="field-newYear"] input',
      title: 'New Year Countdown',
      text: 'Mention the upcoming year for the live countdown (e.g. 2026).',
      stateKey: 'newYear',
      placement: 'bottom'
    },
    {
      formStep: 2,
      selector: '[data-tour="field-recipientLabel"] input',
      title: 'Receiver Label',
      text: 'Mention who this New Year greeting is for (e.g. My Beloved Family).',
      stateKey: 'recipientLabel',
      placement: 'bottom'
    },
    {
      formStep: 2,
      selector: '[data-tour="next-step"]',
      title: 'Next Step',
      text: 'Move on to customizing the timeline memories.',
      placement: 'top'
    },
    {
      formStep: 3,
      selector: '[data-tour="field-memoryMonths"]',
      title: 'Memory Timeline',
      text: 'Add your 4 key memories of the year here by uploading a photo, adding a month and caption. Use the "Next Moment" button at the bottom of the card to customize other slides.',
      stateKey: 'memoryMonths',
      index: 0,
      placement: 'top'
    },
    {
      formStep: 3,
      selector: '[data-tour="next-step"]',
      title: 'Next Step',
      text: 'Move on to the letter details.',
      placement: 'top'
    },
    {
      formStep: 4,
      selector: '[data-tour="field-letterBody"] textarea',
      title: 'Letter Body',
      text: 'Write a sweet and customized New Year letter to be displayed inside the cinematic letter envelope. Use {oldYear} and {newYear} variables inside the text to dynamically inject them.',
      stateKey: 'letterBody',
      placement: 'bottom'
    },
    {
      formStep: 4,
      selector: '[data-tour="next-step"]',
      title: 'Next Step',
      text: 'Move on to the promise wish card details.',
      placement: 'top'
    },
    {
      formStep: 5,
      selector: '[data-tour="field-promiseLine"] textarea',
      title: 'Golden Scratch Card Promise',
      text: 'Write a golden promise or wish line. This will be hidden under the interactive scratch card for the receiver to scratch and reveal!',
      stateKey: 'promiseLine',
      placement: 'bottom'
    },
    {
      formStep: 5,
      selector: '[data-tour="save-btn"]',
      title: 'Save Draft',
      text: '',
      warningText: 'Unsaved changes will be lost if you leave. You must save as draft!',
      placement: 'top'
    },
    {
      formStep: 5,
      selector: '[data-tour="share-btn"]',
      title: 'Share Moment',
      text: 'Generate the live surprise countdown page link to send to your special ones.',
      placement: 'top'
    }
  ],
  'imperial-friendship': [
    {
      formStep: 1,
      selector: '[data-tour="moment-name"]',
      title: 'Moment Name',
      text: 'Start by naming your customized friendship surprise.',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="intro-select"]',
      title: 'Reveal Animation',
      text: 'Select an animated intro animation for the recipient.',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="sender-identity"]',
      title: 'Sender Identity',
      text: 'Your account display name.',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="font-theme"]',
      title: 'Typography Theme',
      text: 'Select a custom font combination for the friendship page.',
      stateKey: 'selectedFontSet',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="next-step"]',
      title: 'Next Step',
      text: 'Go to letter details.',
      placement: 'top'
    },
    {
      formStep: 2,
      selector: '[data-tour="field-letterHeader"] input',
      title: 'Letter Header',
      text: 'Type a custom header for the letter (e.g. Dear Friend,).',
      stateKey: 'letterHeader',
      placement: 'bottom'
    },
    {
      formStep: 2,
      selector: '[data-tour="field-letterBody"] textarea',
      title: 'Letter Body',
      text: 'Write a sweet, roasting, or emotional message to your friend.',
      stateKey: 'letterBody',
      placement: 'bottom'
    },
    {
      formStep: 2,
      selector: '[data-tour="field-nickname"] input',
      title: 'Your Nickname',
      text: 'Add your nickname to sign the letter.',
      stateKey: 'nickname',
      placement: 'bottom'
    },
    {
      formStep: 2,
      selector: '[data-tour="next-step"]',
      title: 'Next Step',
      text: 'Move on to customizing memory photos and captions.',
      placement: 'top'
    },
    {
      formStep: 3,
      selector: '[data-tour="field-memoryWords"]',
      title: 'Memory Photos & Captions',
      text: 'Upload 4 beautiful memory photos and write customized captions for them. Use the "Next Moment" button at the bottom of the card to customize other slides.',
      stateKey: 'images',
      index: 0,
      placement: 'top'
    },
    {
      formStep: 3,
      selector: '[data-tour="save-btn"]',
      title: 'Save Draft',
      text: '',
      warningText: 'Unsaved changes will be lost if you leave. You must save as draft!',
      placement: 'top'
    },
    {
      formStep: 3,
      selector: '[data-tour="share-btn"]',
      title: 'Share Moment',
      text: 'Generate the live surprise page link to send to your best friend.',
      placement: 'top'
    }
  ],
  'missing-motif': [
    {
      formStep: 1,
      selector: '[data-tour="moment-name"]',
      title: 'Moment Name',
      text: 'Start by naming your customized Miss You surprise.',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="intro-select"]',
      title: 'Reveal Animation',
      text: 'Select an animated intro animation for the recipient.',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="sender-identity"]',
      title: 'Sender Identity',
      text: 'Your account display name.',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="font-theme"]',
      title: 'Typography Theme',
      text: 'Select a custom font combination for the page.',
      stateKey: 'selectedFontSet',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="next-step"]',
      title: 'Next Step',
      text: 'Go to memory photos.',
      placement: 'top'
    },
    {
      formStep: 2,
      selector: '[data-tour="field-images"]',
      title: 'Memory Photos',
      text: 'Upload 4 beautiful photos. They will show up in a premium polaroid memory gallery!',
      stateKey: 'images',
      placement: 'top'
    },
    {
      formStep: 2,
      selector: '[data-tour="next-step"]',
      title: 'Next Step',
      text: 'Move on to customizing the greeting letter.',
      placement: 'top'
    },
    {
      formStep: 3,
      selector: '[data-tour="field-letterHeader"] input',
      title: 'Letter Header',
      text: 'Type a custom header for the letter (e.g. Hey... are you there?).',
      stateKey: 'letterHeader',
      placement: 'bottom'
    },
    {
      formStep: 3,
      selector: '[data-tour="field-letterBody"] textarea',
      title: 'Letter Body',
      text: 'Write a sweet and emotional message to be displayed next to the interactive fog-wipe window screen.',
      stateKey: 'letterBody',
      placement: 'bottom'
    },
    {
      formStep: 3,
      selector: '[data-tour="next-step"]',
      title: 'Next Step',
      text: 'Move on to customizing the outro screen.',
      placement: 'top'
    },
    {
      formStep: 4,
      selector: '[data-tour="field-outroLine1"] input',
      title: 'Outro Line 1',
      text: 'Type your first final parting line.',
      stateKey: 'outroLine1',
      placement: 'bottom'
    },
    {
      formStep: 4,
      selector: '[data-tour="field-outroLine2"] input',
      title: 'Outro Line 2',
      text: 'Type your second final parting line.',
      stateKey: 'outroLine2',
      placement: 'bottom'
    },
    {
      formStep: 4,
      selector: '[data-tour="field-outroFinal"] input',
      title: 'Final Words',
      text: 'Type your final words of this surprise.',
      stateKey: 'outroFinal',
      placement: 'bottom'
    },
    {
      formStep: 4,
      selector: '[data-tour="field-senderName"] input',
      title: 'Sender Sign',
      text: 'Write your sign off (e.g. — Yours forever).',
      stateKey: 'senderName',
      placement: 'bottom'
    },
    {
      formStep: 4,
      selector: '[data-tour="save-btn"]',
      title: 'Save Draft',
      text: '',
      warningText: 'Unsaved changes will be lost if you leave. You must save as draft!',
      placement: 'top'
    },
    {
      formStep: 4,
      selector: '[data-tour="share-btn"]',
      title: 'Share Moment',
      text: 'Generate the live surprise page link to send to your special one.',
      placement: 'top'
    }
  ],
  'charming-proposal': [
    {
      formStep: 1,
      selector: '[data-tour="moment-name"]',
      title: 'Moment Name',
      text: 'Start by naming your customized proposal surprise.',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="intro-select"]',
      title: 'Reveal Animation',
      text: 'Select an animated intro animation for the recipient.',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="sender-identity"]',
      title: 'Sender Identity',
      text: 'Your account display name.',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="font-theme"]',
      title: 'Typography Theme',
      text: 'Select a custom font combination for the proposal page.',
      stateKey: 'selectedFontSet',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="next-step"]',
      title: 'Next Step',
      text: 'Go to memory photos.',
      placement: 'top'
    },
    {
      formStep: 2,
      selector: '[data-tour="field-images"]',
      title: 'Memory Photos',
      text: 'Upload 4 beautiful photos. They will show up in the memory gallery!',
      stateKey: 'images',
      placement: 'top'
    },
    {
      formStep: 2,
      selector: '[data-tour="next-step"]',
      title: 'Next Step',
      text: 'Move on to customizing the proposal letter.',
      placement: 'top'
    },
    {
      formStep: 3,
      selector: '[data-tour="field-letterHeader"] input',
      title: 'Letter Header',
      text: 'Type a custom header for the letter (e.g. My Dearest,).',
      stateKey: 'letterHeader',
      placement: 'bottom'
    },
    {
      formStep: 3,
      selector: '[data-tour="field-letterBody"] textarea',
      title: 'Letter Body',
      text: 'Write a sweet and emotional proposal message to be displayed next to the memory gallery.',
      stateKey: 'letterBody',
      placement: 'bottom'
    },
    {
      formStep: 3,
      selector: '[data-tour="next-step"]',
      title: 'Next Step',
      text: 'Move on to customizing the final details.',
      placement: 'top'
    },
    {
      formStep: 4,
      selector: '[data-tour="field-locationName"] input',
      title: 'Proposal Location',
      text: 'Type the location where you want to take them on a date (e.g. Taj Hotel).',
      stateKey: 'locationName',
      placement: 'bottom'
    },
    {
      formStep: 4,
      selector: '[data-tour="save-btn"]',
      title: 'Save Draft',
      text: '',
      warningText: 'Unsaved changes will be lost if you leave. You must save as draft!',
      placement: 'top'
    },
    {
      formStep: 4,
      selector: '[data-tour="share-btn"]',
      title: 'Share Moment',
      text: 'Generate the live surprise page link to send to your future partner.',
      placement: 'top'
    }
  ],
  'cherry-blossom-proposal': [
    {
      formStep: 1,
      selector: '[data-tour="moment-name"]',
      title: 'Moment Name',
      text: 'Start by naming your customized Cherry Blossom proposal.',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="intro-select"]',
      title: 'Reveal Animation',
      text: 'Select an animated intro animation for the recipient.',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="sender-identity"]',
      title: 'Sender Identity',
      text: 'Your account display name.',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="font-theme"]',
      title: 'Typography Theme',
      text: 'Select a custom font combination for the proposal page.',
      stateKey: 'selectedFontSet',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="next-step"]',
      title: 'Next Step',
      text: 'Go to transition text lines.',
      placement: 'top'
    },
    {
      formStep: 2,
      selector: '[data-tour="field-transitionTexts"]',
      title: 'Buildup Transitions',
      text: 'Customize the 5 build-up lines of text that will fade in one-by-one before revealing the letter.',
      stateKey: 'transitionTexts',
      placement: 'top'
    },
    {
      formStep: 2,
      selector: '[data-tour="next-step"]',
      title: 'Next Step',
      text: 'Move on to customizing the proposal letter.',
      placement: 'top'
    },
    {
      formStep: 3,
      selector: '[data-tour="field-letterHeader"] input',
      title: 'Letter Header',
      text: 'Type a custom header for the letter (e.g. FROM YASH✨).',
      stateKey: 'letterHeader',
      placement: 'bottom'
    },
    {
      formStep: 3,
      selector: '[data-tour="field-letterBody"] textarea',
      title: 'Letter Body',
      text: 'Write a sweet and emotional proposal message to be displayed next to the sakura tree.',
      stateKey: 'letterBody',
      placement: 'bottom'
    },
    {
      formStep: 3,
      selector: '[data-tour="next-step"]',
      title: 'Next Step',
      text: 'Move on to customizing the memory photos.',
      placement: 'top'
    },
    {
      formStep: 4,
      selector: '[data-tour="field-images"]',
      title: 'Memory Photos',
      text: 'Upload 4 beautiful photos. They will show up as floating polaroids on the proposal screen!',
      stateKey: 'images',
      placement: 'top'
    },
    {
      formStep: 4,
      selector: '[data-tour="save-btn"]',
      title: 'Save Draft',
      text: '',
      warningText: 'Unsaved changes will be lost if you leave. You must save as draft!',
      placement: 'top'
    },
    {
      formStep: 4,
      selector: '[data-tour="share-btn"]',
      title: 'Share Moment',
      text: 'Generate the live surprise page link to send to your future partner.',
      placement: 'top'
    }
  ],
  'royal-wedding-invite': [
    {
      formStep: 1,
      selector: '[data-tour="moment-name"]',
      title: 'Moment Name',
      text: 'Give your Kalyana Mandapam wedding invitation a memorable title.',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="font-theme"]',
      title: 'Typography Theme',
      text: 'Pick a classic temple or modern serif wedding font pairing.',
      stateKey: 'selectedFontSet',
      placement: 'bottom'
    },
    {
      formStep: 1,
      selector: '[data-tour="next-step"]',
      title: 'Next Step',
      text: 'Proceed to enter couple names, portraits, and parent blessings.',
      placement: 'top'
    },
    {
      formStep: 2,
      selector: '[data-tour="field-groomName"] input',
      title: 'Couple & Portraits',
      text: 'Add Groom & Bride names, upload 2 peacock-arch portraits, and add parent blessing lines.',
      stateKey: 'groomName',
      placement: 'bottom'
    },
    {
      formStep: 3,
      selector: '[data-tour="field-ceremonyNames"]',
      title: 'Ceremonies & Blessing',
      text: 'Customize the 3 interactive ceremony cards and family invitation note.',
      stateKey: 'ceremonyNames',
      index: 0,
      placement: 'bottom'
    },
    {
      formStep: 4,
      selector: '[data-tour="field-storyImages"]',
      title: 'Couple Gallery',
      text: 'Upload 3 couple journey photos with short captions.',
      stateKey: 'storyImages',
      index: 0,
      placement: 'bottom'
    },
    {
      formStep: 5,
      selector: '[data-tour="field-mainVenue"] input',
      title: 'Countdown & Venue',
      text: 'Set the Muhurtham countdown time, venue address, and Google Maps link.',
      stateKey: 'mainVenue',
      placement: 'bottom'
    },
    {
      formStep: 5,
      selector: '[data-tour="share-btn"]',
      title: 'Share Invitation',
      text: 'Create and share your interactive Kalyana Mandapam invitation link!',
      placement: 'top'
    }
  ]
}

export default function OnboardingTour({
  templateId,
  currentStep,
  setCurrentStep,
  saveStatus,
  setSaveStatus,
  momentTitle,
  setMomentTitle,
  scrollRef,
  onActiveFieldChange
}) {
  const hasTour = templateId === 'birthday-mosaic' || templateId === 'heartfelt-remembrance' || templateId === 'pearl-glow-birthday' || templateId === 'chic-compliment' || templateId === 'happy-new-year' || templateId === 'imperial-friendship' || templateId === 'missing-motif' || templateId === 'charming-proposal' || templateId === 'cherry-blossom-proposal' || templateId === 'royal-wedding-invite'
  const [tourActive, setTourActive] = useState(hasTour)
  const [tourStepIndex, setTourStepIndex] = useState(0)
  const [tooltipPos, setTooltipPos] = useState({ top: 0, left: 0, width: 0, placement: 'bottom', positionType: 'absolute' })

  // Initialize/reset tour when templateId changes
  useEffect(() => {
    setTourActive(hasTour)
    setTourStepIndex(0)
  }, [templateId, hasTour])

  const tourSteps = TOUR_STEPS_CONFIG[templateId] || []
  const currentTourStep = tourSteps[tourStepIndex]

  // Sync step and active field with active tour step
  useEffect(() => {
    if (tourActive && currentTourStep) {
      if (currentStep !== currentTourStep.formStep) {
        setCurrentStep(currentTourStep.formStep)
      }
      
      // Programmatically trigger active field change to update the live preview
      if (currentTourStep.stateKey) {
        onActiveFieldChange?.(currentTourStep.stateKey, currentTourStep.index || 0, false)
      }
    }
  }, [tourActive, tourStepIndex, currentTourStep, currentStep, setCurrentStep, onActiveFieldChange])

  // Track and position the tour overlay
  useEffect(() => {
    if (!tourActive || !currentTourStep || currentStep !== currentTourStep.formStep) return

    const timer = setTimeout(() => {
      const element = document.querySelector(currentTourStep.selector)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
        element.classList.add('tour-highlight-active')

        const panel = scrollRef.current
        if (panel) {
          const panelRect = panel.getBoundingClientRect()
          const elemRect = element.getBoundingClientRect()
          
          const tooltipHeight = 145
          const spaceBelow = window.innerHeight - elemRect.bottom
          const spaceAbove = elemRect.top - (window.innerWidth <= 768 ? 48 : 0)

          let placement = currentTourStep.placement || 'bottom'
          if (placement === 'bottom' && spaceBelow < tooltipHeight && spaceAbove > spaceBelow) {
            placement = 'top'
          }

          const isFixed = (currentTourStep.selector.includes('save-btn') || currentTourStep.selector.includes('share-btn')) && window.innerWidth > 768

          let topVal = 0
          let leftVal = 0

          if (isFixed) {
            if (placement === 'top') {
              topVal = elemRect.top - tooltipHeight - 8
            } else {
              topVal = elemRect.bottom + 8
            }
            leftVal = elemRect.left + (elemRect.width - 240) / 2
            leftVal = Math.max(panelRect.left + 8, Math.min(panelRect.right - 248, leftVal))
          } else {
            if (placement === 'top') {
              topVal = elemRect.top - panelRect.top + panel.scrollTop - tooltipHeight - 8
            } else {
              topVal = elemRect.bottom - panelRect.top + panel.scrollTop + 8
            }
            leftVal = elemRect.left - panelRect.left + (elemRect.width - 240) / 2
            leftVal = Math.max(8, Math.min(panelRect.width - 248, leftVal))
          }

          setTooltipPos({
            top: topVal,
            left: leftVal,
            width: elemRect.width,
            placement: placement,
            positionType: isFixed ? 'fixed' : 'absolute'
          })
        }
      }
    }, 150)

    return () => {
      clearTimeout(timer)
      const element = document.querySelector(currentTourStep.selector)
      if (element) {
        element.classList.remove('tour-highlight-active')
      }
    }
  }, [tourActive, tourStepIndex, currentStep, currentTourStep, templateId, scrollRef])

  if (!tourActive || !currentTourStep) return null

  return (
    <div 
      style={{
        position: tooltipPos.positionType || 'absolute',
        top: `${tooltipPos.top}px`,
        left: `${tooltipPos.left}px`,
        width: '240px',
        background: 'rgba(30, 27, 38, 0.95)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '16px',
        padding: '16px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
        zIndex: 1000,
        backdropFilter: 'blur(10px)',
        transition: 'all 0.15s ease-out'
      }}
    >
      {/* Arrow */}
      <div 
        style={{
          position: 'absolute',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '0',
          height: '0',
          borderLeft: '8px solid transparent',
          borderRight: '8px solid transparent',
          ...(tooltipPos.placement === 'top' ? {
            bottom: '-8px',
            borderTop: '8px solid rgba(30, 27, 38, 0.95)'
          } : {
            top: '-8px',
            borderBottom: '8px solid rgba(30, 27, 38, 0.95)'
          })
        }}
      />

      <h4 style={{ margin: '0 0 6px 0', fontSize: '13px', fontWeight: 700, color: '#ff3d6a', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        {currentTourStep.title}
      </h4>
      {currentTourStep.text && (
        <p style={{ margin: 0, fontSize: '11px', lineHeight: 1.4, color: 'rgba(255,255,255,0.7)' }}>
          {currentTourStep.text}
        </p>
      )}
      {currentTourStep.warningText && (
        <p style={{ margin: currentTourStep.text ? '8px 0 0 0' : '0', fontSize: '10.5px', lineHeight: 1.4, color: '#ef4444', fontWeight: 'bold' }}>
          ⚠️ {currentTourStep.warningText}
        </p>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '12px' }}>
        <button
          onClick={() => setTourActive(false)}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'rgba(255,255,255,0.4)',
            fontSize: '10px',
            cursor: 'pointer',
            padding: 0
          }}
        >
          Skip Tour
        </button>

        <div style={{ display: 'flex', gap: '8px' }}>
          {tourStepIndex > 0 && (
            <button
              onClick={() => setTourStepIndex(prev => prev - 1)}
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '6px',
                color: 'white',
                fontSize: '10px',
                padding: '4px 8px',
                cursor: 'pointer'
              }}
            >
              Back
            </button>
          )}
          <button
            onClick={() => {
              if (tourStepIndex < tourSteps.length - 1) {
                setTourStepIndex(prev => prev + 1)
              } else {
                setTourActive(false)
              }
            }}
            style={{
              background: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
              border: 'none',
              borderRadius: '6px',
              color: 'white',
              fontWeight: 'bold',
              fontSize: '10px',
              padding: '4px 10px',
              cursor: 'pointer'
            }}
          >
            {tourStepIndex === tourSteps.length - 1 ? 'Finish' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  )
}
