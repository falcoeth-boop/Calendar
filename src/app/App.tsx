import { useState, useEffect, useRef } from 'react';
import { EventCard } from './components/EventCard';

interface Event {
  id: number;
  image: string;
  title: string;
  description: string;
  hostedBy: string;
  time: string;
  date: string;
  dayName: string;
  timezone: string; // IANA timezone identifier (e.g., "America/New_York", "UTC", "Europe/London")
}

// Event images from Unsplash
const eventImages = [
  'https://images.unsplash.com/photo-1681673819379-a183d9acf860?w=800&q=80', // space nebula
  'https://images.unsplash.com/photo-1739184523594-564cb9b61126?w=800&q=80', // futuristic gaming
  'https://images.unsplash.com/photo-1590285836796-f772deafabfc?w=800&q=80', // blockchain tech
  'https://images.unsplash.com/photo-1654183818269-22495f928eb1?w=800&q=80', // nft art
  'https://images.unsplash.com/photo-1728571195318-f35263636baa?w=800&q=80', // metaverse
  'https://images.unsplash.com/photo-1644343262170-e40d72e19a84?w=800&q=80', // crypto network
];

const allEvents: Event[] = [
  // Friday 19/12/25
  {
    id: 1,
    date: '19/12/25',
    dayName: 'Friday',
    time: '18:00',
    image: eventImages[0], // space nebula
    title: 'NFT GENESIS DROP',
    description: 'Exclusive mint event for the latest Otherside NFT collection. Be among the first to own rare digital artifacts from the metaverse.',
    hostedBy: 'OtherDeed Collective',
    timezone: 'UTC'
  },
  {
    id: 2,
    date: '19/12/25',
    dayName: 'Friday',
    time: '20:00',
    image: eventImages[1], // futuristic gaming
    title: 'BLOCKCHAIN BUILDERS WORKSHOP',
    description: 'Learn to build decentralized applications on the Otherside blockchain. Hands-on coding session with expert developers.',
    hostedBy: 'Web3 Academy',
    timezone: 'UTC'
  },
  // Saturday 20/12/25
  {
    id: 3,
    date: '20/12/25',
    dayName: 'Saturday',
    time: '15:00',
    image: eventImages[2], // blockchain tech
    title: 'OTHERGAMES EVENT 11',
    description: 'Epic gaming tournament featuring the best players across multiple game modes. Compete for exclusive NFT prizes and glory.',
    hostedBy: 'Jay B & The OtherGames Squad',
    timezone: 'UTC'
  },
  {
    id: 4,
    date: '20/12/25',
    dayName: 'Saturday',
    time: '19:00',
    image: eventImages[3], // nft art
    title: 'VIRTUAL LAND SALE',
    description: 'Claim your piece of the Otherside with prime virtual real estate. Limited plots available in the newest expansion zone.',
    hostedBy: 'Otherside Realty',
    timezone: 'UTC'
  },
  // Sunday 21/12/25
  {
    id: 5,
    date: '21/12/25',
    dayName: 'Sunday',
    time: '20:00',
    image: eventImages[0], // space nebula
    title: 'PAPICHULO',
    description: 'The wildest Sunday party in the Otherside. Exclusive vibes, legendary DJs, and unforgettable moments every week.',
    hostedBy: 'The Sunday Society',
    timezone: 'UTC'
  },
  // Monday 22/12/25 - NO EVENTS (will be greyed out)
  
  // Tuesday 23/12/25
  {
    id: 8,
    date: '23/12/25',
    dayName: 'Tuesday',
    time: '18:00',
    image: eventImages[3], // nft art
    title: 'METAVERSE TOWN HALL',
    description: 'Join the community discussion about the future of the Otherside. Share ideas, vote on proposals, and shape our virtual world.',
    hostedBy: 'The Council',
    timezone: 'UTC'
  },
  // Wednesday 24/12/25
  {
    id: 9,
    date: '24/12/25',
    dayName: 'Wednesday',
    time: '16:00',
    image: eventImages[0], // space nebula
    title: 'WEB3 GAMING EXPO',
    description: 'Experience the future of gaming with play-to-earn mechanics, NFT integration, and blockchain-powered gameplay.',
    hostedBy: 'GameFi Alliance',
    timezone: 'UTC'
  },
  // Thursday 25/12/25
  {
    id: 10,
    date: '25/12/25',
    dayName: 'Thursday',
    time: '21:00',
    image: eventImages[0], // space nebula
    title: 'GLYDE THURSDAY',
    description: 'The ultimate weekly nightlife experience in the Otherside. Dance to cutting-edge beats and connect with the community in style.',
    hostedBy: 'cryptocowboy & holy falco (NightGlyders)',
    timezone: 'UTC'
  },
  // Friday 26/12/25
  {
    id: 11,
    date: '26/12/25',
    dayName: 'Friday',
    time: '19:00',
    image: eventImages[2], // blockchain tech
    title: 'DEFI YIELD FARMING 101',
    description: 'Maximize your crypto earnings through decentralized finance protocols. Learn the strategies that actually work.',
    hostedBy: 'Yield Seekers Union',
    timezone: 'UTC'
  },
  // Saturday 27/12/25
  {
    id: 12,
    date: '27/12/25',
    dayName: 'Saturday',
    time: '15:00',
    image: eventImages[3], // nft art
    title: 'OTHERGAMES EVENT 11',
    description: 'Epic gaming tournament featuring the best players across multiple game modes. Compete for exclusive NFT prizes and glory.',
    hostedBy: 'Jay B & The OtherGames Squad',
    timezone: 'UTC'
  },
  // Sunday 28/12/25
  {
    id: 13,
    date: '28/12/25',
    dayName: 'Sunday',
    time: '20:00',
    image: eventImages[0], // space nebula
    title: 'PAPICHULO',
    description: 'The wildest Sunday party in the Otherside. Exclusive vibes, legendary DJs, and unforgettable moments every week.',
    hostedBy: 'The Sunday Society',
    timezone: 'UTC'
  },
  // Monday 29/12/25
  {
    id: 14,
    date: '29/12/25',
    dayName: 'Monday',
    time: '18:00',
    image: eventImages[1], // futuristic gaming
    title: 'NFT COMMUNITY SHOWCASE',
    description: 'Spotlight on emerging NFT artists and collectors. Discover hidden gems and support the next generation of creators.',
    hostedBy: 'Otherside Creatives',
    timezone: 'UTC'
  },
  // Tuesday 30/12/25
  {
    id: 15,
    date: '30/12/25',
    dayName: 'Tuesday',
    time: '17:00',
    image: eventImages[2], // blockchain tech
    title: 'DAO GOVERNANCE MEETING',
    description: 'Vote on crucial proposals affecting the future of our decentralized community. Your voice matters in shaping the Otherside.',
    hostedBy: 'Otherside DAO',
    timezone: 'UTC'
  },
  // Wednesday 31/12/25
  {
    id: 16,
    date: '31/12/25',
    dayName: 'Wednesday',
    time: '20:00',
    image: eventImages[3], // nft art
    title: 'YEAR-END NFT GALA',
    description: 'Celebrate an incredible year in the metaverse with exclusive NFT drops, live performances, and community awards.',
    hostedBy: 'Metaverse Events Co.',
    timezone: 'UTC'
  },
  {
    id: 17,
    date: '31/12/25',
    dayName: 'Wednesday',
    time: '23:00',
    image: eventImages[0], // space nebula
    title: 'NEW YEARS EVE BASH',
    description: 'Ring in the new year with the biggest celebration in the Otherside. Fireworks, exclusive drops, and non-stop entertainment.',
    hostedBy: 'Celebration Committee',
    timezone: 'UTC'
  },
  // Thursday 01/01/26
  {
    id: 18,
    date: '01/01/26',
    dayName: 'Thursday',
    time: '21:00',
    image: eventImages[0], // space nebula
    title: 'GLYDE THURSDAY',
    description: 'The ultimate weekly nightlife experience in the Otherside. Dance to cutting-edge beats and connect with the community in style.',
    hostedBy: 'cryptocowboy & holy falco (NightGlyders)',
    timezone: 'UTC'
  },
  // Friday 02/01/26
  {
    id: 19,
    date: '02/01/26',
    dayName: 'Friday',
    time: '19:00',
    image: eventImages[2], // blockchain tech
    title: 'SMART CONTRACT SECURITY',
    description: 'Learn how to audit and secure your smart contracts. Essential knowledge for any serious Web3 developer.',
    hostedBy: 'CryptoSec Alliance',
    timezone: 'UTC'
  },
  // Saturday 03/01/26
  {
    id: 20,
    date: '03/01/26',
    dayName: 'Saturday',
    time: '15:00',
    image: eventImages[3], // nft art
    title: 'OTHERGAMES EVENT 11',
    description: 'Epic gaming tournament featuring the best players across multiple game modes. Compete for exclusive NFT prizes and glory.',
    hostedBy: 'Jay B & The OtherGames Squad',
    timezone: 'UTC'
  },
  {
    id: 21,
    date: '03/01/26',
    dayName: 'Saturday',
    time: '19:00',
    image: eventImages[0], // space nebula
    title: 'METAVERSE REAL ESTATE EXPO',
    description: 'Explore investment opportunities in virtual land. Meet developers, architects, and investors shaping the digital landscape.',
    hostedBy: 'Virtual Properties Inc.',
    timezone: 'UTC'
  },
  // Sunday 04/01/26
  {
    id: 22,
    date: '04/01/26',
    dayName: 'Sunday',
    time: '20:00',
    image: eventImages[1], // futuristic gaming
    title: 'PAPICHULO',
    description: 'The wildest Sunday party in the Otherside. Exclusive vibes, legendary DJs, and unforgettable moments every week.',
    hostedBy: 'The Sunday Society',
    timezone: 'UTC'
  },
  // Monday 05/01/26
  {
    id: 23,
    date: '05/01/26',
    dayName: 'Monday',
    time: '18:00',
    image: eventImages[2], // blockchain tech
    title: 'GENERATIVE ART WORKSHOP',
    description: 'Create your own generative NFT collection using code and algorithms. Learn from pioneers in the algorithmic art space.',
    hostedBy: 'Art Blocks Collective',
    timezone: 'UTC'
  },
  // Tuesday 06/01/26
  {
    id: 24,
    date: '06/01/26',
    dayName: 'Tuesday',
    time: '19:00',
    image: eventImages[3], // nft art
    title: 'TOKEN ECONOMICS SEMINAR',
    description: 'Deep dive into tokenomics design and how to create sustainable crypto ecosystems. For builders and investors.',
    hostedBy: 'Crypto Economics Institute',
    timezone: 'UTC'
  },
  // Wednesday 07/01/26
  {
    id: 25,
    date: '07/01/26',
    dayName: 'Wednesday',
    time: '17:00',
    image: eventImages[0], // space nebula
    title: 'VIRTUAL FASHION WEEK',
    description: 'Wearable NFTs and digital fashion take center stage. Preview the latest collections from top metaverse designers.',
    hostedBy: 'MetaFashion House',
    timezone: 'UTC'
  },
  // Thursday 08/01/26
  {
    id: 26,
    date: '08/01/26',
    dayName: 'Thursday',
    time: '21:00',
    image: eventImages[0], // space nebula
    title: 'GLYDE THURSDAY',
    description: 'The ultimate weekly nightlife experience in the Otherside. Dance to cutting-edge beats and connect with the community in style.',
    hostedBy: 'cryptocowboy & holy falco (NightGlyders)',
    timezone: 'UTC'
  },
  // Friday 09/01/26
  {
    id: 27,
    date: '09/01/26',
    dayName: 'Friday',
    time: '18:00',
    image: eventImages[2], // blockchain tech
    title: 'PLAY-TO-EARN CHAMPIONSHIP',
    description: 'Compete in blockchain gaming tournaments and earn real crypto rewards. Multiple games, massive prize pool.',
    hostedBy: 'Web3 Gaming League',
    timezone: 'UTC'
  },
  // Saturday 10/01/26
  {
    id: 28,
    date: '10/01/26',
    dayName: 'Saturday',
    time: '15:00',
    image: eventImages[3], // nft art
    title: 'OTHERGAMES EVENT 11',
    description: 'Epic gaming tournament featuring the best players across multiple game modes. Compete for exclusive NFT prizes and glory.',
    hostedBy: 'Jay B & The OtherGames Squad',
    timezone: 'UTC'
  },
  {
    id: 29,
    date: '10/01/26',
    dayName: 'Saturday',
    time: '19:00',
    image: eventImages[0], // space nebula
    title: 'NFT PHOTOGRAPHY SHOWCASE',
    description: 'Stunning digital photography meets blockchain technology. Exclusive photo NFTs from world-renowned photographers.',
    hostedBy: 'PhotoChain Gallery',
    timezone: 'UTC'
  },
  // Sunday 11/01/26
  {
    id: 30,
    date: '11/01/26',
    dayName: 'Sunday',
    time: '20:00',
    image: eventImages[1], // futuristic gaming
    title: 'PAPICHULO',
    description: 'The wildest Sunday party in the Otherside. Exclusive vibes, legendary DJs, and unforgettable moments every week.',
    hostedBy: 'The Sunday Society',
    timezone: 'UTC'
  }
];

