const allTemplates = [
  {
    id: 'birthday-mosaic',
    badge: '🎂 Birthday',
    title: 'Birthday Mosaic',
    desc: 'A stunning 3D photo mosaic carousel for the perfect birthday surprise.',
    accent: '#22e5e5ff',
    thumbnail: '/assets/templates-thumbnails/birthday-mosaic.png',
    type: 'video',
    videoSrc: 'https://res.cloudinary.com/cxg9hqqe/video/upload/v1783438238/Birthday_Mosaic_g29acz.mp4',
    videoSrcMobile: 'https://res.cloudinary.com/cxg9hqqe/video/upload/v1783515685/Birthday_Mosaic_mobile_tuwork.mp4',
    ctaLink: '#'
  },
  {
    id: 'chic-compliment',
    badge: '💌 Compliment',
    title: 'Chic Compliment',
    desc: 'A beautiful, premium template for someone special.',
    accent: '#8000ffff',
    thumbnail: '/assets/templates-thumbnails/chic-compliment.png',
    type: 'video',
    videoSrc: 'https://res.cloudinary.com/cxg9hqqe/video/upload/v1783437813/Chic_Compliment_fdv769.mp4',
    videoSrcMobile: 'https://res.cloudinary.com/cxg9hqqe/video/upload/v1783515688/Chic_Compliment_mobile_f636ux.mp4',
    ctaLink: '#'
  },
  {
    id: 'pearl-glow-birthday',
    badge: '🎂 Birthday',
    title: 'Pearl Glow Birthday',
    desc: 'A premium birthday template with interactive tree and holographic photo stack.',
    accent: '#FFB74D',
    thumbnail: '/assets/templates-thumbnails/pearl-glow-birthday.png',
    type: 'grid',
    gridImages: [
      '/assets/templates-thumbnails/pearl-glow-birthday.png',
      '/assets/templates-thumbnails/birthday-mosaic.png',
      '/assets/templates-thumbnails/imperial-friendship.png',
      '/assets/templates-thumbnails/charming-proposal.png',
      '/assets/templates-thumbnails/chic-compliment.png',
      '/assets/templates-thumbnails/missing-motif.png'
    ],
    videoSrcMobile: 'https://res.cloudinary.com/cxg9hqqe/video/upload/v1783524189/Pearl_Glow_Birthday_mobile_xgrqqy.mp4',
    ctaLink: '#'
  },
  {
    id: 'charming-proposal',
    badge: '💍 Proposal',
    title: 'Charming Proposal',
    desc: 'A stunning, multi-stage proposal experience with a personalized letter and memory gallery.',
    accent: '#631bd5ff',
    thumbnail: '/assets/templates-thumbnails/charming-proposal.png',
    type: 'video',
    videoSrc: 'https://res.cloudinary.com/cxg9hqqe/video/upload/v1783438176/Charming_Proposal_sgs9f6.mp4',
    videoSrcMobile: 'https://res.cloudinary.com/cxg9hqqe/video/upload/v1783524171/Charming_Proposal_mobile_a4ueoe.mp4',
    ctaLink: '#'
  },
  {
    id: 'cherry-blossom-proposal',
    badge: '🌸 Proposal',
    title: 'Cherry Blossom Proposal',
    desc: 'A breathtaking, interactive cherry blossom proposal featuring emotional transitions and a personalized cinematic letter.',
    accent: '#501fc2ff',
    thumbnail: '/assets/templates-thumbnails/cherry-blossom-proposal.png',
    type: 'grid',
    gridImages: [
      '/assets/templates-thumbnails/cherry-blossom-proposal.png',
      '/assets/templates-thumbnails/charming-proposal.png',
      '/assets/templates-thumbnails/birthday-mosaic.png',
      '/assets/templates-thumbnails/pearl-glow-birthday.png',
      '/assets/templates-thumbnails/chic-compliment.png',
      '/assets/templates-thumbnails/missing-motif.png'
    ],
    videoSrcMobile: 'https://res.cloudinary.com/cxg9hqqe/video/upload/v1783515679/Cherry_Blossom_Proposal_mobile_n7ycn3.mp4',
    ctaLink: '#'
  },
  {
    id: 'imperial-friendship',
    badge: '🤝 Friendship',
    title: 'Imperial Friendship',
    desc: 'A premium friendship template with a personalized letter and memory gallery.',
    accent: '#81C784',
    thumbnail: '/assets/templates-thumbnails/imperial-friendship.png',
    type: 'video',
    videoSrc: 'https://res.cloudinary.com/cxg9hqqe/video/upload/v1783438018/Imperial_Friendship_ua6bqs.mp4',
    videoSrcMobile: 'https://res.cloudinary.com/cxg9hqqe/video/upload/v1783524170/Imperial_Friendship_mobile_kihn67.mp4',
    ctaLink: '#'
  },
  {
    id: 'missing-motif',
    badge: '🌧️ Miss You',
    title: 'Missing Motif',
    desc: 'A moody, emotional template with interactive fog-wiping and polaroid memories.',
    accent: '#1fde1fff',
    thumbnail: '/assets/templates-thumbnails/missing-motif.png',
    type: 'video',
    videoSrc: 'https://res.cloudinary.com/cxg9hqqe/video/upload/v1783438190/Missing_Motif_yxkfsj.mp4',
    videoSrcMobile: 'https://res.cloudinary.com/cxg9hqqe/video/upload/v1783524178/Missing_Motif_mobile_a5vzjg.mp4',
    ctaLink: '#'
  },
  {
    id: 'heartfelt-remembrance',
    badge: '💖 Anniversary',
    title: 'Heartfelt Remembrance',
    desc: 'A beautiful, cinematic anniversary memory website crafted with love.',
    accent: '#5a21b5ff',
    thumbnail: '/assets/templates-thumbnails/heartfelt-remembrance.png',
    type: 'video',
    videoSrc: 'https://res.cloudinary.com/cxg9hqqe/video/upload/v1783438028/Heartfelt_Rememberence_sreqgc.mp4',
    videoSrcMobile: 'https://res.cloudinary.com/cxg9hqqe/video/upload/v1783515692/Heartfelt_Rememberence_mobile_qcypan.mp4',
    ctaLink: '#'
  },
  {
    id: 'happy-new-year',
    badge: '🎇 New Year',
    title: 'Happy New Year',
    desc: 'A stunning, countdown celebrating the transition into a New Year with timeline memories and scratch-card promises.',
    accent: '#FFD700',
    thumbnail: '/assets/templates-thumbnails/happy-new-year.png',
    type: 'grid',
    gridImages: [
      '/assets/templates-thumbnails/happy-new-year.png',
      '/assets/templates-thumbnails/birthday-mosaic.png',
      '/assets/templates-thumbnails/imperial-friendship.png',
      '/assets/templates-thumbnails/charming-proposal.png',
      '/assets/templates-thumbnails/chic-compliment.png',
      '/assets/templates-thumbnails/missing-motif.png'
    ],
    videoSrcMobile: 'https://res.cloudinary.com/cxg9hqqe/video/upload/v1783524208/Happy_New_Year_mobile_gc3znp.mp4',
    ctaLink: '#'
  }
];

/**
 * Returns a randomized subset of templates of the specified length.
 * 
 * @param {number} count - The number of slides to pick.
 * @returns {Array} List of randomly selected template slides.
 */
export const getRandomSlides = (count = 5) => {
  const shuffled = [...allTemplates];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, count);
};

// Mobile gets 4 random slides, desktop gets 5
const isMobile = window.innerWidth < 768;
export const slideData = getRandomSlides(isMobile ? 4 : 5);
