import { convertToLocalTime } from '../utils/timezone';

interface EventCardProps {
  image: string;
  title: string;
  description: string;
  hostedBy: string;
  time: string;
  date?: string;
  dayName?: string;
  timezone: string; // IANA timezone identifier
}

export function EventCard({ image, title, description, hostedBy, time, date, dayName, timezone }: EventCardProps) {
  // Convert time to user's local timezone
  const timeInfo = date ? convertToLocalTime(date, time, timezone) : null;
  
  const handleRemindMe = () => {
    // Parse date and time - format is DD/MM/YY and HH:MM
    if (!date) return;
    
    const [day, month, year] = date.split('/');
    const fullYear = `20${year}`;
    const [hours, minutes] = time.split(':');
    
    // Create date object
    const eventDate = new Date(
      parseInt(fullYear),
      parseInt(month) - 1,
      parseInt(day),
      parseInt(hours),
      parseInt(minutes)
    );
    
    // Format for calendar
    const startTime = eventDate.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    const endDate = new Date(eventDate.getTime() + 2 * 60 * 60 * 1000); // 2 hours duration
    const endTime = endDate.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    
    // Create Google Calendar URL
    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&details=${encodeURIComponent(description + '\\n\\nHosted by: ' + hostedBy)}&dates=${startTime}/${endTime}&location=Otherside%20Metaverse`;
    
    // Open in new window
    window.open(googleCalendarUrl, '_blank');
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-lg overflow-hidden border border-blue-500/30 hover:border-blue-400/60 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20">
      <div className="aspect-video w-full overflow-hidden bg-slate-900/50">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-6 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-white tracking-wide flex-1">{title}</h3>
          <div className="flex flex-col items-end gap-1">
            <div className="text-blue-400 text-sm px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 shadow-sm shadow-blue-500/20 whitespace-nowrap">
              {timeInfo ? timeInfo.localTime : time}
            </div>
            {timeInfo && (
              <div className="text-slate-400 text-[10px] px-2">
                {timeInfo.timezoneAbbr}
              </div>
            )}
          </div>
        </div>
        <p className="text-slate-300 text-sm leading-relaxed">{description}</p>
        <p className="text-blue-400 text-sm">Hosted By {hostedBy}</p>
        <button
          onClick={handleRemindMe}
          className="w-full mt-4 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/40 text-blue-300 hover:from-blue-600/30 hover:to-purple-600/30 hover:border-blue-400/60 transition-all duration-300 shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30"
        >
          Remind Me
        </button>
      </div>
    </div>
  );
}