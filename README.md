# Otherside Events Calendar 🌌

A beautiful space-themed calendar website for Otherside events featuring recurring Web3 and NFT events with automatic timezone conversion.

## Features

- 🎨 **Space-themed design** with starfield background and glowing effects
- 📅 **Continuous scroll calendar** with sticky date navigation
- 🌍 **Automatic timezone conversion** - events display in viewer's local timezone
- ⏰ **Google Calendar integration** - one-click "Remind Me" functionality
- 🎮 **Recurring events** including:
  - GLYDE THURSDAY (every Thursday)
  - OTHERGAMES EVENT 11 (every Saturday)
  - PAPICHULO (every Sunday)
- 📱 **Fully responsive** design

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Unsplash for images

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or pnpm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd otherside-events-calendar
```

2. Install dependencies:
```bash
npm install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
pnpm dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
# or
pnpm build
```

The build output will be in the `dist` directory.

## Deploying to Vercel

### Option 1: Deploy with Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Run deploy command:
```bash
vercel
```

3. Follow the prompts to deploy

### Option 2: Deploy via GitHub

1. Push your code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com)
3. Click "Add New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Vite and configure the build settings
6. Click "Deploy"

### Build Settings (Vercel auto-configures these)

- **Framework Preset:** Vite
- **Build Command:** `npm run build` or `pnpm build`
- **Output Directory:** `dist`
- **Install Command:** `npm install` or `pnpm install`

## Customizing Events

Edit the `allEvents` array in `/src/app/App.tsx` to add/modify events:

```typescript
const allEvents: Event[] = [
  {
    id: 1,
    date: '19/12/25',  // DD/MM/YY format
    dayName: 'Friday',
    time: '18:00',     // 24-hour format
    timezone: 'UTC',   // IANA timezone (e.g., 'America/New_York', 'Europe/London')
    image: eventImages[0],
    title: 'YOUR EVENT TITLE',
    description: 'Event description here',
    hostedBy: 'Host Name'
  },
  // ... more events
];
```

### Supported Timezones

Use IANA timezone identifiers:
- `UTC` - Coordinated Universal Time
- `America/New_York` - Eastern Time (EST/EDT)
- `America/Los_Angeles` - Pacific Time (PST/PDT)
- `Europe/London` - British Time (GMT/BST)
- `Asia/Tokyo` - Japan Time (JST)
- [Full list of timezones](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)

## Project Structure

```
/
├── src/
│   ├── app/
│   │   ├── App.tsx              # Main app component with events data
│   │   ├── components/
│   │   │   └── EventCard.tsx    # Event card component
│   │   └── utils/
│   │       └── timezone.ts      # Timezone conversion utilities
│   ├── styles/
│   │   ├── index.css            # Main styles
│   │   ├── theme.css            # Theme tokens
│   │   └── fonts.css            # Font imports
│   └── main.tsx                 # App entry point
├── index.html                   # HTML template
├── vite.config.ts              # Vite configuration
└── package.json                # Dependencies
```

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please open an issue on GitHub.

---

Built with ❤️ for the Otherside community
