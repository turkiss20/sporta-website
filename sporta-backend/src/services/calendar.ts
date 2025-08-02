import { google } from 'googleapis'

const calendar = google.calendar('v3')

export const getAvailableSlots = async (date: string) => {
  try {
    const auth = new google.auth.GoogleAuth({
      keyFile: 'src/sporta-booking-google-calendar.json',
      scopes: ['https://www.googleapis.com/auth/calendar.readonly'],
    })

    const authClient = await auth.getClient()

    const response = await calendar.events.list({
      auth: authClient,
      calendarId: process.env.GOOGLE_CALENDAR_ID || 'primary',
      timeMin: new Date(`${date}T00:00:00Z`).toISOString(),
      timeMax: new Date(`${date}T23:59:59Z`).toISOString(),
      singleEvents: true,
      orderBy: 'startTime',
    })

    const events = response.data.items || []
    const bookedSlots = events.map(event => {
      const start = new Date(event.start?.dateTime || '')
      return `${start.getHours().toString().padStart(2, '0')}:${start.getMinutes().toString().padStart(2, '0')}`
    })
    // Generate all possible slots (9 AM to 5 PM)
    const allSlots = []
    for (let hour = 9; hour <= 16; hour++) {
      allSlots.push(`${hour.toString().padStart(2, '0')}:00`)
    }
    // Filter out booked slots
    const availableSlots = allSlots.filter(slot => !bookedSlots.includes(slot))
    return availableSlots
  } catch (error) {
    console.error('Error fetching calendar events:', error)
    throw new Error('Failed to fetch available slots')
  }
}

export const createCalendarEvent = async (eventData: any) => {
  try {
    const auth = new google.auth.GoogleAuth({
      keyFile: 'src/sporta-booking-google-calendar.json',
      scopes: ['https://www.googleapis.com/auth/calendar.events'],
    })
    const authClient = await auth.getClient()
    const event = {
      summary: `SPORTA Booking: ${eventData.serviceName}`,
      description: `Booking for ${eventData.customerName}\nEmail: ${eventData.customerEmail}\nPhone: ${eventData.customerPhone}`,
      start: {
        dateTime: new Date(`${eventData.date}T${eventData.time}:00`).toISOString(),
        timeZone: 'Asia/Dubai',
      },
      end: {
        dateTime: new Date(`${eventData.date}T${eventData.time}:00`).toISOString(),
        timeZone: 'Asia/Dubai',
      },
      attendees: [
        { email: eventData.customerEmail },
      ],
      reminders: {
        useDefault: false,
        overrides: [
          { method: 'email', minutes: 24 * 60 },
          { method: 'popup', minutes: 10 },
        ],
      },
    }
    const response = await calendar.events.insert({
      auth: authClient,
      calendarId: process.env.GOOGLE_CALENDAR_ID || 'primary',
      resource: event,
    })
    return response.data
  } catch (error) {
    console.error('Error creating calendar event:', error)
    throw new Error('Failed to create calendar event')
  }
}