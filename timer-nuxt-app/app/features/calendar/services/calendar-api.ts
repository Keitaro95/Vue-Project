// Calendar API Service
import type { CalendarEvent } from '../types'

export interface CalendarApiResponse {
  success: boolean
  events?: CalendarEvent[]
  message?: string
}

export const getCalendarEvents = async (year: number, month: number): Promise<CalendarApiResponse> => {
  try {
    // 実際の外部API呼び出し
    const response = await $fetch<CalendarApiResponse>(`/api/calendar/events`, {
      method: 'GET',
      query: { year, month }
    })
    
    return response
  } catch (error) {
    console.error('Calendar API error:', error)
    
    // 開発環境用のダミーデータ
    if (import.meta.dev) {
      return {
        success: true,
        events: [
          {
            id: '1',
            title: 'サンプルイベント',
            description: 'これはサンプルのイベントです',
            startDate: new Date(year, month - 1, 15, 10, 0),
            endDate: new Date(year, month - 1, 15, 12, 0),
            allDay: false,
            color: '#3b82f6'
          }
        ]
      }
    }
    
    return {
      success: false,
      message: 'カレンダーイベントの取得に失敗しました'
    }
  }
}

export const createCalendarEvent = async (event: Omit<CalendarEvent, 'id'>): Promise<CalendarApiResponse> => {
  try {
    const response = await $fetch<CalendarApiResponse>('/api/calendar/events', {
      method: 'POST',
      body: event
    })
    
    return response
  } catch (error) {
    console.error('Create calendar event error:', error)
    return {
      success: false,
      message: 'イベントの作成に失敗しました'
    }
  }
}