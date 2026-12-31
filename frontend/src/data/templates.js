export const templateYoutubeUrls = {
    'birthday-mosaic': 'https://youtu.be/sAsBHod7KT0',
    'chic-compliment': 'https://www.youtube.com/embed/cwuDs4VQ5xQ?si=_giLVi8XvuVImDew',
    'pearl-glow-birthday': 'https://www.youtube.com/embed/RjLeHn8VCuQ?si=Ccx8tldY8E53-TRi',
    'charming-proposal': '',
    'cherry-blossom-proposal': 'https://www.youtube.com/embed/DhtvCFW4f9E?si=Iz1yeVmx2Nwy43zl',
    'imperial-friendship': '',
    'missing-motif': 'https://www.youtube.com/embed/-wBEIoeJAM4?si=bKXhIIDN7F0e1tLL',
    'heartfelt-remembrance': 'https://www.youtube.com/embed/gm-3UlrpDJA?si=V8lwDO-l4DTYz-EC',
    'happy-new-year': '',
    'royal-wedding-invite': '',
};

export const templates = [

    // =========================================================================
    // ⚠️ DO NOT MODIFY THE BIRTHDAY MOSAIC TEMPLATE ('birthday-mosaic')
    // This template has been explicitly isolated. Its schema, steps, and hash-keys 
    // must remain exactly as they are so that it continues to function perfectly.
    // =========================================================================
    {
        id: 'birthday-mosaic',
        title: "Birthday Mosaic",
        category: "birthday",
        img: "/assets/templates-thumbnails/birthday-mosaic.png",
        desc: "A stunning 3D photo mosaic carousel for the perfect birthday surprise.",
        url: "/templates/birthday/birthday-mosaic/index.html",
        features: [
            { emoji: "✨", text: "Stunning 3D photo mosaic carousel" },
            { emoji: "🎁", text: "Perfect for big birthday surprises" },
            { emoji: "📸", text: "Display 5 of your favorite photos" }
        ],
        steps: [
            { title: "General Settings", fields: ['font_set'] },
            { title: "Birthday Details", fields: ['recipient_name', 'birthday_message'] },
            { title: "Photos", fields: ['mosaic_photos'] }
        ],
        schema: [
            {
                id: 'font_set',
                type: 'select',
                label: 'Font Theme',
                options: [
                    { label: 'Sweet & Fun (Pacifico & Archivo)', value: 'set1' },
                    { label: 'Modern Premium (Outfit & Inter)', value: 'set2' },
                    { label: 'Playful & Sweet (Shantell Sans & Comfortaa)', value: 'set3' },
                    { label: 'Elegant Classic (Playfair & Lora)', value: 'set4' }
                ],
                stateKey: 'selectedFontSet'
            },
            {
                id: 'recipient_name',
                type: 'text',
                label: 'Birthday Person Name',
                placeholder: 'e.g. Rashmii',
                stateKey: 'recipientName',
                maxLength: 20
            },
            {
                id: 'birthday_message',
                type: 'textarea',
                label: 'Birthday Wish',
                placeholder: 'Enter your heartfelt message here...',
                stateKey: 'personalMessage',
                maxLength: 120
            },
            {
                id: 'mosaic_photos',
                type: 'image-gallery',
                label: 'Mosaic Photos',
                description: 'Upload 5 photos for the 3D mosaic carousel.',
                maxCount: 5,
                stateKey: 'images'
            }
        ],
        defaults: {
            selectedFontSet: 'set1',
            recipientName: 'Rashmii',
            personalMessage: 'Remember, you deserve every happiness in the world. Celebrate big and enjoy every moment!',
            images: [
                '/templates/birthday/birthday-mosaic/images/r1.png',
                '/templates/birthday/birthday-mosaic/images/r2.png',
                '/templates/birthday/birthday-mosaic/images/r3.png',
                '/templates/birthday/birthday-mosaic/images/r4.png',
                '/templates/birthday/birthday-mosaic/images/r5.jpg'
            ]
        }
    },
    // =========================================================================
    // ⚠️ DO NOT MODIFY THE CHIC COMPLIMENT TEMPLATE ('chic-compliment')
    // This template has been explicitly isolated. Its schema, steps, and hash-keys 
    // must remain exactly as they are so that it continues to function perfectly.
    // =========================================================================
    {
        id: 'chic-compliment',
        title: "Chic Compliment",
        category: "compliment",
        img: "/assets/templates-thumbnails/chic-compliment.png",
        desc: "A beautiful, premium template for someone special.",
        url: "/templates/compliment/chic-compliment/index.html",
        features: [
            { emoji: "🌸", text: "Elegant and soft aesthetic design" },
            { emoji: "💌", text: "Personalized letter for someone special" },
            { emoji: "🎁", text: "Interactive gift box photo reveal" }
        ],
        steps: [
            { title: "General Settings", fields: ['font_set'] },
            { title: "Photos", fields: ['gift_photos'] },
            { title: "Letter Details", fields: ['letter_header', 'letter_body'] }
        ],
        schema: [
            {
                id: 'font_set',
                type: 'select',
                label: 'Font Theme',
                options: [
                    { label: 'Elegant & Modern', value: 'set1' },
                    { label: 'Playful & Soft', value: 'set2' },
                    { label: 'Classic & Hand-drawn', value: 'set3' }
                ],
                stateKey: 'selectedFontSet'
            },
            {
                id: 'gift_photos',
                type: 'image-gallery',
                label: 'Gift Photos',
                description: 'Upload 4 photos for the gift boxes.',
                maxCount: 4,
                stateKey: 'images'
            },
            {
                id: 'letter_header',
                type: 'text',
                label: 'Letter Header',
                placeholder: 'e.g. To My Cutest Girl,',
                stateKey: 'letterHeader',
                maxLength: 30
            },
            {
                id: 'letter_body',
                type: 'textarea',
                label: 'Letter Body',
                placeholder: 'Type your message...',
                stateKey: 'letterBody',
                maxLength: 400
            }
        ],
        defaults: {
            selectedFontSet: 'set1',
            letterHeader: 'To My Cutest Girl,',
            letterBody: "I just want to say this… you look really beautiful 💖 Your smile is honestly my favorite thing 😊 There’s something so cute and soft about you that I can’t explain 🌸 The way you smile, the way you look… it just stays in my mind ✨ You make everything feel a little better just by being you 💫 I don’t say this enough, but you’re really special to me ❤️",
            images: [
                '/templates/compliment/chic-compliment/images/gifts/gift1.jpg',
                '/templates/compliment/chic-compliment/images/gifts/gift2.jpg',
                '/templates/compliment/chic-compliment/images/gifts/gift3.jpg',
                '/templates/compliment/chic-compliment/images/gifts/gift4.jpg'
            ]
        }
    },
    // =========================================================================
    // ⚠️ DO NOT MODIFY THE PEARL GLOW BIRTHDAY TEMPLATE ('pearl-glow-birthday')
    // This template has been explicitly isolated. Its schema, steps, and hash-keys 
    // must remain exactly as they are so that it continues to function perfectly.
    // =========================================================================
    {
        id: 'pearl-glow-birthday',
        title: "Pearl Glow Birthday",
        category: "birthday",
        img: "/assets/templates-thumbnails/pearl-glow-birthday.png",
        desc: "A premium birthday template with interactive tree and holograhic photo stack.",
        url: "/templates/birthday/pearl-glow-birthday/index.html",
        features: [
            { emoji: "🌳", text: "Interactive memory tree animation" },
            { emoji: "💎", text: "Holographic parallax photo stack" },
            { emoji: "✨", text: "Premium and modern birthday experience" }
        ],
        steps: [
            { title: "General Settings", fields: ['font_set'] },
            { title: "Photos", fields: ['looks_photos'] },
            { title: "Birthday Details", fields: ['letter_header', 'letter_body'] }
        ],
        schema: [
            {
                id: 'font_set',
                type: 'select',
                label: 'Font Theme',
                options: [
                    { label: 'Playful & Sweet', value: 'set1' },
                    { label: 'Modern Premium', value: 'set2' },
                    { label: 'Romantic Classic', value: 'set3' },
                    { label: 'Fun & Energetic', value: 'set4' }
                ],
                stateKey: 'selectedFontSet'
            },
            {
                id: 'looks_photos',
                type: 'image-gallery',
                label: 'Ur Look Photos',
                description: 'Upload 4 photos for the holographic parallax stack.',
                maxCount: 4,
                stateKey: 'images',
                aspect: 280 / 380
            },
            {
                id: 'letter_header',
                type: 'text',
                label: 'Letter Header',
                placeholder: 'e.g. To My Queen...',
                stateKey: 'letterHeader',
                maxLength: 20
            },
            {
                id: 'letter_body',
                type: 'textarea',
                label: 'Letter Body',
                placeholder: 'Type your message...',
                stateKey: 'letterBody',
                maxLength: 250
            }
        ],
        defaults: {
            selectedFontSet: 'set1',
            letterHeader: 'To My Queen...',
            letterBody: "Just like this tree blossomed from a small heart, your love has grown into something more beautiful than I ever imagined.\n\nEvery leaf on this tree represents a sweet memory we've shared. You are my greatest adventure.",
            images: [
                '/templates/birthday/pearl-glow-birthday/images/1.jpg',
                '/templates/birthday/pearl-glow-birthday/images/2.jpg',
                '/templates/birthday/pearl-glow-birthday/images/3.jpg',
                '/templates/birthday/pearl-glow-birthday/images/4.jpg'
            ]
        }
    },
    {
        id: 'charming-proposal',
        title: "Charming Proposal",
        category: "proposal",
        img: "/assets/templates-thumbnails/charming-proposal.png",
        desc: "A stunning, multi-stage proposal experience with a personalized letter and memory gallery.",
        url: "/templates/proposal/charming-proposal/index.html",
        features: [
            { emoji: "💍", text: "Multi-stage romantic proposal journey" },
            { emoji: "📖", text: "Personalized memory gallery with letter" },
            { emoji: "✨", text: "Cinematic storytelling experience" }
        ],
        steps: [
            { title: "General Settings", fields: ['font_set'] },
            { title: "Memory Photos", fields: ['proposal_photos'] },
            { title: "Letter", fields: ['letter_header', 'letter_body'] },
            { title: "Final Details", fields: ['location_name'] }
        ],
        schema: [
            {
                id: 'font_set',
                type: 'select',
                label: 'Font Theme',
                options: [
                    { label: 'Classic Elegance', value: 'set1' },
                    { label: 'Modern Romance', value: 'set2' },
                    { label: 'Sweet & Whimsical', value: 'set3' },
                    { label: 'Vintage Royalty', value: 'set4' }
                ],
                stateKey: 'selectedFontSet'
            },
            {
                id: 'proposal_photos',
                type: 'image-gallery',
                label: 'Memory Photos',
                description: 'Upload 4 photos for the memory gallery.',
                maxCount: 4,
                stateKey: 'images'
            },
            {
                id: 'letter_header',
                type: 'text',
                label: 'Letter Header',
                placeholder: 'e.g. My Dearest,',
                stateKey: 'letterHeader',
                maxLength: 30
            },
            {
                id: 'letter_body',
                type: 'textarea',
                label: 'Letter Body',
                placeholder: 'Type your message...',
                stateKey: 'letterBody',
                maxLength: 340
            },
            {
                id: 'location_name',
                type: 'text',
                label: 'Location of Date',
                placeholder: 'e.g. Taj Hotel',
                stateKey: 'locationName'
            }
        ],
        defaults: {
            selectedFontSet: 'set1',
            letterHeader: 'My Dearest,',
            letterBody: "In your smile, I find my home. You are the first thing I think of when I wake up and the last before I fall asleep. You are my peace, my joy, and the soul I always searched for.\n\nEvery moment with you is a gift I promise to never take for granted. Thank you for being my safe place and the best part of my world. I will cherish you, always.",
            locationName: 'Taj Hotel',
            images: [
                '/templates/proposal/charming-proposal/images/memory1.png',
                '/templates/proposal/charming-proposal/images/memory2.png',
                '/templates/proposal/charming-proposal/images/memory3.png',
                '/templates/proposal/charming-proposal/images/memory4.png'
            ]
        }
    },
    // =========================================================================
    // ⚠️ DO NOT MODIFY THE CHERRY BLOSSOM PROPOSAL TEMPLATE ('cherry-blossom-proposal')
    // This template has been explicitly isolated. Its schema, steps, and hash-keys 
    // must remain exactly as they are so that it continues to function perfectly.
    // =========================================================================
    {
        id: 'cherry-blossom-proposal',
        title: "Cherry Blossom Proposal",
        category: "proposal",
        img: "/assets/templates-thumbnails/cherry-blossom-proposal.png",
        desc: "A breathtaking, interactive cherry blossom proposal featuring emotional transitions and a personalized cinematic letter.",
        url: "/templates/proposal/cherry-blossom-proposal/index.html",
        features: [
            { emoji: "🌸", text: "Interactive cherry blossom romance theme" },
            { emoji: "📖", text: "Fully customizable transitions and letter" },
            { emoji: "📸", text: "Floating memory polaroids with captions" }
        ],
        steps: [
            { title: "General Settings", fields: ['font_set'] },
            { title: "Transition", fields: ['transition_texts'] },
            { title: "Letter", fields: ['letter_header', 'letter_body'] },
            { title: "Memories", fields: ['proposal_photos'] }
        ],
        schema: [
            {
                id: 'font_set',
                type: 'font-select',
                label: 'Font Theme',
                options: [
                    { label: 'Cinematic Premium (Cormorant & Allura)', value: 'set1', preview: 'Aa' },
                    { label: 'Dreamy Luxury (Playfair & Great Vibes)', value: 'set2', preview: 'Aa' },
                    { label: 'Soft Ghibli (DM Serif & Parisienne)', value: 'set3', preview: 'Aa' }
                ],
                stateKey: 'selectedFontSet'
            },
            {
                id: 'transition_texts',
                type: 'text-list',
                label: 'Transition Texts',
                description: 'Customize the 5 romantic buildup lines before the letter.',
                count: 5,
                stateKey: 'transitionTexts'
            },
            {
                id: 'letter_header',
                type: 'text',
                label: 'Letter Header',
                placeholder: 'e.g. FROM YASH✨',
                stateKey: 'letterHeader'
            },
            {
                id: 'letter_body',
                type: 'textarea',
                label: 'Letter Body',
                placeholder: 'Type your romantic message...',
                stateKey: 'letterBody'
            },
            {
                id: 'proposal_photos',
                type: 'image-gallery',
                label: 'Memory Photos',
                description: 'Upload 4 photos and add a beautiful caption for each.',
                maxCount: 4,
                stateKey: 'images',
                hasCaptions: true,
                captionStateKey: 'captions',
                defaultCaptions: [
                    "this smile >>> 🌸",
                    "fav moment. 💞",
                    "blurry but i love it ✨",
                    "my safe place 🏡"
                ]
            }
        ],
        defaults: {
            selectedFontSet: 'set1',
            transitionTexts: [
                "I never meant to fall this hard.",
                "you became my favorite thought.",
                "you’ve been living in my mind rent free.",
                "my heart already chose you. 💞",
                "there’s something I need to tell you. 🌸"
            ],
            letterHeader: "FROM YASH✨",
            letterBody: "Somewhere between our random conversations,\nthe little shared smiles, and the moments\nI kept replaying in my head...\n\nYou quietly became my favorite person.\nI didn't plan for it, but I’m so glad it happened.\nEvery day with you feels like a beautiful dream\nI never want to wake up from.\n\nI've kept these words inside for so long,\nwaiting for the right moment to tell you.\nBut then I realized, there's no perfect time—\nonly the time we have right now.",
            images: [
                '/templates/proposal/cherry-blossom-proposal/memory1.png',
                '/templates/proposal/cherry-blossom-proposal/memory2.png',
                '/templates/proposal/cherry-blossom-proposal/memory3.png',
                '/templates/proposal/cherry-blossom-proposal/memory4.png'
            ],
            captions: [
                "this smile >>> 🌸",
                "fav moment. 💞",
                "blurry but i love it ✨",
                "my comfort person 💖"
            ]
        }
    },
    {
        id: 'imperial-friendship',
        title: "Imperial Friendship",
        category: "friendship",
        img: "/assets/templates-thumbnails/imperial-friendship.png",
        desc: "A premium friendship template with a personalized letter and memory gallery.",
        url: "/templates/friendship/imperial-friendship/index.html",
        features: [
            { emoji: "🤝", text: "Celebrate your bond with a unique letter" },
            { emoji: "📸", text: "Interactive memory album with captions" },
            { emoji: "✨", text: "Clean and modern typography" }
        ],
        steps: [
            { title: "General Settings", fields: ['font_set'] },
            { title: "Letter Details", fields: ['letter_header', 'letter_body', 'nickname'] },
            { title: "Photos & Memories", fields: ['friendship_photos', 'memory_words'] }
        ],
        schema: [
            {
                id: 'font_set',
                type: 'select',
                label: 'Font Theme',
                options: [
                    { label: 'Modern & Clean', value: 'set1' },
                    { label: 'Elegant & Classic (Serif)', value: 'set2' },
                    { label: 'Playful & Personal (Script)', value: 'set3' },
                    { label: 'Compact & Tech (Space Mono)', value: 'set4' }
                ],
                stateKey: 'selectedFontSet'
            },
            {
                id: 'letter_header',
                type: 'text',
                label: 'Letter Header',
                placeholder: 'e.g. Dear Friend,',
                stateKey: 'letterHeader',
                maxLength: 30
            },
            {
                id: 'letter_body',
                type: 'textarea',
                label: 'Letter Body',
                placeholder: 'Type your message...',
                stateKey: 'letterBody',
                maxLength: 400
            },
            {
                id: 'nickname',
                type: 'text',
                label: 'Your Nickname',
                placeholder: 'e.g. Sid',
                stateKey: 'nickname',
                maxLength: 20
            },
            {
                id: 'friendship_photos',
                type: 'grouped-array',
                label: 'Memory Photos & Captions',
                count: 4,
                fields: [
                    {
                        type: 'textarea',
                        label: 'Memory Words',
                        placeholder: 'e.g. Still one of my favorite moments with you.',
                        stateKey: 'memoryWords',
                        maxLength: 400,
                        isScalar: true,
                        showOnlyOnIndex: 3
                    },
                    { type: 'image', label: 'Photo', stateKey: 'images' },
                    { type: 'text', label: 'Caption', stateKey: 'captions', placeholder: 'Enter caption...', maxLength: 40 }
                ]
            }
        ],
        defaults: {
            selectedFontSet: 'set1',
            letterHeader: 'Dear Friend,',
            letterBody: "I still have no idea how I've survived your terrible jokes and endless drama.\n\nFrom our stupid fights to roasting each other relentlessly, it's been pure chaos.\n\nBut honestly? You're the most annoying person I know, yet somehow, my absolute favorite.\n\nSo here's a little trip down memory lane to remind you of the beautiful mess we've made together.",
            nickname: 'Sid',
            captions: [
                "Summer Nights & Laughter ♡",
                "Best Friends Forever ♡",
                "Memories We Made ♡",
                "Always By My Side ♡"
            ],
            memoryWords: '“Still one of my favorite moments with you.”',
            images: [
                '/templates/friendship/imperial-friendship/images/1.jpg',
                '/templates/friendship/imperial-friendship/images/2.jpg',
                '/templates/friendship/imperial-friendship/images/3.jpg',
                '/templates/friendship/imperial-friendship/images/4.jpg'
            ]
        }
    },
    {
        id: 'missing-motif',
        title: "Missing Motif",
        category: "miss-you",
        img: "/assets/templates-thumbnails/missing-motif.png",
        desc: "A moody, emotional template with interactive fog-wiping and polaroid memories.",
        url: "/templates/miss-you/missing-motif/index.html",
        features: [
            { emoji: "🌧️", text: "Moody and emotional rainy window theme" },
            { emoji: "🪟", text: "Interactive fog-wipe memory reveal" },
            { emoji: "🎞️", text: "Polaroid-style nostalgia gallery" }
        ],
        steps: [
            { title: "General Settings", fields: ['font_set'] },
            { title: "Memories", fields: ['memory_photos'] },
            { title: "Letter Details", fields: ['letter_header', 'letter_body'] },
            { title: "Outro", fields: ['outro_group'] }
        ],
        schema: [
            {
                id: 'font_set',
                type: 'font-select',
                label: 'Typography Theme',
                options: [
                    { value: 'set1', label: 'Classic & Elegant', preview: 'Aa' },
                    { value: 'set2', label: 'Modern & Clean', preview: 'Aa' },
                    { value: 'set3', label: 'Soft & Romantic', preview: 'Aa' }
                ],
                stateKey: 'selectedFontSet'
            },
            {
                id: 'memory_photos',
                type: 'image-gallery',
                label: 'Memory Photos',
                description: 'Upload 4 photos and write a short caption for each.',
                maxCount: 4,
                stateKey: 'images',
                hasCaptions: true,
                captionStateKey: 'captions',
                defaultCaptions: [
                    "I remember this day so well.",
                    "I miss your beautiful smile.",
                    "I wish we were together right now.",
                    "Every memory of you makes me happy."
                ]
            },
            {
                id: 'letter_header',
                type: 'text',
                label: 'Letter Header',
                stateKey: 'letterHeader'
            },
            {
                id: 'letter_body',
                type: 'textarea',
                label: 'Letter Body',
                placeholder: 'Type your message...',
                stateKey: 'letterBody'
            },
            {
                id: 'outro_group',
                type: 'text-group',
                label: 'Outro Details',
                description: 'Write your final parting words.',
                fields: [
                    { label: 'Outro Line 1', stateKey: 'outroLine1', placeholder: 'e.g. I miss you every day.' },
                    { label: 'Outro Line 2', stateKey: 'outroLine2', placeholder: 'e.g. I want to see you soon.' },
                    { label: 'Final Words', stateKey: 'outroFinal', placeholder: 'e.g. I love you so much.' },
                    { label: 'Sender Name', stateKey: 'senderName', placeholder: 'e.g. — Yours forever' }
                ]
            }
        ],
        defaults: {
            recipientName: "Hey... are you there?",
            images: [
                '/templates/miss-you/missing-motif/images/memory1.png',
                '/templates/miss-you/missing-motif/images/memory2.png',
                '/templates/miss-you/missing-motif/images/memory3.png',
                '/templates/miss-you/missing-motif/images/memory4.png',
            ],
            captions: [
                "I remember this day so well.",
                "I miss your beautiful smile.",
                "I wish we were together right now.",
                "Every memory of you makes me happy.",
            ],
            letterHeader: "Dear my love,",
            letterBody: "I am sitting here alone and thinking about you. I really wish you were here with me right now. I miss everything about you—your voice, your smile, and how you hold my hand. \n\nBeing away from you is very hard. The days feel so long and quiet without you. I am just waiting for the day when we can meet again.\n\nI just wanted to tell you that I think about you all the time. No matter how far we are, you are the only one in my heart. I miss you so much.\n\nI love you.",
            outroLine1: "I miss you every day.",
            outroLine2: "I want to see you soon.",
            outroFinal: "I love you so much.",
            senderName: "— Yours forever"
        }
    },
    // =========================================================================
    // ⚠️ DO NOT MODIFY THE ANNIVERSARY TEMPLATE ('heartfelt-remembrance')
    // This template has been explicitly isolated. Its schema, steps, and hash-keys 
    // must remain exactly as they are so that it continues to function perfectly.
    // =========================================================================
    {
        id: 'heartfelt-remembrance',
        title: "Heartfelt Remembrance",
        category: "anniversary",
        img: "/assets/templates-thumbnails/heartfelt-remembrance.png",
        desc: "A beautiful, cinematic anniversary memory website crafted with love.",
        url: "/templates/anniversary/heartfelt-remembrance/index.html",
        features: [
            { emoji: "💖", text: "Cinematic romantic memory timeline" },
            { emoji: "🎡", text: "Interactive Spin-the-Wheel activity picker" },
            { emoji: "💌", text: "Heartfelt typing letters and memories" }
        ],
        steps: [
            { title: "General Settings", fields: ['font_set'] },
            { title: "Memory Timeline", fields: ['anniversary_memory_timeline'] },
            { title: "Letter", fields: ['finalLetter'] },
            { title: "Anniversary Details", fields: ['anniversaryDate', 'moments'] }
        ],
        schema: [
            {
                id: 'font_set',
                type: 'select',
                label: 'Font Theme',
                options: [
                    { label: 'Romantic & Playful (Cormorant & Dancing)', value: 'set1' },
                    { label: 'Luxury & Romance (Playfair & Great Vibes)', value: 'set2' },
                    { label: 'Soft & Whimsical (EB Garamond & Alex Brush)', value: 'set3' },
                    { label: 'Vintage Poet (Baskerville & Petit Script)', value: 'set4' }
                ],
                stateKey: 'selectedFontSet'
            },
            {
                id: 'anniversary_date',
                type: 'text',
                label: 'Anniversary Date',
                placeholder: 'e.g. May 14, 2025',
                stateKey: 'anniversaryDate',
                maxLength: 30
            },
            {
                id: 'moments_count',
                type: 'text',
                label: 'Total Moments Count',
                placeholder: 'e.g. 1432',
                stateKey: 'moments',
                maxLength: 10
            },
            {
                id: 'anniversary_memory_timeline',
                type: 'grouped-array',
                label: 'Memory Timeline',
                count: 3,
                fields: [
                    { type: 'image', label: 'Photo', stateKey: 'timelineImages' },
                    { type: 'text', label: 'Date', stateKey: 'memDates', placeholder: 'e.g. Oct 2021', maxLength: 25 },
                    { type: 'text', label: 'Headline', stateKey: 'memHeadlines', placeholder: 'e.g. Our first trip', maxLength: 45 },
                    { type: 'textarea', label: 'Subtext', stateKey: 'memSubtexts', placeholder: 'Type memory details...', maxLength: 120 },
                    { type: 'text', label: 'Bottom Text', stateKey: 'memBottomTexts', placeholder: 'e.g. Best day ever', maxLength: 35 }
                ]
            },
            {
                id: 'final_letter',
                type: 'text-list',
                label: 'Final Typing Letter',
                description: 'Enter the 7 typing lines.',
                count: 7,
                stateKey: 'finalLetter',
                maxLength: 40
            }
        ],
        defaults: {
            selectedFontSet: 'set1',
            anniversaryDate: 'May 14, 2025',
            moments: '1432',
            timelineImages: [
                '/templates/anniversary/heartfelt-remembrance/memory1.png',
                '/templates/anniversary/heartfelt-remembrance/memory2.png',
                '/templates/anniversary/heartfelt-remembrance/memory3.png'
            ],
            memDates: [
                '17 JULY 2024',
                '15 AUGUST 2024',
                '23 SEPTEMBER 2024'
            ],
            memHeadlines: [
                'We were strangers here.',
                'A beautiful moment.',
                'You laughed.'
            ],
            memSubtexts: [
                'Neither of us knew\nthis would become home.',
                'Time stood still when we\nwere together.',
                'And suddenly,\neverything felt lighter.'
            ],
            memBottomTexts: [
                'Little did we know,\nit was the beginning of everything 🤍',
                'A day to remember forever 🤍',
                'The beginning of my favorite place.'
            ],
            finalLetter: [
                'Thank you',
                'for turning ordinary time',
                'into something I never wanted to lose.',
                'For every small moment.',
                'For every difficult one too.',
                "I'd choose this story again.",
                'Every single time.'
            ]
        }
    },
    {
        id: 'happy-new-year',
        title: "Happy New Year",
        category: "festivals",
        img: "/assets/templates-thumbnails/happy-new-year.png",
        desc: "A stunning, cinematic countdown journey celebrating the transition into a New Year with timeline memories and scratch-card promises.",
        url: "/templates/festivals/happy-new-year/index.html",
        features: [
            { emoji: "🎇", text: "Cinematic countdown & real year shifts" },
            { emoji: "📅", text: "Interactive memory timeline carousel" },
            { emoji: "✨", text: "Gold scratch-off promise card" }
        ],
        steps: [
            { title: "General Settings", fields: ['font_set'] },
            { title: "Event Details", fields: ['event_details'] },
            { title: "Memories", fields: ['new_year_memories'] },
            { title: "Letter", fields: ['letter_body'] },
            { title: "Wish Card", fields: ['promise_line'] }
        ],
        schema: [
            {
                id: 'font_set',
                type: 'font-select',
                label: 'Font Theme',
                options: [
                    { label: 'Classic Cinematic (Cormorant & Mrs Saint Delafield)', value: 'set1' },
                    { label: 'Modern Midnight (Playfair & Great Vibes)', value: 'set2' },
                    { label: 'Warm Romance (Lora & Alex Brush)', value: 'set3' }
                ],
                stateKey: 'selectedFontSet'
            },
            {
                id: 'event_details',
                type: 'text-group',
                label: 'Event Details',
                stateKey: 'event_details',
                fields: [
                    {
                        id: 'new_year',
                        label: 'New Year',
                        placeholder: 'e.g. 2026',
                        stateKey: 'newYear',
                        maxLength: 4
                    },
                    {
                        id: 'recipient_label',
                        label: 'Who is the receiver?',
                        placeholder: 'e.g. My Beloved Family',
                        stateKey: 'recipientLabel',
                        maxLength: 20
                    }
                ]
            },
            {
                id: 'new_year_memories',
                type: 'grouped-array',
                label: 'Memories',
                description: 'Add 8 key memories of the year (First 4 appear as classic circles, next 4 as Arch, Polaroid, 4-Photo Collage, and Octagon frames).',
                count: 8,
                fields: [
                    { type: 'text', label: 'Month', stateKey: 'memoryMonths', placeholder: 'e.g. FEB', maxLength: 10 },
                    { type: 'image', label: 'Photo', stateKey: 'memoryImages', cropShape: 'rect' },
                    { type: 'text', label: 'Caption', stateKey: 'memoryCaptions', placeholder: 'e.g. Cold mornings...', maxLength: 80 }
                ]
            },
            {
                id: 'letter_body',
                type: 'textarea',
                label: 'Main Letter Body',
                description: 'Use {oldYear} and {newYear} inside the body text to dynamically inject them.',
                placeholder: 'Type your message...',
                stateKey: 'letterBody',
                maxLength: 290
            },
            {
                id: 'promise_line',
                type: 'textarea',
                label: 'Scratch Card Promise Line',
                description: 'The golden promise line revealed on the Scratch Card stage.',
                placeholder: 'I promise to be the anchor when the waves are high and the lighthouse when the night is dark. Together, we are unstoppable.',
                stateKey: 'promiseLine',
                maxLength: 160
            }
        ],
        defaults: {
            selectedFontSet: 'set1',
            oldYear: '2025',
            newYear: '2026',
            recipientLabel: 'My Beloved Family',
            memoryMonths: ['FEB', 'MAY', 'AUG', 'NOV', 'DEC', 'EVE', 'COLLAGE', 'FOREVER'],
            memoryImages: [
                '/templates/festivals/happy-new-year/memory1.png',
                '/templates/festivals/happy-new-year/memory2.png',
                '/templates/festivals/happy-new-year/memory3.png',
                '/templates/festivals/happy-new-year/memory4.png',
                '/templates/festivals/happy-new-year/memory5.jpg',
                '/templates/festivals/happy-new-year/memory6.jpg',
                '/templates/festivals/happy-new-year/memory7.jpg',
                '/templates/festivals/happy-new-year/memory8.jpg'
            ],
            memoryCaptions: [
                'The year started with quiet promises and cold mornings.',
                'The best conversations always happened after 2 AM.',
                'A weekend that felt like a lifetime in the best way.',
                'And the best is yet to come...',
                'Rainy cafe windows, steaming cups, and effortless laughter.',
                'Sparklers under golden rooftop skies as the city lights woke up.',
                'Four favorite snapshots woven into one unforgettable year.',
                'Standing beneath midnight fireworks, ready for every tomorrow.'
            ],
            letterBody: 'Thank you for being my greatest blessing in {oldYear}. Through every storm and every smile, you were my home.\n\nAs {newYear} begins, I wish you endless joy, warm mornings, and every dream you deserve. 🌻\n\nHappy New Year — here\'s to us, always.\n\nWith all my love,',
            promiseLine: 'I promise to be the anchor when the waves are high and the lighthouse when the night is dark. Together, we are unstoppable.'
        }
    },
    {
        id: 'royal-wedding-invite',
        title: "Kalyana Mandapam",
        category: "others",
        img: "/assets/templates-thumbnails/royal-wedding-invite.jpg",
        desc: "An interactive 6-stage South Indian temple wedding invitation with parchment cover, procession hero, peacock-arch portraits, ceremonies, gallery, and carved countdown.",
        url: "/templates/others/royal-wedding-invite/index.html",
        features: [
            { emoji: "🛕", text: "Sacred parchment cover & temple procession hero" },
            { emoji: "🦚", text: "Peacock-on-arch couple portraits & ceremony cards" },
            { emoji: "⏳", text: "Carved Muhurtham countdown & Google Maps link" }
        ],
        steps: [
            { title: "General Settings", fields: ['font_set'] },
            { title: "Couple & Date", fields: ['couple_details', 'couple_portraits', 'parent_blessings'] },
            { title: "Ceremonies & Note", fields: ['wedding_ceremonies', 'letter_header', 'letter_body'] },
            { title: "Our Journey", fields: ['wedding_story_cards'] },
            { title: "Venue & Countdown", fields: ['venue_details'] }
        ],
        schema: [
            {
                id: 'font_set',
                type: 'select',
                label: 'Font Theme',
                options: [
                    { label: 'Temple Classic (Marcellus & Great Vibes)', value: 'set1' },
                    { label: 'Modern Velvet (Playfair & Alex Brush)', value: 'set2' },
                    { label: 'Chiseled Heritage (Cinzel & Dancing Script)', value: 'set3' },
                    { label: 'Soft Elegance (Lora & Pinyon Script)', value: 'set4' }
                ],
                stateKey: 'selectedFontSet'
            },
            {
                id: 'couple_details',
                type: 'text-group',
                label: 'Couple & Wedding Particulars',
                stateKey: 'couple_details',
                fields: [
                    {
                        id: 'groom_name',
                        label: 'Groom Name',
                        placeholder: 'e.g. Aarav',
                        stateKey: 'groomName',
                        maxLength: 24
                    },
                    {
                        id: 'bride_name',
                        label: 'Bride Name',
                        placeholder: 'e.g. Ananya',
                        stateKey: 'brideName',
                        maxLength: 24
                    },
                    {
                        id: 'wedding_date_label',
                        label: 'Display Date',
                        placeholder: 'e.g. 20 December 2026',
                        stateKey: 'weddingDateLabel',
                        maxLength: 32
                    },
                    {
                        id: 'venue_city',
                        label: 'Wedding City',
                        placeholder: 'e.g. Udaipur, Rajasthan',
                        stateKey: 'venueCity',
                        maxLength: 40
                    }
                ]
            },
            {
                id: 'couple_portraits',
                type: 'image-gallery',
                label: 'Couple Peacock-Arch Portraits',
                description: 'Photo 1 is Groom portrait, Photo 2 is Bride portrait.',
                maxCount: 2,
                stateKey: 'couplePhotos'
            },
            {
                id: 'parent_blessings',
                type: 'text-group',
                label: 'Parents Blessing Lines',
                stateKey: 'parent_blessings',
                fields: [
                    {
                        id: 'groom_parents',
                        label: 'Groom Parents (Son of)',
                        placeholder: 'e.g. Sri Rajeshwar Sharma & Smt. Sunita Sharma',
                        stateKey: 'groomParents',
                        maxLength: 70
                    },
                    {
                        id: 'bride_parents',
                        label: 'Bride Parents (Daughter of)',
                        placeholder: 'e.g. Sri Devendra Verma & Smt. Meenakshi Verma',
                        stateKey: 'brideParents',
                        maxLength: 70
                    }
                ]
            },
            {
                id: 'wedding_ceremonies',
                type: 'grouped-array',
                label: 'Wedding Ceremonies',
                description: 'Customize 3 interactive ceremony cards guests tap to reveal.',
                count: 3,
                fields: [
                    { type: 'text', label: 'Ceremony Name', stateKey: 'ceremonyNames', placeholder: 'e.g. Haldi & Mehendi', maxLength: 35 },
                    { type: 'text', label: 'Date & Time', stateKey: 'ceremonyTimes', placeholder: 'e.g. Dec 19, 2026 • 11:00 AM', maxLength: 40 },
                    { type: 'text', label: 'Venue', stateKey: 'ceremonyVenues', placeholder: 'e.g. Courtyard Lawn, Udaipur', maxLength: 55 }
                ]
            },
            {
                id: 'letter_header',
                type: 'text',
                label: 'Invitation Heading',
                placeholder: 'e.g. With the blessings of our families,',
                stateKey: 'letterHeader',
                maxLength: 50
            },
            {
                id: 'letter_body',
                type: 'textarea',
                label: 'Invitation Message',
                placeholder: 'Write your heartfelt wedding invitation note...',
                stateKey: 'letterBody',
                maxLength: 320
            },
            {
                id: 'wedding_story_cards',
                type: 'grouped-array',
                label: 'Couple Journey Gallery',
                description: 'Add 3 couple photos and short milestones.',
                count: 3,
                fields: [
                    { type: 'image', label: 'Photo', stateKey: 'storyImages' },
                    { type: 'text', label: 'Milestone Title', stateKey: 'storyTitles', placeholder: 'e.g. First Glance', maxLength: 32 },
                    { type: 'textarea', label: 'Short Caption', stateKey: 'storyCaptions', placeholder: 'Share a short memory...', maxLength: 140 }
                ]
            },
            {
                id: 'venue_details',
                type: 'text-group',
                label: 'Countdown & Mandapam Venue',
                stateKey: 'venue_details',
                fields: [
                    {
                        id: 'wedding_countdown',
                        label: 'Countdown Date & Time',
                        placeholder: 'e.g. 2026-12-20T19:00:00',
                        stateKey: 'weddingCountdown',
                        maxLength: 32
                    },
                    {
                        id: 'main_venue',
                        label: 'Main Mandapam Venue',
                        placeholder: 'e.g. The Taj Lake Palace, Udaipur, Rajasthan',
                        stateKey: 'mainVenue',
                        maxLength: 90
                    },
                    {
                        id: 'map_url',
                        label: 'Google Maps Link (Optional)',
                        placeholder: 'https://maps.google.com/?q=...',
                        stateKey: 'mapUrl',
                        maxLength: 200
                    }
                ]
            }
        ],
        defaults: {
            selectedFontSet: 'set1',
            groomName: 'Aarav',
            brideName: 'Ananya',
            weddingDateLabel: '20 December 2026',
            venueCity: 'Udaipur, Rajasthan',
            couplePhotos: [
                '/templates/others/royal-wedding-invite/groom.jpg',
                '/templates/others/royal-wedding-invite/bride.jpg'
            ],
            groomParents: 'Sri Rajeshwar Sharma & Smt. Sunita Sharma',
            brideParents: 'Sri Devendra Verma & Smt. Meenakshi Verma',
            ceremonyNames: [
                'Haldi & Mehendi',
                'Sangeet Celebration',
                'Shubh Muhurtham'
            ],
            ceremonyTimes: [
                'Dec 19, 2026 • 11:00 AM',
                'Dec 19, 2026 • 7:30 PM',
                'Dec 20, 2026 • 7:00 PM'
            ],
            ceremonyVenues: [
                'Courtyard Lawn, Udaipur',
                'Crystal Ballroom, Udaipur',
                'Grand Mandap, Lake Palace'
            ],
            letterHeader: 'With the blessings of our families,',
            letterBody: 'Together with our parents, we joyfully invite you to grace our sacred wedding celebrations with your presence and blessings.\n\nYour warmth and wishes will make this auspicious union truly unforgettable.',
            storyImages: [
                '/templates/others/royal-wedding-invite/story1.jpg',
                '/templates/others/royal-wedding-invite/story2.jpg',
                '/templates/others/royal-wedding-invite/story3.jpg'
            ],
            storyTitles: [
                'First Glance',
                'The Promise',
                'Forever Begins'
            ],
            storyCaptions: [
                'A quiet evening conversation that felt like we had known each other for lifetimes.',
                'Surrounded by warm lights and family smiles, we said yes to forever.',
                'Counting down the days until we walk around the sacred fire together.'
            ],
            weddingCountdown: '2026-12-20T19:00:00',
            mainVenue: 'The Taj Lake Palace, Udaipur, Rajasthan',
            mapUrl: 'https://maps.google.com/?q=Taj+Lake+Palace+Udaipur'
        }
    }
];
