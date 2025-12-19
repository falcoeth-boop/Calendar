/**
 * Convert event time from a specified timezone to user's local timezone
 * @param date - Date string in DD/MM/YY format (e.g., "19/12/25")
 * @param time - Time string in HH:MM format (e.g., "18:00")
 * @param timezone - IANA timezone identifier (e.g., "America/New_York", "UTC", "Europe/London")
 * @returns Object with localTime and timezoneAbbr
 */
export function convertToLocalTime(date: string, time: string, timezone: string): {
  localTime: string;
  timezoneAbbr: string;
  originalTime: string;
  originalTimezone: string;
} {
  // Parse the date (DD/MM/YY format)
  const [day, month, year] = date.split('/');
  const fullYear = parseInt(year) < 50 ? `20${year}` : `19${year}`;
  
  // Parse the time (HH:MM format)
  const [hours, minutes] = time.split(':');
  
  // Create a date string that works with Date constructor
  // Format: YYYY-MM-DDTHH:MM:SS
  const dateString = `${fullYear}-${month}-${day}T${hours}:${minutes}:00`;
  
  // Create date in the specified timezone
  // Note: This creates a date assuming the time is in the specified timezone
  const eventDate = new Date(dateString);
  
  // Get user's timezone
  const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  
  // Format the time in user's local timezone
  const localTimeFormatter = new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: userTimezone
  });
  
  // Get timezone abbreviation for user's timezone
  const timezoneFormatter = new Intl.DateTimeFormat('en-US', {
    timeZoneName: 'short',
    timeZone: userTimezone
  });
  
  // Get original timezone abbreviation
  const originalTimezoneFormatter = new Intl.DateTimeFormat('en-US', {
    timeZoneName: 'short',
    timeZone: timezone
  });
  
  const localTime = localTimeFormatter.format(eventDate);
  
  // Extract timezone abbreviation (e.g., "EST", "PST", "GMT")
  const timezoneParts = timezoneFormatter.formatToParts(eventDate);
  const timezoneAbbr = timezoneParts.find(part => part.type === 'timeZoneName')?.value || userTimezone;
  
  const originalTimezoneParts = originalTimezoneFormatter.formatToParts(eventDate);
  const originalTimezoneAbbr = originalTimezoneParts.find(part => part.type === 'timeZoneName')?.value || timezone;
  
  return {
    localTime,
    timezoneAbbr,
    originalTime: time,
    originalTimezone: originalTimezoneAbbr
  };
}