export default function App() {
  const [currentDate, setCurrentDate] = useState('19/12/25');
  const [currentDayName, setCurrentDayName] = useState('Friday');
  const dateHeaderRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const dateRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});
  const dateScrollContainerRef = useRef<HTMLDivElement | null>(null);

  // Generate all dates from 19/12/25 to 11/01/26 and check which have events
  const generateAllDates = () => {
    const allDates: { date: string; dayName: string; hasEvents: boolean }[] = [];
    const startDate = new Date(2025, 11, 19); // Dec 19, 2025
    const endDate = new Date(2026, 0, 11); // Jan 11, 2026
    
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    
    const eventDates = new Set(allEvents.map(e => e.date));
    
    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      const day = String(d.getDate()).padStart(2, '0');
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const year = String(d.getFullYear()).slice(-2);
      const dateStr = `${day}/${month}/${year}`;
      const dayName = dayNames[d.getDay()];
      
      allDates.push({
        date: dateStr,
        dayName: dayName,
        hasEvents: eventDates.has(dateStr)
      });
    }
    
    return allDates;
  };

  const uniqueDates = generateAllDates();

  useEffect(() => {
    const handleScroll = () => {
      // Sticky nav bar is approximately 105px tall, plus 0.5cm (19px) = 124px threshold
      const stickyNavHeight = 105;
      const gapBelowNav = 19; // 0.5cm ≈ 19px
      const threshold = stickyNavHeight + gapBelowNav;
      
      // Get all date headers sorted by their position
      const dateKeys = Object.keys(dateHeaderRefs.current).sort((a, b) => {
        const aEl = dateHeaderRefs.current[a];
        const bEl = dateHeaderRefs.current[b];
        if (!aEl || !bEl) return 0;
        return aEl.getBoundingClientRect().top - bEl.getBoundingClientRect().top;
      });
      
      let newActiveDate = currentDate;
      
      // Find which day should be active based on midpoint logic
      for (let i = 0; i < dateKeys.length; i++) {
        const dateKey = dateKeys[i];
        const element = dateHeaderRefs.current[dateKey];
        const nextKey = dateKeys[i + 1];
        const nextElement = nextKey ? dateHeaderRefs.current[nextKey] : null;
        
        if (element) {
          const currentHeaderTop = element.getBoundingClientRect().top;
          
          // Calculate the midpoint between this header and the next
          let midpoint: number;
          if (nextElement) {
            const nextHeaderTop = nextElement.getBoundingClientRect().top;
            midpoint = (currentHeaderTop + nextHeaderTop) / 2;
          } else {
            // For the last section, use a point far below
            midpoint = currentHeaderTop + 10000;
          }
          
          // If the midpoint is still below the threshold, this is our active day
          if (midpoint > threshold) {
            const [dayName, date] = dateKey.split(' ');
            newActiveDate = date;
            break;
          }
        }
      }
      
      // Only update if the date actually changed
      if (currentDate !== newActiveDate) {
        setCurrentDate(newActiveDate);
        const dateInfo = uniqueDates.find(d => d.date === newActiveDate);
        if (dateInfo) {
          setCurrentDayName(dateInfo.dayName);
        }
        
        // Auto-scroll horizontal date picker to center the active date
        const dateButton = dateRefs.current[newActiveDate];
        if (dateButton && dateScrollContainerRef.current) {
          const container = dateScrollContainerRef.current;
          const buttonLeft = dateButton.offsetLeft;
          const buttonWidth = dateButton.offsetWidth;
          const containerWidth = container.offsetWidth;
          const scrollLeft = buttonLeft - (containerWidth / 2) + (buttonWidth / 2);
          
          container.scrollTo({
            left: scrollLeft,
            behavior: 'smooth'
          });
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentDate, uniqueDates]);

  const scrollToDate = (date: string, hasEvents: boolean) => {
    if (!hasEvents) return; // Don't scroll to dates without events
    
    // Find the date header for this date
    const dateKey = Object.keys(dateHeaderRefs.current).find(key => key.includes(date));
    
    if (dateKey) {
      const element = dateHeaderRefs.current[dateKey];
      if (element) {
        // Scroll so the date header appears right below the sticky nav (140px offset)
        const offset = 140;
        const elementPosition = element.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({
          top: elementPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  // Group events by date for rendering
  const groupedEvents: { [key: string]: Event[] } = {};
  allEvents.forEach(event => {
    const key = `${event.dayName} ${event.date}`;
    if (!groupedEvents[key]) {
      groupedEvents[key] = [];
    }
    groupedEvents[key].push(event);
  });

  return (
    <div className="min-h-screen bg-black relative">
      {/* Enhanced background */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/30 via-purple-900/10 via-50% to-black"></div>
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-cyan-900/20 via-transparent to-transparent"></div>
      <div className="fixed inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0ic3RhcnQiIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSIxIiBmaWxsPSJ3aGl0ZSIgb3BhY2l0eT0iMC40Ii8+PGNpcmNsZSBjeD0iMTUwIiBjeT0iMzAiIHI9IjEuNSIgZmlsbD0id2hpdGUiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjgwIiBjeT0iMTQwIiByPSIwLjUiIGZpbGw9IndoaXRlIiBvcGFjaXR5PSIwLjUiLz48Y2lyY2xlIGN4PSIxODAiIGN5PSIxNjAiIHI9IjEiIGZpbGw9IndoaXRlIiBvcGFjaXR5PSIwLjQiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RhcnMpIi8+PC9zdmc+')] opacity-50"></div>
      
      {/* Header */}
      <header className="relative z-10 border-b border-blue-500/30 bg-black/60 backdrop-blur-md shadow-lg shadow-blue-500/5">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between mb-6">
            <img src="https://images.unsplash.com/photo-1681673819379-a183d9acf860?w=16&q=80" alt="Otherside Icon" className="w-16 h-16 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
            <img src="https://images.unsplash.com/photo-1681673819379-a183d9acf860?w=48&q=80" alt="Otherside Logo" className="h-12 drop-shadow-[0_0_15px_rgba(59,130,246,0.3)]" />
          </div>
          <h1 className="text-center text-white tracking-[0.2em] mb-2 drop-shadow-[0_0_20px_rgba(59,130,246,0.4)]">OTHERSIDE EVENTS</h1>
        </div>
      </header>

      {/* Horizontal Date Navigation */}
      <div className="sticky top-0 z-30 backdrop-blur-md bg-black/80 border-t border-b border-blue-400/30 shadow-xl shadow-blue-500/10">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div 
            ref={dateScrollContainerRef}
            className="overflow-x-auto scrollbar-hide overflow-visible"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <div className="flex gap-3 pb-2 pt-4">
              {uniqueDates.map(dateInfo => {
                const isToday = dateInfo.date === '19/12/25';
                const isActive = currentDate === dateInfo.date;
                const hasNoEvents = !dateInfo.hasEvents;
                
                return (
                  <button
                    key={dateInfo.date}
                    ref={(el) => {
                      dateRefs.current[dateInfo.date] = el;
                    }}
                    onClick={() => scrollToDate(dateInfo.date, dateInfo.hasEvents)}
                    disabled={hasNoEvents}
                    className={`relative px-5 py-3 rounded-lg border transition-all duration-300 whitespace-nowrap ${
                      hasNoEvents
                        ? 'bg-slate-800/20 border-slate-700/30 text-slate-600 cursor-not-allowed opacity-40'
                        : isActive
                        ? 'bg-gradient-to-r from-blue-600/30 to-purple-600/30 border-blue-400/60 text-white shadow-lg shadow-blue-500/30 scale-105'
                        : isToday
                        ? 'bg-gradient-to-r from-cyan-600/20 to-blue-600/20 border-cyan-400/50 text-cyan-200 hover:border-cyan-400/70'
                        : 'bg-blue-600/10 border-blue-500/30 text-blue-300 hover:border-blue-400/50 hover:bg-blue-600/15'
                    }`}
                  >
                    {isToday && !hasNoEvents && (
                      <div className="absolute -top-2.5 -right-1.5 z-50 px-1.5 py-0.5 text-[9px] font-semibold bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded shadow-lg shadow-cyan-500/50 animate-pulse">
                        TODAY
                      </div>
                    )}
                    <div className="text-xs opacity-80">{dateInfo.dayName}</div>
                    <div className="text-sm">{dateInfo.date}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Events List */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-8">
        <div className="space-y-12">
          {Object.entries(groupedEvents).map(([dateKey, events]) => {
            const firstEvent = events[0];
            return (
              <div key={dateKey} className="space-y-6">
                {/* Date Header */}
                <div 
                  ref={(el) => {
                    dateHeaderRefs.current[dateKey] = el;
                  }}
                  className="flex items-center gap-4"
                >
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
                  <h2 className="text-white text-center px-4 py-2 rounded-lg bg-blue-600/10 border border-blue-500/30 shadow-lg shadow-blue-500/10">
                    {firstEvent.dayName} {firstEvent.date}
                  </h2>
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
                </div>

                {/* Events for this day */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {events.map((event) => (
                    <div key={event.id}>
                      <EventCard
                        image={event.image}
                        title={event.title}
                        description={event.description}
                        hostedBy={event.hostedBy}
                        time={event.time}
                        date={event.date}
                        dayName={event.dayName}
                        timezone={event.timezone}
                      />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}