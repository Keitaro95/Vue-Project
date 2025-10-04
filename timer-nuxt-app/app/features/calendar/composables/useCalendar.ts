// Calendar Composables
import { ref, computed } from 'vue'
import { getCalendarEvents } from '../services/calendar-api'
import type { CalendarEvent, CalendarDay, CalendarMonth } from '../types'

export const useCalendar = () => {
  const currentDate = ref(new Date())
  const events = ref<CalendarEvent[]>([])
  const isLoading = ref(false)
  
  const currentYear = computed(() => currentDate.value.getFullYear())
  const currentMonth = computed(() => currentDate.value.getMonth() + 1)
  
  const generateCalendarDays = (year: number, month: number): CalendarDay[] => {
    const firstDay = new Date(year, month - 1, 1)
    const lastDay = new Date(year, month, 0)
    const firstDayOfWeek = firstDay.getDay()
    const daysInMonth = lastDay.getDate()
    
    const days: CalendarDay[] = []
    const today = new Date()
    
    // 前月の日付を追加
    for (let i = firstDayOfWeek - 1; i >= 0; i--) {
      const date = new Date(year, month - 1, -i)
      days.push({
        date,
        isCurrentMonth: false,
        isToday: false,
        events: []
      })
    }
    
    // 当月の日付を追加
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month - 1, day)
      const isToday = date.toDateString() === today.toDateString()
      
      days.push({
        date,
        isCurrentMonth: true,
        isToday,
        events: events.value.filter(event => 
          event.startDate.toDateString() === date.toDateString()
        )
      })
    }
    
    // 次月の日付を追加（6週間表示のため）
    const remainingDays = 42 - days.length
    for (let day = 1; day <= remainingDays; day++) {
      const date = new Date(year, month, day)
      days.push({
        date,
        isCurrentMonth: false,
        isToday: false,
        events: []
      })
    }
    
    return days
  }
  
  const calendarMonth = computed<CalendarMonth>(() => ({
    year: currentYear.value,
    month: currentMonth.value,
    days: generateCalendarDays(currentYear.value, currentMonth.value)
  }))
  
  const loadEvents = async () => {
    isLoading.value = true
    try {
      const response = await getCalendarEvents(currentYear.value, currentMonth.value)
      if (response.success && response.events) {
        events.value = response.events.map(event => ({
          ...event,
          startDate: new Date(event.startDate),
          endDate: new Date(event.endDate)
        }))
      }
    } catch (error) {
      console.error('Failed to load calendar events:', error)
    } finally {
      isLoading.value = false
    }
  }
  
  const goToNextMonth = () => {
    currentDate.value = new Date(currentYear.value, currentMonth.value, 1)
    loadEvents()
  }
  
  const goToPrevMonth = () => {
    currentDate.value = new Date(currentYear.value, currentMonth.value - 2, 1)
    loadEvents()
  }
  
  const goToToday = () => {
    currentDate.value = new Date()
    loadEvents()
  }
  
  return {
    // State
    currentDate: readonly(currentDate),
    currentYear,
    currentMonth,
    calendarMonth,
    events: readonly(events),
    isLoading: readonly(isLoading),
    
    // Actions
    loadEvents,
    goToNextMonth,
    goToPrevMonth,
    goToToday
  }
}