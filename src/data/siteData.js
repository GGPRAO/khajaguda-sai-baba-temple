// ============================================================
// EDITABLE SITE CONTENT
// Replace every value marked [OFFICIAL DETAILS NEEDED] with the
// temple's confirmed information. No real names, phone numbers,
// bank details or addresses have been invented in this file.
// ============================================================

export const temple = {
  name: 'Khajaguda Sai Baba Temple',
  tagline: 'Om Sai Ram',
  place: 'Khajaguda',
  address: '[OFFICIAL DETAILS NEEDED] Temple address, Khajaguda',
  phone: '[OFFICIAL DETAILS NEEDED] +91 XXXXX XXXXX',
  email: '[OFFICIAL DETAILS NEEDED] temple@example.org',
  mapsQuery: 'Khajaguda Sai Baba Temple',
  timings: [
    { label: 'Morning Darshan', time: '[Confirm] 6:00 AM – 12:00 PM' },
    { label: 'Evening Darshan', time: '[Confirm] 4:00 PM – 9:00 PM' },
    { label: 'Thursday Annadanam', time: 'Every Thursday – [Confirm serving time]' },
  ],
};

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'annadanam', label: 'Annadanam' },
  { id: 'about', label: 'About' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'donate', label: 'Donate' },
  { id: 'contact', label: 'Contact' },
];

export const teachings = [
  { title: 'Shraddha & Saburi', text: 'Faith and patience — Baba taught devotees to hold both through every hardship.' },
  { title: 'Sabka Malik Ek', text: '“One God governs all.” Baba welcomed every devotee, of every faith, with equal love.' },
  { title: 'Service to the Hungry', text: 'Feeding the hungry was central to Baba’s life in Shirdi — the spirit behind Annadanam.' },
  { title: 'Do Good, Be Good', text: 'Simple living, honest work, and kindness to all beings, without expectation of return.' },
];

export const dailyActivities = [
  { time: 'Early Morning', activity: 'Kakad Aarti & temple opening', note: '[Confirm timings]' },
  { time: 'Morning', activity: 'Darshan, abhishekam & archana', note: '[Confirm]' },
  { time: 'Midday', activity: 'Madhyana Aarti', note: '[Confirm]' },
  { time: 'Evening', activity: 'Dhoop Aarti, bhajans & darshan', note: '[Confirm]' },
  { time: 'Night', activity: 'Shej Aarti & temple closing', note: '[Confirm]' },
  { time: 'Every Thursday', activity: 'Special seva & Annadanam for all devotees', note: 'See Annadanam page' },
];

// Previous / upcoming Annadanam — replace with real dates & counts.
export const annadanamEvents = {
  previous: [
    { title: 'Previous Thursday Annadanam', detail: '[OFFICIAL DETAILS NEEDED] Date, devotees served and photos to be added by the temple office.' },
    { title: 'Previous Thursday Annadanam', detail: '[OFFICIAL DETAILS NEEDED] Date, devotees served and photos to be added by the temple office.' },
    { title: 'Festival Annadanam', detail: '[OFFICIAL DETAILS NEEDED] Festival name, date and details to be confirmed.' },
  ],
  upcoming: [
    { title: 'This Thursday – Annadanam Seva', detail: 'All devotees are warmly invited. [Confirm serving time & venue within temple premises.]' },
    { title: 'Next Thursday – Annadanam Seva', detail: 'Volunteers welcome for cooking and serving. Contact the temple office to join.' },
    { title: 'Sponsor a Thursday', detail: 'Devotees may sponsor ingredients for a Thursday. See the Donate page.' },
  ],
};

// Leadership — placeholders only. Add real photo, name & bio after confirmation.
export const leadership = [
  { role: 'Chairman', name: '[Name to be added]', initials: 'CH', bio: '[OFFICIAL DETAILS NEEDED] Short biography of the Chairman to be added here.', duties: 'Overall temple administration, devotee welfare and trust decisions.' },
  { role: 'Director', name: '[Name to be added]', initials: 'D1', bio: '[OFFICIAL DETAILS NEEDED] Short biography to be added here.', duties: 'Annadanam Seva coordination and Thursday arrangements.' },
  { role: 'Director', name: '[Name to be added]', initials: 'D2', bio: '[OFFICIAL DETAILS NEEDED] Short biography to be added here.', duties: 'Temple development, maintenance and festivals.' },
  { role: 'Director', name: '[Name to be added]', initials: 'D3', bio: '[OFFICIAL DETAILS NEEDED] Short biography to be added here.', duties: 'Accounts, donations and devotee services.' },
  { role: 'Director', name: '[Name to be added]', initials: 'D4', bio: '[OFFICIAL DETAILS NEEDED] Short biography to be added here.', duties: 'Volunteer coordination and community outreach.' },
  { role: 'Director', name: '[Name to be added]', initials: 'D5', bio: '[OFFICIAL DETAILS NEEDED] Short biography to be added here.', duties: 'Cultural programmes, bhajans and special sevas.' },
];

export const galleryCategories = ['All', 'Sai Baba Photos', 'Temple Photos', 'Thursday Annadanam', 'Devotees & Volunteers', 'Festivals & Celebrations', 'Videos'];

// Artwork placeholders (SVG scenes). Replace `scene` with a real photo path
// e.g. image: 'images/annadanam-1.jpg' placed in public/images/.
export const galleryItems = [
  { id: 1, category: 'Sai Baba Photos', title: 'Sai Baba Blessing', scene: 'baba', type: 'image' },
  { id: 2, category: 'Sai Baba Photos', title: 'Divine Golden Light', scene: 'light', type: 'image' },
  { id: 3, category: 'Temple Photos', title: 'Temple Gopuram', scene: 'temple', type: 'image' },
  { id: 4, category: 'Temple Photos', title: 'Temple Arch & Diyas', scene: 'diya', type: 'image' },
  { id: 5, category: 'Thursday Annadanam', title: 'Cooking for Devotees', scene: 'cooking', type: 'image' },
  { id: 6, category: 'Thursday Annadanam', title: 'Serving Annadanam', scene: 'serving', type: 'image' },
  { id: 7, category: 'Devotees & Volunteers', title: 'Volunteers in Seva', scene: 'volunteers', type: 'image' },
  { id: 8, category: 'Devotees & Volunteers', title: 'Devotees at Darshan', scene: 'devotees', type: 'image' },
  { id: 9, category: 'Festivals & Celebrations', title: 'Festival Flowers', scene: 'festival', type: 'image' },
  { id: 10, category: 'Festivals & Celebrations', title: 'Deepam Celebration', scene: 'deepam', type: 'image' },
  { id: 11, category: 'Videos', title: 'Thursday Annadanam – Video', scene: 'serving', type: 'video' },
  { id: 12, category: 'Videos', title: 'Temple Aarti – Video', scene: 'diya', type: 'video' },
];

export const donationPurposes = [
  { id: 'annadanam', title: 'Annadanam Seva', text: 'Sponsor ingredients and serving for a Thursday Annadanam. Feeding devotees in Baba’s name.', icon: '🍚' },
  { id: 'development', title: 'Temple Development', text: 'Support temple maintenance, facilities for devotees and future development works.', icon: '🛕' },
  { id: 'general', title: 'General Donation', text: 'Offer any amount towards daily sevas, flowers, oil for diyas and temple upkeep.', icon: '🪔' },
];
