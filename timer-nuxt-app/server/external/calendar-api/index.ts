// External Calendar API Client
import type { CalendarEvent } from '../../app/features/calendar/types'

export interface ExternalCalendarEvent {
  id: string
  summary: string
  description?: string
  start: {
    dateTime?: string
    date?: string
  }
  end: {
    dateTime?: string
    date?: string
  }
  colorId?: string
}

export interface ExternalCalendarResponse {
  items: ExternalCalendarEvent[]
  nextPageToken?: string
}

export interface OutlookEvent {
  id: string
  subject: string
  bodyPreview?: string
  start: {
    dateTime: string
  }
  end: {
    dateTime: string
  }
  isAllDay: boolean
}

export interface OutlookResponse {
  value: OutlookEvent[]
}

/**
 * Google Calendar API クライアント（例）
 */
export const getGoogleCalendarEvents = async (
  year: number, 
  month: number,
  apiKey: string,
  calendarId: string = 'primary'
): Promise<CalendarEvent[]> => {
  try {
    const timeMin = new Date(year, month - 1, 1).toISOString()
    const timeMax = new Date(year, month, 0, 23, 59, 59).toISOString()
    
    const url = `https://www.googleapis.com/calendar/v3/calendars/${calendarId}/events`
    const params = new URLSearchParams({
      key: apiKey,
      timeMin,
      timeMax,
      singleEvents: 'true',
      orderBy: 'startTime'
    })
    
    const response = await fetch(`${url}?${params}`)
    const data: ExternalCalendarResponse = await response.json()
    
    return data.items.map(item => ({
      id: item.id,
      title: item.summary,
      description: item.description,
      startDate: new Date(item.start.dateTime || item.start.date!),
      endDate: new Date(item.end.dateTime || item.end.date!),
      allDay: !!item.start.date, // 日付のみの場合は終日
      color: item.colorId ? `#${item.colorId}` : '#3b82f6'
    }))
  } catch (error) {
    console.error('Google Calendar API error:', error)
    throw new Error('外部カレンダーAPIとの接続に失敗しました')
  }
}

/**
 * Microsoft Outlook Calendar API クライアント（例）
 */
export const getOutlookCalendarEvents = async (
  year: number,
  month: number,
  accessToken: string
): Promise<CalendarEvent[]> => {
  try {
    const startTime = new Date(year, month - 1, 1).toISOString()
    const endTime = new Date(year, month, 0, 23, 59, 59).toISOString()
    
    const url = 'https://graph.microsoft.com/v1.0/me/events'
    const params = new URLSearchParams({
      $filter: `start/dateTime ge '${startTime}' and end/dateTime le '${endTime}'`,
      $orderby: 'start/dateTime'
    })
    
    const response = await fetch(`${url}?${params}`, {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      }
    })
    
    const data: OutlookResponse = await response.json()
    
    return data.value.map((item: OutlookEvent) => ({
      id: item.id,
      title: item.subject,
      description: item.bodyPreview,
      startDate: new Date(item.start.dateTime),
      endDate: new Date(item.end.dateTime),
      allDay: item.isAllDay,
      color: '#0078d4'
    }))
  } catch (error) {
    console.error('Outlook Calendar API error:', error)
    throw new Error('OutlookカレンダーAPIとの接続に失敗しました')
  }
}