// ============================================================================
// DATA FOR "THE LITTLE BOUTIQUE — MADE JUST FOR RISHIKA"
// ============================================================================

export const BOUTIQUE_ZONES = [
  { id: 'floor', label: 'Shop Floor', cam: [0, 1.85, 6.2], look: [0, 1.45, 0] },
  { id: 'pretty', label: 'Pretty Things', cam: [-2.6, 1.85, 3.6], look: [-3.2, 1.5, -1.5] },
  { id: 'cozy', label: 'Cozy Corner', cam: [-1.4, 1.85, 2.2], look: [-2.2, 1.5, -3.4] },
  { id: 'sweetheart', label: 'Sweetheart', cam: [1.5, 1.85, 2.3], look: [2.2, 1.4, -3.3] },
  { id: 'princess', label: 'Princess', cam: [2.7, 1.85, 3.6], look: [3.2, 1.55, -1.4] },
  { id: 'memories', label: 'Memories', cam: [0, 2.0, 2.5], look: [0, 1.8, -3.8] },
  { id: 'wrapping', label: 'Wrap a Gift', cam: [0.8, 1.75, 4.1], look: [1.6, 1.1, 1.0] },
  { id: 'mirror', label: 'Mirror', cam: [-1.1, 1.8, 4.2], look: [-2.7, 1.5, 1.2] },
];

export const BOUTIQUE_COLLECTIONS = {
  pretty: {
    id: 'pretty',
    title: 'The Pretty Things Collection',
    subtitle: 'Picked this because I think you’d look adorable with it.',
    items: [
      { id: 'bow', name: 'Silk Satin Bow', icon: '🎀', note: 'Picked this because I think you’d look adorable with it.' },
      { id: 'clip', name: 'Pearl Hair Clip', icon: '🪷', note: 'Picked this because I think you’d look adorable with it.' },
      { id: 'bracelet', name: 'Champagne Bracelet', icon: '✨', note: 'Something delicate for your wrist, Baby.' },
      { id: 'pearls', name: 'Blush Pearl Studs', icon: '🤍', note: 'Soft, classic, and effortlessly pretty—just like you.' },
      { id: 'bag', name: 'Mini Quilted Handbag', icon: '👜', note: 'Picked this because I think you’d look adorable with it.' },
      { id: 'ribbon', name: 'Velvet Hair Ribbon', icon: '🌸', note: 'A little ribbon for my favourite girl.' },
    ],
  },
  cozy: {
    id: 'cozy',
    title: 'The Cozy Collection',
    subtitle: 'Because my favourite cold girl deserves all the warmth.',
    items: [
      { id: 'sweater', name: 'Oversized Knit Sweater', icon: '🧶', note: 'Soft enough to keep every bit of winter out, Babygurll.' },
      { id: 'scarf', name: 'Cashmere Blush Scarf', icon: '🧣', note: 'Wrapped around you so your neck never gets cold.' },
      { id: 'socks', name: 'Fluffy Winter Socks', icon: '🧦', note: 'For warm toes on the coldest evenings.' },
      { id: 'teddy', name: 'Plush Boutique Teddy', icon: '🧸', note: 'Holding a tiny note: "No cold hands allowed! ♡"' },
      { id: 'blanket', name: 'Cream Knit Blanket', icon: '☁️', note: 'Because my favourite cold girl deserves all the warmth.' },
    ],
  },
  sweetheart: {
    id: 'sweetheart',
    title: 'The Sweetheart Collection',
    subtitle: 'Little treats sweeter than words.',
    items: [
      { id: 'choco', name: 'Artisan Chocolate Box', icon: '🍫', note: 'Note tucked underneath: "You’re sweeter than every piece in here."' },
      { id: 'cookie', name: 'Heart Sugar Cookies', icon: '🍪', note: 'Baked with extra warmth, just for your smile.' },
      { id: 'cupcake', name: 'Rose-Vanilla Cupcake', icon: '🧁', note: 'A tiny celebration just for existing, Cutue.' },
      { id: 'macaron', name: 'Parisian Rose Macarons', icon: '🩷', note: 'Delicate, sweet, and impossible not to adore.' },
      { id: 'cocoa', name: 'Velvet Hot Chocolate', icon: '☕', note: 'Warm marshmallows & zero cold days.' },
    ],
  },
  princess: {
    id: 'princess',
    title: 'The Princess Collection',
    subtitle: 'Not that you need a crown, Princess. But I thought this section needed one.',
    items: [
      { id: 'tiara', name: 'Crystal Pearl Tiara', icon: '👑', note: 'Not that you need a crown, Princess. But I thought this section needed one.' },
      { id: 'necklace', name: 'Delicate Gold Pendant', icon: '📿', note: 'Meant to rest close to your heart.' },
      { id: 'earrings', name: 'Sparkling Drop Earrings', icon: '✨', note: 'To catch the light every time you turn your head.' },
      { id: 'perfume', name: 'Rose & Vanilla Eau de Parfum', icon: '🧴', note: 'A soft spritz of warmth, roses, and golden evenings.' },
      { id: 'jbox', name: 'Velvet Jewellery Box', icon: '💍', note: 'Hidden compliment inside: "You outshine everything in this case."' },
    ],
  },
  memories: {
    id: 'memories',
    title: 'The Memory Collection',
    subtitle: 'Miniature framed memories of my favourite person & us.',
    photos: [
      { src: '/photos/photo-02.jpg', caption: 'My prettiest girl.' },
      { src: '/photos/photo-03.jpg', caption: 'Right where I always want to be.' },
      { src: '/photos/photo-06.jpg', caption: 'My Apsaraaaa.' },
      { src: '/photos/photo-08.jpg', caption: 'The safest place in the world.' },
      { src: '/photos/photo-09.jpg', caption: 'My favourite hand to hold.' },
      { src: '/photos/photo-13.jpg', caption: 'A picture I could look at forever.' },
      { src: '/photos/photo-14.jpg', caption: 'Even a flower looks lucky next to you.' },
      { src: '/photos/photo-15.jpg', caption: 'Looking at you is my favourite habit.' },
    ],
  },
};

