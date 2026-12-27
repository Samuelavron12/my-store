// ─────────────────────────────────────────────────────────────────────────────
//  YOUR APPS LIVE HERE.  To publish a new app: copy one block, change the text,
//  drop the file in /downloads (or paste a GitHub Releases link), save. Done.
//
//  status:  'available'  → green Download button
//           'soon'       → greyed "Coming soon" button
//  file:    'downloads/your-app.apk'   OR a full link, e.g.
//           'https://github.com/YOU/pulse-track/releases/latest/download/pulse-track.apk'
// ─────────────────────────────────────────────────────────────────────────────
window.APPS = [
  {
    id: 'pulse-track',
    name: 'Pulse Track',
    tagline: 'Free stock, sales and supplier manager for small businesses.',
    points: ['Spots products running low and tells you which supplier to call', 'One tap to WhatsApp or call a supplier', 'Works offline and syncs later'],
    platform: 'Android',
    version: '1.0',
    size: '',                       // e.g. '9 MB' — fill in after you build
    status: 'available',
    file: 'downloads/pulse-track.apk',
    icon: 'pulse',
  },
  {
    id: 'j-launcher',
    name: 'J Launcher',
    tagline: 'A futuristic home screen that looks like a control panel.',
    points: ['Live animated graphics and your own wallpaper', 'PIN-protected hidden apps', 'Music widget and a configurable app drawer'],
    platform: 'Android',
    version: '1.0',
    size: '',
    status: 'available',
    file: 'downloads/j-launcher.apk',
    icon: 'j',
  },
  {
    id: 'stride',
    name: 'Stride',
    tagline: 'Track anything from habits, study hours, savings, project, notes, and to do lists.',
    points: ['improved user interface, works  fully offline without the need for mobile network, and it also send you reminders'],
    platform: 'Android',
    version: '1.0',
    size: '',
    status: 'available',
    file: 'downloads/stride.apk',
    icon: 's',
  },
  {
    id: 'j-ai',
    name: 'SAM AI',
    tagline: 'A voice assistant for your PC. Say a command, it happens.',
    points: ['Opens apps and websites by voice', 'Types what you say into any editor', 'Starts with Windows and stays light'],
    platform: 'Windows',
    version: '',
    size: '',
    status: 'soon',                 // change to 'available' once the file is in /downloads
    file: 'downloads/j-ai-setup.zip',
    icon: 'ai',
  },
];

// Empty workshop slots shown after your apps. Set to 0 to hide.
window.OPEN_SLOTS = 1;