export const WRAPPING_OPTIONS = {
  boxes: [
    { id: 'blush', label: 'Blush Velvet', color: '#f2c4cf' },
    { id: 'ivory', label: 'Warm Ivory', color: '#f8efe2' },
    { id: 'champagne', label: 'Champagne Gold', color: '#e6cfa3' },
  ],
  papers: [
    { id: 'rose', label: 'Blush Rose', color: '#f5cfd8' },
    { id: 'cream', label: 'Parisian Cream', color: '#fdf6eb' },
    { id: 'gold', label: 'Champagne Stripe', color: '#ebd7b2' },
  ],
  ribbons: [
    { id: 'pink-satin', label: 'Pink Satin', color: '#d97c93' },
    { id: 'cream-silk', label: 'Cream Silk', color: '#e5d4be' },
    { id: 'gold-trim', label: 'Champagne Gold', color: '#c9a15d' },
  ],
  bows: [
    { id: 'classic', label: 'Classic Satin Bow' },
    { id: 'pearl', label: 'Pearl-Center Bow' },
    { id: 'double', label: 'Double Ribbon Bow' },
  ],
  cards: [
    'For my favourite cold girl — stay warm always ♡',
    'Just a little reminder that you are deeply adored, Princess.',
    'Picked and wrapped with all my love, for Rishika ♡',
  ],
};

export const BOUTIQUE_SECRETS = [
  { id: 'doorbell', label: 'Boutique Doorbell', message: 'Ding-a-ling! The shop only opens for one girl: Rishika ♡' },
  { id: 'teddy-note', label: 'Teddy’s Tiny Note', message: 'Teddy whispers: "He talks about how cute you are all the time."' },
  { id: 'jewellery-compliment', label: 'Jewellery Box Secret', message: 'Hidden inside: "You’re prettier than anything behind this glass."' },
  { id: 'ribbon-secret', label: 'Satin Ribbon Note', message: 'Tied in the ribbon: "Every little detail here was made for your smile."' },
  { id: 'shelf-heart', label: 'Engraved Shelf Heart', message: 'Carved softly into the wood: "D ♡ R — always."' },
  { id: 'book-photo', label: 'Photo Inside Boutique Book', message: 'A secret Polaroid tucked between pages: my favourite face ♡' },
  { id: 'choco-note', label: 'Under the Chocolate Box', message: 'Note underneath: "You deserve sweetness on every ordinary day."' },
  { id: 'mirror-double', label: 'Mirror Double-Tap Secret', message: 'Glowing in the glass: "Still the prettiest girl I have ever seen, Apsaraaaa."' },
  { id: 'perfume-spritz', label: 'Perfume Bottle Spritz', message: 'Scent notes: Warmth, winter roses, and all my love for you.' },
  { id: 'boutique-buddy', label: 'Little Boutique Wave', message: 'The tiny shopkeeper waves: "Welcome back anytime, Babygurll! ♡"' },
];
