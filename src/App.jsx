import { useState, useEffect, useRef, useCallback } from 'react'
import './App.css'
import { 
  registerServiceWorker, 
  requestNotificationPermission, 
  scheduleNotification, 
  showNotification,
  playSound,
  vibrate,
  isPWA,
  promptInstall
} from './notifications'

// ==================== ICONS ====================
const Icons = {
  Home: ({ active }) => <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? '#A78BFA' : 'rgba(255,255,255,0.4)'}><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>,
  Calendar: ({ active }) => <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? '#A78BFA' : 'rgba(255,255,255,0.4)'}><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z"/></svg>,
  Stats: ({ active }) => <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? '#A78BFA' : 'rgba(255,255,255,0.4)'}><path d="M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z"/></svg>,
  Settings: ({ active }) => <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? '#A78BFA' : 'rgba(255,255,255,0.4)'}><path d="M19.14 12.94c.04-.31.06-.63.06-.94 0-.31-.02-.63-.06-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/></svg>,
  Timer: ({ active }) => <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? '#A78BFA' : 'rgba(255,255,255,0.4)'}><path d="M15 1H9v2h6V1zm-4 13h2V8h-2v6zm8.03-6.61l1.42-1.42c-.43-.51-.9-.99-1.41-1.41l-1.42 1.42C16.07 4.74 14.12 4 12 4c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-2.12-.74-4.07-1.97-5.61zM12 20c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z"/></svg>,
  Check: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>,
  Plus: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="white"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>,
  Search: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="rgba(255,255,255,0.3)"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>,
  Delete: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="#EF4444"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>,
  Close: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="rgba(255,255,255,0.5)"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>,
  Star: ({ filled }) => <svg width="20" height="20" viewBox="0 0 24 24" fill={filled ? '#FBBF24' : 'none'} stroke={filled ? '#FBBF24' : 'rgba(255,255,255,0.3)'} strokeWidth="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>,
  Play: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg>,
  Pause: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>,
  Reset: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></svg>,
  Sort: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="rgba(255,255,255,0.5)"><path d="M3 18h6v-2H3v2zM3 6v2h18V6H3zm0 7h12v-2H3v2z"/></svg>,
  Repeat: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="rgba(255,255,255,0.4)"><path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/></svg>,
  Note: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="rgba(255,255,255,0.4)"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zm-2-6H7v-2h10v2zm-4 4H7v-2h6v2zm4-8H7V7h10v2z"/></svg>,
  Subtask: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="rgba(255,255,255,0.4)"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>,
  Undo: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M12.5 8c-2.65 0-5.05.99-6.9 2.6L2 7v9h9l-3.62-3.62c1.39-1.16 3.16-1.88 5.12-1.88 3.54 0 6.55 2.31 7.6 5.5l2.37-.78C21.08 11.03 17.15 8 12.5 8z"/></svg>,
  Download: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="rgba(255,255,255,0.7)"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>,
  Upload: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="rgba(255,255,255,0.7)"><path d="M9 16h6v-6h4l-7-7-7 7h4zm-4 2h14v2H5z"/></svg>,
  Bell: ({ active }) => <svg width="20" height="20" viewBox="0 0 24 24" fill={active ? '#A78BFA' : 'rgba(255,255,255,0.4)'}><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/></svg>,
  Tag: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58.55 0 1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41 0-.55-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z"/></svg>,
  Flame: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="#F97316"><path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z"/></svg>,
  Clock: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="rgba(255,255,255,0.4)"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>,
  BellRing: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="#FBBF24"><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z"/></svg>,
  Install: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="rgba(255,255,255,0.7)"><path d="M18 15v3H6v-3H4v3c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-3h-2zm-1-4l-1.41-1.41L13 12.17V4h-2v8.17L8.41 9.59 7 11l5 5 5-5z"/></svg>,
  Time: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="rgba(255,255,255,0.4)"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>,
  Project: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="rgba(255,255,255,0.4)"><path d="M20 6h-8l-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm0 12H4V8h16v10z"/></svg>,
}

// ==================== CONFIGURATION ====================
const PRIORITIES = {
  urgent: { label: '🔥 Urgent', color: '#EF4444', bg: 'rgba(239, 68, 68, 0.2)' },
  high: { label: 'High', color: '#F87171', bg: 'rgba(239, 68, 68, 0.15)' },
  medium: { label: 'Medium', color: '#FBBF24', bg: 'rgba(245, 158, 11, 0.2)' },
  low: { label: 'Low', color: '#34D399', bg: 'rgba(16, 185, 129, 0.2)' },
  none: { label: 'None', color: 'rgba(255,255,255,0.5)', bg: 'rgba(255,255,255,0.05)' },
}

const CATEGORIES = [
  { id: 'personal', name: 'Personal', color: '#A78BFA', icon: '👤' },
  { id: 'work', name: 'Work', color: '#F472B6', icon: '💼' },
  { id: 'shopping', name: 'Shopping', color: '#34D399', icon: '🛒' },
  { id: 'health', name: 'Health', color: '#FBBF24', icon: '💪' },
  { id: 'learning', name: 'Learning', color: '#60A5FA', icon: '📚' },
  { id: 'finance', name: 'Finance', color: '#4ADE80', icon: '💰' },
]

const REPEAT_OPTIONS = [
  { id: 'none', label: 'No Repeat' },
  { id: 'daily', label: 'Daily' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'monthly', label: 'Monthly' },
  { id: 'yearly', label: 'Yearly' },
]

const REMINDER_OPTIONS = [
  { id: 'none', label: 'No Reminder', minutes: 0 },
  { id: 'atTime', label: 'At time of task', minutes: 0 },
  { id: '5min', label: '5 minutes before', minutes: 5 },
  { id: '15min', label: '15 minutes before', minutes: 15 },
  { id: '30min', label: '30 minutes before', minutes: 30 },
  { id: '1hour', label: '1 hour before', minutes: 60 },
  { id: '1day', label: '1 day before', minutes: 1440 },
]

const SORT_OPTIONS = [
  { id: 'created', label: 'Date Created' },
  { id: 'dueDate', label: 'Due Date' },
  { id: 'priority', label: 'Priority' },
  { id: 'alphabetical', label: 'Alphabetical' },
  { id: 'starred', label: 'Starred First' },
]

const DEFAULT_TAGS = ['important', 'urgent', 'quick', 'meeting', 'call', 'email', 'idea', 'later']

// ==================== HELPER FUNCTIONS ====================
const generateId = () => Date.now().toString(36) + Math.random().toString(36).substr(2)

const formatDate = (dateStr) => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  const today = new Date()
  const tomorrow = new Date(today)
  const yesterday = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)
  yesterday.setDate(yesterday.getDate() - 1)
  
  if (date.toDateString() === today.toDateString()) return 'Today'
  if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow'
  if (date.toDateString() === yesterday.toDateString()) return 'Yesterday'
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

const formatDuration = (minutes) => {
  if (minutes < 60) return `${minutes}m`
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`
}

const isOverdue = (dateStr, timeStr) => {
  if (!dateStr) return false
  const date = new Date(dateStr + (timeStr ? 'T' + timeStr : ''))
  return date < new Date()
}

const isToday = (dateStr) => {
  if (!dateStr) return false
  const date = new Date(dateStr)
  const today = new Date()
  return date.toDateString() === today.toDateString()
}

const isThisWeek = (dateStr) => {
  if (!dateStr) return false
  const date = new Date(dateStr)
  const today = new Date()
  const weekEnd = new Date(today)
  weekEnd.setDate(weekEnd.getDate() + 7)
  return date >= today && date <= weekEnd
}

const getPriorityWeight = (priority) => {
  const weights = { urgent: 4, high: 3, medium: 2, low: 1, none: 0 }
  return weights[priority] || 0
}

// ==================== MAIN APP ====================
function App() {
  // Core state
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('taskmaster-tasks')
    return saved ? JSON.parse(saved) : []
  })
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem('taskmaster-habits')
    return saved ? JSON.parse(saved) : []
  })
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem('taskmaster-projects')
    return saved ? JSON.parse(saved) : [{ id: 'inbox', name: 'Inbox', color: '#A78BFA' }]
  })
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('taskmaster-settings')
    return saved ? JSON.parse(saved) : {
      notificationsEnabled: false,
      soundEnabled: true,
      vibrationEnabled: true,
      defaultReminder: '15min',
      theme: 'dark',
    }
  })
  
  // UI state
  const [activeTab, setActiveTab] = useState('home')
  const [showModal, setShowModal] = useState(false)
  const [modalType, setModalType] = useState('add')
  const [selectedTask, setSelectedTask] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [projectFilter, setProjectFilter] = useState('all')
  const [sortBy, setSortBy] = useState('created')
  const [showSortMenu, setShowSortMenu] = useState(false)
  const [toast, setToast] = useState(null)
  const [deletedTask, setDeletedTask] = useState(null)
  
  // Pomodoro state
  const [pomodoroTime, setPomodoroTime] = useState(25 * 60)
  const [pomodoroRunning, setPomodoroRunning] = useState(false)
  const [pomodoroMode, setPomodoroMode] = useState('work')
  const [pomodoroTask, setPomodoroTask] = useState(null)
  const [pomodoroSessions, setPomodoroSessions] = useState(0)
  const [totalFocusTime, setTotalFocusTime] = useState(() => {
    return parseInt(localStorage.getItem('taskmaster-focus-time') || '0')
  })
  
  // PWA state
  const [installPrompt, setInstallPrompt] = useState(null)
  const [isInstalled, setIsInstalled] = useState(isPWA())
  const [notificationPermission, setNotificationPermission] = useState('default')
  
  // Form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: '',
    dueTime: '',
    priority: 'none',
    category: 'personal',
    project: 'inbox',
    repeat: 'none',
    reminder: 'none',
    starred: false,
    tags: [],
    subtasks: [],
    notes: '',
    estimatedTime: '',
    timeTracked: 0,
  })
  
  // Refs
  const pomodoroRef = useRef(null)
  const reminderCheckRef = useRef(null)
  
  // ==================== EFFECTS ====================
  
  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('taskmaster-tasks', JSON.stringify(tasks))
  }, [tasks])
  
  useEffect(() => {
    localStorage.setItem('taskmaster-habits', JSON.stringify(habits))
  }, [habits])
  
  useEffect(() => {
    localStorage.setItem('taskmaster-projects', JSON.stringify(projects))
  }, [projects])
  
  useEffect(() => {
    localStorage.setItem('taskmaster-settings', JSON.stringify(settings))
  }, [settings])
  
  useEffect(() => {
    localStorage.setItem('taskmaster-focus-time', totalFocusTime.toString())
  }, [totalFocusTime])
  
  // Register service worker and setup notifications
  useEffect(() => {
    registerServiceWorker()
    
    // Check notification permission
    if ('Notification' in window) {
      setNotificationPermission(Notification.permission)
    }
    
    // Listen for PWA install prompt
    const handleInstallPrompt = (e) => {
      e.preventDefault()
      setInstallPrompt(e)
    }
    window.addEventListener('beforeinstallprompt', handleInstallPrompt)
    
    // Listen for service worker messages
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('message', (event) => {
        if (event.data.type === 'COMPLETE_TASK') {
          toggleTask(event.data.taskId)
        }
      })
    }
    
    return () => {
      window.removeEventListener('beforeinstallprompt', handleInstallPrompt)
    }
  }, [])
  
  // Check for reminders periodically
  useEffect(() => {
    const checkReminders = () => {
      const now = new Date()
      tasks.forEach(task => {
        if (task.completed || !task.reminder || task.reminder === 'none') return
        if (!task.dueDate) return
        
        const reminderOption = REMINDER_OPTIONS.find(r => r.id === task.reminder)
        if (!reminderOption) return
        
        const dueDateTime = new Date(task.dueDate + (task.dueTime ? 'T' + task.dueTime : 'T09:00'))
        const reminderTime = new Date(dueDateTime.getTime() - reminderOption.minutes * 60 * 1000)
        
        // Check if reminder should fire (within 1 minute window)
        const diff = reminderTime.getTime() - now.getTime()
        if (diff >= 0 && diff < 60000 && !task.reminderFired) {
          // Fire reminder
          showNotification(task, {
            title: `⏰ Reminder: ${task.title}`,
            body: task.description || `Due: ${formatDate(task.dueDate)}${task.dueTime ? ' at ' + task.dueTime : ''}`
          })
          
          // Mark reminder as fired
          setTasks(prev => prev.map(t => 
            t.id === task.id ? { ...t, reminderFired: true } : t
          ))
        }
      })
    }
    
    reminderCheckRef.current = setInterval(checkReminders, 30000)
    checkReminders() // Check immediately
    
    return () => clearInterval(reminderCheckRef.current)
  }, [tasks, settings])
  
  // Pomodoro timer
  useEffect(() => {
    if (pomodoroRunning) {
      pomodoroRef.current = setInterval(() => {
        setPomodoroTime(prev => {
          if (prev <= 1) {
            // Timer complete
            clearInterval(pomodoroRef.current)
            setPomodoroRunning(false)
            
            if (settings.soundEnabled) {
              playSound('pomodoro', 0.8)
            }
            if (settings.vibrationEnabled) {
              vibrate([200, 100, 200, 100, 200, 100, 200])
            }
            
            if (pomodoroMode === 'work') {
              setPomodoroSessions(s => s + 1)
              setTotalFocusTime(t => t + 25)
              showToast('🍅 Great work! Time for a break.')
              
              // Show notification
              if (settings.notificationsEnabled) {
                showNotification({ id: 'pomodoro', title: 'Pomodoro Complete' }, {
                  title: '🍅 Pomodoro Complete!',
                  body: 'Great work! Time for a break.'
                })
              }
            } else {
              showToast('Break over! Ready to focus?')
            }
            
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    
    return () => clearInterval(pomodoroRef.current)
  }, [pomodoroRunning, pomodoroMode, settings])
  
  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Don't trigger if typing in input
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return
      
      if (e.key === 'n' || e.key === 'N') {
        openAddModal()
      } else if (e.key === '1') {
        setActiveTab('home')
      } else if (e.key === '2') {
        setActiveTab('calendar')
      } else if (e.key === '3') {
        setActiveTab('pomodoro')
      } else if (e.key === '4') {
        setActiveTab('stats')
      } else if (e.key === '5') {
        setActiveTab('settings')
      } else if (e.key === 'Escape') {
        setShowModal(false)
      } else if (e.ctrlKey && e.key === 'z' && deletedTask) {
        undoDelete()
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [deletedTask])
  
  // ==================== HANDLERS ====================
  
  const showToast = (message) => {
    setToast(message)
    setTimeout(() => setToast(null), 3000)
  }
  
  const openAddModal = () => {
    setFormData({
      title: '',
      description: '',
      dueDate: '',
      dueTime: '',
      priority: 'none',
      category: 'personal',
      project: projectFilter !== 'all' ? projectFilter : 'inbox',
      repeat: 'none',
      reminder: settings.defaultReminder,
      starred: false,
      tags: [],
      subtasks: [],
      notes: '',
      estimatedTime: '',
      timeTracked: 0,
    })
    setModalType('add')
    setShowModal(true)
  }
  
  const openEditModal = (task) => {
    setSelectedTask(task)
    setFormData({
      title: task.title,
      description: task.description || '',
      dueDate: task.dueDate || '',
      dueTime: task.dueTime || '',
      priority: task.priority || 'none',
      category: task.category || 'personal',
      project: task.project || 'inbox',
      repeat: task.repeat || 'none',
      reminder: task.reminder || 'none',
      starred: task.starred || false,
      tags: task.tags || [],
      subtasks: task.subtasks || [],
      notes: task.notes || '',
      estimatedTime: task.estimatedTime || '',
      timeTracked: task.timeTracked || 0,
    })
    setModalType('edit')
    setShowModal(true)
  }
  
  const openViewModal = (task) => {
    setSelectedTask(task)
    setModalType('view')
    setShowModal(true)
  }
  
  const addTask = () => {
    if (!formData.title.trim()) return
    
    const newTask = {
      id: generateId(),
      ...formData,
      completed: false,
      createdAt: new Date().toISOString(),
      reminderFired: false,
    }
    
    setTasks(prev => [newTask, ...prev])
    setShowModal(false)
    showToast('✓ Task added!')
    
    // Schedule reminder if set
    if (formData.reminder !== 'none' && formData.dueDate) {
      const reminderOption = REMINDER_OPTIONS.find(r => r.id === formData.reminder)
      if (reminderOption) {
        const dueDateTime = new Date(formData.dueDate + (formData.dueTime ? 'T' + formData.dueTime : 'T09:00'))
        const reminderTime = new Date(dueDateTime.getTime() - reminderOption.minutes * 60 * 1000)
        scheduleNotification(newTask, reminderTime)
      }
    }
  }
  
  const updateTask = () => {
    if (!formData.title.trim()) return
    
    setTasks(prev => prev.map(task => 
      task.id === selectedTask.id 
        ? { ...task, ...formData, reminderFired: false }
        : task
    ))
    setShowModal(false)
    showToast('✓ Task updated!')
  }
  
  const toggleTask = (taskId) => {
    setTasks(prev => prev.map(task => {
      if (task.id === taskId) {
        const completed = !task.completed
        if (completed && settings.soundEnabled) {
          playSound('notification', 0.3)
        }
        if (completed && settings.vibrationEnabled) {
          vibrate([100])
        }
        return { 
          ...task, 
          completed,
          completedAt: completed ? new Date().toISOString() : null
        }
      }
      return task
    }))
  }
  
  const deleteTask = (taskId) => {
    const task = tasks.find(t => t.id === taskId)
    setDeletedTask(task)
    setTasks(prev => prev.filter(t => t.id !== taskId))
    setShowModal(false)
    showToast('Task deleted. Press Ctrl+Z to undo')
    
    // Clear deleted task after 10 seconds
    setTimeout(() => setDeletedTask(null), 10000)
  }
  
  const undoDelete = () => {
    if (deletedTask) {
      setTasks(prev => [deletedTask, ...prev])
      setDeletedTask(null)
      showToast('✓ Task restored!')
    }
  }
  
  const toggleStar = (taskId, e) => {
    e?.stopPropagation()
    setTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, starred: !task.starred } : task
    ))
  }
  
  const toggleSubtask = (subtaskIndex) => {
    if (modalType === 'view' && selectedTask) {
      setTasks(prev => prev.map(task => {
        if (task.id === selectedTask.id) {
          const newSubtasks = [...(task.subtasks || [])]
          newSubtasks[subtaskIndex] = {
            ...newSubtasks[subtaskIndex],
            completed: !newSubtasks[subtaskIndex].completed
          }
          return { ...task, subtasks: newSubtasks }
        }
        return task
      }))
      // Update selectedTask for immediate UI update
      setSelectedTask(prev => ({
        ...prev,
        subtasks: prev.subtasks.map((st, i) => 
          i === subtaskIndex ? { ...st, completed: !st.completed } : st
        )
      }))
    }
  }
  
  const addSubtask = (title) => {
    if (!title.trim()) return
    setFormData(prev => ({
      ...prev,
      subtasks: [...prev.subtasks, { id: generateId(), title: title.trim(), completed: false }]
    }))
  }
  
  // Enable notifications
  const enableNotifications = async () => {
    const permission = await requestNotificationPermission()
    setNotificationPermission(permission)
    if (permission === 'granted') {
      setSettings(prev => ({ ...prev, notificationsEnabled: true }))
      showToast('🔔 Notifications enabled!')
    } else {
      showToast('Notifications blocked by browser')
    }
  }
  
  // Install PWA
  const handleInstall = async () => {
    if (installPrompt) {
      const installed = await promptInstall(installPrompt)
      if (installed) {
        setIsInstalled(true)
        setInstallPrompt(null)
        showToast('✓ App installed!')
      }
    }
  }
  
  // Export data
  const exportData = () => {
    const data = {
      tasks,
      habits,
      projects,
      settings,
      exportDate: new Date().toISOString(),
      version: '2.0'
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `taskmaster-backup-${new Date().toISOString().split('T')[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
    showToast('✓ Backup downloaded!')
  }
  
  // Import data
  const importData = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    
    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result)
        if (data.tasks) setTasks(data.tasks)
        if (data.habits) setHabits(data.habits)
        if (data.projects) setProjects(data.projects)
        if (data.settings) setSettings(data.settings)
        showToast('✓ Data restored!')
      } catch (err) {
        showToast('Error: Invalid backup file')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }
  
  // Pomodoro controls
  const startPomodoro = (task = null) => {
    setPomodoroTask(task)
    setPomodoroRunning(true)
  }
  
  const pausePomodoro = () => {
    setPomodoroRunning(false)
  }
  
  const resetPomodoro = () => {
    setPomodoroRunning(false)
    const times = { work: 25 * 60, shortBreak: 5 * 60, longBreak: 15 * 60 }
    setPomodoroTime(times[pomodoroMode])
  }
  
  const switchPomodoroMode = (mode) => {
    setPomodoroMode(mode)
    setPomodoroRunning(false)
    const times = { work: 25 * 60, shortBreak: 5 * 60, longBreak: 15 * 60 }
    setPomodoroTime(times[mode])
  }
  
  // Habits
  const addHabit = (name) => {
    if (!name.trim()) return
    setHabits(prev => [...prev, {
      id: generateId(),
      name: name.trim(),
      completedDates: [],
      createdAt: new Date().toISOString()
    }])
  }
  
  const toggleHabit = (habitId) => {
    const today = new Date().toDateString()
    setHabits(prev => prev.map(habit => {
      if (habit.id === habitId) {
        const completedDates = habit.completedDates || []
        const isCompletedToday = completedDates.includes(today)
        return {
          ...habit,
          completedDates: isCompletedToday
            ? completedDates.filter(d => d !== today)
            : [...completedDates, today]
        }
      }
      return habit
    }))
  }
  
  const getHabitStreak = (habit) => {
    const dates = habit.completedDates || []
    if (dates.length === 0) return 0
    
    let streak = 0
    const today = new Date()
    
    for (let i = 0; i < 365; i++) {
      const checkDate = new Date(today)
      checkDate.setDate(checkDate.getDate() - i)
      const dateStr = checkDate.toDateString()
      
      if (dates.includes(dateStr)) {
        streak++
      } else if (i > 0) {
        break
      }
    }
    
    return streak
  }
  
  // ==================== COMPUTED VALUES ====================
  
  const filteredTasks = tasks
    .filter(task => {
      // Search
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesSearch = 
          task.title.toLowerCase().includes(query) ||
          task.description?.toLowerCase().includes(query) ||
          task.tags?.some(tag => tag.toLowerCase().includes(query))
        if (!matchesSearch) return false
      }
      
      // Smart filter
      if (filter === 'today') {
        return isToday(task.dueDate) && !task.completed
      } else if (filter === 'upcoming') {
        return isThisWeek(task.dueDate) && !task.completed
      } else if (filter === 'overdue') {
        return isOverdue(task.dueDate, task.dueTime) && !task.completed
      } else if (filter === 'starred') {
        return task.starred && !task.completed
      } else if (filter === 'completed') {
        return task.completed
      }
      
      // Default: show non-completed
      if (filter === 'all') {
        return !task.completed
      }
      
      return true
    })
    .filter(task => {
      if (categoryFilter !== 'all') {
        return task.category === categoryFilter
      }
      return true
    })
    .filter(task => {
      if (projectFilter !== 'all') {
        return task.project === projectFilter
      }
      return true
    })
    .sort((a, b) => {
      if (sortBy === 'dueDate') {
        if (!a.dueDate) return 1
        if (!b.dueDate) return -1
        return new Date(a.dueDate) - new Date(b.dueDate)
      } else if (sortBy === 'priority') {
        return getPriorityWeight(b.priority) - getPriorityWeight(a.priority)
      } else if (sortBy === 'alphabetical') {
        return a.title.localeCompare(b.title)
      } else if (sortBy === 'starred') {
        if (a.starred && !b.starred) return -1
        if (!a.starred && b.starred) return 1
        return 0
      }
      // Default: created date (newest first)
      return new Date(b.createdAt) - new Date(a.createdAt)
    })
  
  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length,
    overdue: tasks.filter(t => !t.completed && isOverdue(t.dueDate, t.dueTime)).length,
    todayTasks: tasks.filter(t => isToday(t.dueDate)).length,
    starred: tasks.filter(t => t.starred && !t.completed).length,
  }
  
  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0
  
  const maxStreak = habits.reduce((max, h) => Math.max(max, getHabitStreak(h)), 0)
  
  // ==================== RENDER ====================
  
  return (
    <div className="app">
      {toast && <div className="toast">{toast}</div>}
      
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div>
            <h1>TaskMaster <span className="pro-badge">PRO</span></h1>
            <p>
              {stats.pending} tasks pending
              {stats.overdue > 0 && <span className="overdue-count"> • {stats.overdue} overdue</span>}
              {maxStreak > 0 && <span className="streak">🔥 {maxStreak}</span>}
            </p>
          </div>
          <div className="header-right">
            <div className="header-date">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</div>
            {!settings.notificationsEnabled && notificationPermission !== 'denied' && (
              <button className="enable-notifications-btn" onClick={enableNotifications} title="Enable reminders">
                <Icons.Bell />
              </button>
            )}
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="main">
        {activeTab === 'home' && (
          <>
            {/* Search */}
            <div className="search-bar">
              <Icons.Search />
              <input
                type="text"
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button className="sort-btn" onClick={() => setShowSortMenu(!showSortMenu)}>
                <Icons.Sort />
              </button>
            </div>
            
            {showSortMenu && (
              <div className="sort-menu">
                {SORT_OPTIONS.map(option => (
                  <button
                    key={option.id}
                    className={sortBy === option.id ? 'active' : ''}
                    onClick={() => { setSortBy(option.id); setShowSortMenu(false) }}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
            
            {/* Smart Filters */}
            <div className="smart-filters">
              {[
                { id: 'all', label: 'All', count: stats.pending },
                { id: 'today', label: 'Today', count: tasks.filter(t => isToday(t.dueDate) && !t.completed).length },
                { id: 'upcoming', label: 'Upcoming', count: tasks.filter(t => isThisWeek(t.dueDate) && !t.completed).length },
                { id: 'overdue', label: 'Overdue', count: stats.overdue },
                { id: 'starred', label: '⭐ Starred', count: stats.starred },
                { id: 'completed', label: 'Done', count: stats.completed },
              ].map(f => (
                <button
                  key={f.id}
                  className={`smart-filter ${filter === f.id ? 'active' : ''} ${f.id === 'overdue' && f.count > 0 ? 'has-overdue' : ''}`}
                  onClick={() => setFilter(f.id)}
                >
                  {f.label}
                  {f.count > 0 && <span className="count">{f.count}</span>}
                </button>
              ))}
            </div>
            
            {/* Category Filter */}
            <div className="category-filter">
              <button
                className={`filter-btn ${categoryFilter === 'all' ? 'active' : ''}`}
                onClick={() => setCategoryFilter('all')}
              >
                All
              </button>
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  className={`filter-btn ${categoryFilter === cat.id ? 'active' : ''}`}
                  style={{ '--cat-color': cat.color }}
                  onClick={() => setCategoryFilter(cat.id)}
                >
                  {cat.icon} {cat.name}
                </button>
              ))}
            </div>
            
            {/* Task List */}
            <div className="task-list">
              {filteredTasks.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">✨</div>
                  <h3>{filter === 'completed' ? 'No completed tasks yet' : 'All caught up!'}</h3>
                  <p>Press <kbd>N</kbd> to add a new task</p>
                </div>
              ) : (
                filteredTasks.map(task => (
                  <div
                    key={task.id}
                    className={`task-card ${task.completed ? 'completed' : ''} ${isOverdue(task.dueDate, task.dueTime) && !task.completed ? 'overdue' : ''}`}
                  >
                    <div
                      className={`checkbox ${task.completed ? 'checked' : ''}`}
                      onClick={() => toggleTask(task.id)}
                    >
                      {task.completed && <Icons.Check />}
                    </div>
                    <div className="task-content" onClick={() => openViewModal(task)}>
                      <div className="task-header">
                        <span className="task-title">{task.title}</span>
                        <button className="star-btn" onClick={(e) => toggleStar(task.id, e)}>
                          <Icons.Star filled={task.starred} />
                        </button>
                      </div>
                      {task.description && <p className="task-description">{task.description}</p>}
                      <div className="task-meta">
                        {task.priority !== 'none' && (
                          <span
                            className="priority-badge"
                            style={{
                              backgroundColor: PRIORITIES[task.priority]?.bg,
                              color: PRIORITIES[task.priority]?.color
                            }}
                          >
                            {PRIORITIES[task.priority]?.label}
                          </span>
                        )}
                        <span className="category-badge">
                          {CATEGORIES.find(c => c.id === task.category)?.icon}
                        </span>
                        {task.dueDate && (
                          <span className={`due-date ${isOverdue(task.dueDate, task.dueTime) && !task.completed ? 'overdue' : ''}`}>
                            <Icons.Clock />
                            {formatDate(task.dueDate)}
                            {task.dueTime && ` ${task.dueTime}`}
                          </span>
                        )}
                        {task.reminder && task.reminder !== 'none' && (
                          <span className="reminder-badge">
                            <Icons.BellRing />
                          </span>
                        )}
                        {task.repeat !== 'none' && (
                          <span className="repeat-badge"><Icons.Repeat /></span>
                        )}
                        {task.subtasks?.length > 0 && (
                          <span className="subtask-count">
                            <Icons.Subtask />
                            {task.subtasks.filter(s => s.completed).length}/{task.subtasks.length}
                          </span>
                        )}
                        {task.estimatedTime && (
                          <span className="time-estimate">
                            <Icons.Time />
                            {formatDuration(parseInt(task.estimatedTime))}
                          </span>
                        )}
                        {task.notes && <span className="has-notes"><Icons.Note /></span>}
                      </div>
                      {task.tags?.length > 0 && (
                        <div className="task-tags">
                          {task.tags.map(tag => (
                            <span key={tag} className="tag"><Icons.Tag />{tag}</span>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="task-actions">
                      <button
                        className="action-btn play"
                        onClick={(e) => { e.stopPropagation(); setActiveTab('pomodoro'); startPomodoro(task) }}
                        title="Start Pomodoro"
                      >
                        <Icons.Play />
                      </button>
                      <button
                        className="action-btn"
                        onClick={(e) => { e.stopPropagation(); deleteTask(task.id) }}
                        title="Delete"
                      >
                        <Icons.Delete />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}
        
        {activeTab === 'calendar' && (
          <div className="calendar-view">
            <h2>📅 Calendar</h2>
            
            {/* Overdue */}
            {tasks.filter(t => !t.completed && isOverdue(t.dueDate, t.dueTime)).length > 0 && (
              <div className="calendar-section overdue">
                <h3>⚠️ Overdue</h3>
                <div className="calendar-tasks">
                  {tasks
                    .filter(t => !t.completed && isOverdue(t.dueDate, t.dueTime))
                    .map(task => (
                      <div key={task.id} className="calendar-task overdue" onClick={() => openViewModal(task)}>
                        <div
                          className={`checkbox ${task.completed ? 'checked' : ''}`}
                          onClick={(e) => { e.stopPropagation(); toggleTask(task.id) }}
                        >
                          {task.completed && <Icons.Check />}
                        </div>
                        <span className="calendar-date">{formatDate(task.dueDate)}</span>
                        <span className="calendar-title">{task.title}</span>
                      </div>
                    ))}
                </div>
              </div>
            )}
            
            {/* Today */}
            <div className="calendar-section">
              <h3>Today</h3>
              <div className="calendar-tasks">
                {tasks.filter(t => isToday(t.dueDate)).length === 0 ? (
                  <p className="no-tasks">No tasks scheduled for today</p>
                ) : (
                  tasks.filter(t => isToday(t.dueDate)).map(task => (
                    <div key={task.id} className={`calendar-task ${task.completed ? 'completed' : ''}`} onClick={() => openViewModal(task)}>
                      <div
                        className={`checkbox ${task.completed ? 'checked' : ''}`}
                        onClick={(e) => { e.stopPropagation(); toggleTask(task.id) }}
                      >
                        {task.completed && <Icons.Check />}
                      </div>
                      <span className="calendar-time">{task.dueTime || 'All day'}</span>
                      <span className="calendar-title">{task.title}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
            
            {/* Upcoming */}
            <div className="calendar-section">
              <h3>This Week</h3>
              <div className="calendar-tasks">
                {tasks.filter(t => !isToday(t.dueDate) && isThisWeek(t.dueDate) && !t.completed).length === 0 ? (
                  <p className="no-tasks">No upcoming tasks this week</p>
                ) : (
                  tasks
                    .filter(t => !isToday(t.dueDate) && isThisWeek(t.dueDate) && !t.completed)
                    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
                    .map(task => (
                      <div key={task.id} className="calendar-task" onClick={() => openViewModal(task)}>
                        <div
                          className={`checkbox ${task.completed ? 'checked' : ''}`}
                          onClick={(e) => { e.stopPropagation(); toggleTask(task.id) }}
                        >
                          {task.completed && <Icons.Check />}
                        </div>
                        <span className="calendar-date">{formatDate(task.dueDate)}</span>
                        <span className="calendar-title">{task.title}</span>
                      </div>
                    ))
                )}
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'pomodoro' && (
          <div className="pomodoro-view">
            <h2>🍅 Focus Timer</h2>
            
            <div className="pomodoro-modes">
              <button className={`mode-btn ${pomodoroMode === 'work' ? 'active' : ''}`} onClick={() => switchPomodoroMode('work')}>
                Work
              </button>
              <button className={`mode-btn ${pomodoroMode === 'shortBreak' ? 'active' : ''}`} onClick={() => switchPomodoroMode('shortBreak')}>
                Short Break
              </button>
              <button className={`mode-btn ${pomodoroMode === 'longBreak' ? 'active' : ''}`} onClick={() => switchPomodoroMode('longBreak')}>
                Long Break
              </button>
            </div>
            
            <div className={`pomodoro-timer ${pomodoroRunning ? 'running' : ''}`}>
              <div className="timer-display">{formatTime(pomodoroTime)}</div>
              {pomodoroTask && (
                <p className="current-task">Working on: {pomodoroTask.title}</p>
              )}
            </div>
            
            <div className="pomodoro-controls">
              <button className="control-btn reset" onClick={resetPomodoro}>
                <Icons.Reset />
              </button>
              <button className="control-btn play-pause" onClick={pomodoroRunning ? pausePomodoro : () => startPomodoro(pomodoroTask)}>
                {pomodoroRunning ? <Icons.Pause /> : <Icons.Play />}
              </button>
            </div>
            
            <div className="pomodoro-stats">
              <div className="pomo-stat">
                <div className="pomo-stat-value">{pomodoroSessions}</div>
                <div className="pomo-stat-label">Sessions Today</div>
              </div>
              <div className="pomo-stat">
                <div className="pomo-stat-value">{formatDuration(totalFocusTime)}</div>
                <div className="pomo-stat-label">Total Focus</div>
              </div>
            </div>
            
            {tasks.filter(t => !t.completed).length > 0 && (
              <div className="quick-start">
                <h3>Quick Start</h3>
                <div className="quick-tasks">
                  {tasks.filter(t => !t.completed).slice(0, 3).map(task => (
                    <button key={task.id} className="quick-task" onClick={() => { setPomodoroTask(task); startPomodoro(task) }}>
                      <Icons.Play />
                      {task.title}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
        
        {activeTab === 'stats' && (
          <div className="stats-view">
            <h2>📊 Statistics</h2>
            
            <div className="stats-grid">
              <div className="stat-card completed">
                <div className="stat-value">{stats.completed}</div>
                <div className="stat-label">Completed</div>
              </div>
              <div className="stat-card pending">
                <div className="stat-value">{stats.pending}</div>
                <div className="stat-label">Pending</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{pomodoroSessions}</div>
                <div className="stat-label">Pomodoros</div>
              </div>
              <div className="stat-card high">
                <div className="stat-value">{stats.overdue}</div>
                <div className="stat-label">Overdue</div>
              </div>
            </div>
            
            <div className="progress-section">
              <h3>Completion Rate</h3>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${completionRate}%` }} />
              </div>
              <p>{completionRate}% of all tasks completed</p>
            </div>
            
            <h3>By Category</h3>
            <div className="category-stats">
              {CATEGORIES.map(cat => {
                const catTasks = tasks.filter(t => t.category === cat.id)
                const catCompleted = catTasks.filter(t => t.completed).length
                const percent = catTasks.length > 0 ? (catCompleted / catTasks.length) * 100 : 0
                return (
                  <div key={cat.id} className="category-stat">
                    <span className="cat-icon">{cat.icon}</span>
                    <span className="cat-name">{cat.name}</span>
                    <div className="cat-bar">
                      <div className="cat-fill" style={{ width: `${percent}%`, backgroundColor: cat.color }} />
                    </div>
                    <span className="cat-count">{catCompleted}/{catTasks.length}</span>
                  </div>
                )
              })}
            </div>
            
            <div className="habits-section">
              <h3>🔥 Daily Habits</h3>
              {habits.length === 0 ? (
                <p className="no-habits">No habits yet. Add one below!</p>
              ) : (
                habits.map(habit => {
                  const today = new Date().toDateString()
                  const isDoneToday = (habit.completedDates || []).includes(today)
                  const streak = getHabitStreak(habit)
                  return (
                    <div key={habit.id} className={`habit-item ${isDoneToday ? 'done' : ''}`} onClick={() => toggleHabit(habit.id)}>
                      <div className={`habit-check ${isDoneToday ? 'checked' : ''}`}>
                        {isDoneToday && <Icons.Check />}
                      </div>
                      <span className="habit-name">{habit.name}</span>
                      {streak > 0 && (
                        <span className="habit-streak">
                          <Icons.Flame />
                          {streak}
                        </span>
                      )}
                    </div>
                  )
                })
              )}
              <div className="add-habit">
                <input
                  type="text"
                  placeholder="+ Add new habit..."
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && e.target.value) {
                      addHabit(e.target.value)
                      e.target.value = ''
                    }
                  }}
                />
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'settings' && (
          <div className="settings-view">
            <h2>⚙️ Settings</h2>
            
            {/* Install PWA */}
            {!isInstalled && installPrompt && (
              <div className="settings-section install-section">
                <h3>📱 Install App</h3>
                <p>Install TaskMaster PRO on your device for the best experience with offline support and push notifications.</p>
                <button className="settings-btn primary" onClick={handleInstall}>
                  <Icons.Install />
                  Install App
                </button>
              </div>
            )}
            
            {/* Notifications */}
            <div className="settings-section">
              <h3>🔔 Notifications</h3>
              {notificationPermission === 'granted' ? (
                <>
                  <div className="setting-row">
                    <span>Push Notifications</span>
                    <label className="toggle">
                      <input
                        type="checkbox"
                        checked={settings.notificationsEnabled}
                        onChange={(e) => setSettings(prev => ({ ...prev, notificationsEnabled: e.target.checked }))}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                  <div className="setting-row">
                    <span>Sound</span>
                    <label className="toggle">
                      <input
                        type="checkbox"
                        checked={settings.soundEnabled}
                        onChange={(e) => setSettings(prev => ({ ...prev, soundEnabled: e.target.checked }))}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                  <div className="setting-row">
                    <span>Vibration</span>
                    <label className="toggle">
                      <input
                        type="checkbox"
                        checked={settings.vibrationEnabled}
                        onChange={(e) => setSettings(prev => ({ ...prev, vibrationEnabled: e.target.checked }))}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                  <div className="setting-row">
                    <span>Default Reminder</span>
                    <select
                      value={settings.defaultReminder}
                      onChange={(e) => setSettings(prev => ({ ...prev, defaultReminder: e.target.value }))}
                    >
                      {REMINDER_OPTIONS.map(opt => (
                        <option key={opt.id} value={opt.id}>{opt.label}</option>
                      ))}
                    </select>
                  </div>
                </>
              ) : notificationPermission === 'denied' ? (
                <p>Notifications are blocked. Please enable them in your browser settings.</p>
              ) : (
                <button className="settings-btn" onClick={enableNotifications}>
                  <Icons.Bell active />
                  Enable Notifications
                </button>
              )}
            </div>
            
            {/* Keyboard Shortcuts */}
            <div className="settings-section">
              <h3>⌨️ Keyboard Shortcuts</h3>
              <div className="shortcuts-list">
                <div className="shortcut"><kbd>N</kbd> New task</div>
                <div className="shortcut"><kbd>1-5</kbd> Switch tabs</div>
                <div className="shortcut"><kbd>Ctrl+Z</kbd> Undo delete</div>
                <div className="shortcut"><kbd>Esc</kbd> Close modal</div>
              </div>
            </div>
            
            {/* Data */}
            <div className="settings-section">
              <h3>💾 Data Management</h3>
              <button className="settings-btn" onClick={exportData}>
                <Icons.Download />
                Export Backup
              </button>
              <label className="settings-btn">
                <Icons.Upload />
                Import Backup
                <input type="file" accept=".json" onChange={importData} style={{ display: 'none' }} />
              </label>
              <button
                className="settings-btn danger"
                onClick={() => {
                  if (confirm('Are you sure you want to delete all tasks? This cannot be undone.')) {
                    setTasks([])
                    showToast('All tasks deleted')
                  }
                }}
              >
                <Icons.Delete />
                Clear All Tasks
              </button>
            </div>
            
            {/* About */}
            <div className="settings-section">
              <h3>ℹ️ About</h3>
              <p><strong>TaskMaster PRO</strong> v2.0</p>
              <p className="features-list">
                Enterprise-grade task management with reminders, alarms, Pomodoro timer, habit tracking, subtasks, tags, recurring tasks, calendar view, statistics, and more.
              </p>
            </div>
          </div>
        )}
      </main>
      
      {/* Add Button */}
      {activeTab === 'home' && (
        <button className="add-btn" onClick={openAddModal}>
          <Icons.Plus />
        </button>
      )}
      
      {/* Undo Button */}
      {deletedTask && (
        <button className="undo-btn" onClick={undoDelete}>
          <Icons.Undo />
          Undo
        </button>
      )}
      
      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        <button className={`nav-item ${activeTab === 'home' ? 'active' : ''}`} onClick={() => setActiveTab('home')}>
          <Icons.Home active={activeTab === 'home'} />
          <span>Tasks</span>
        </button>
        <button className={`nav-item ${activeTab === 'calendar' ? 'active' : ''}`} onClick={() => setActiveTab('calendar')}>
          <Icons.Calendar active={activeTab === 'calendar'} />
          <span>Calendar</span>
        </button>
        <button className={`nav-item ${activeTab === 'pomodoro' ? 'active' : ''}`} onClick={() => setActiveTab('pomodoro')}>
          <Icons.Timer active={activeTab === 'pomodoro'} />
          <span>Focus</span>
        </button>
        <button className={`nav-item ${activeTab === 'stats' ? 'active' : ''}`} onClick={() => setActiveTab('stats')}>
          <Icons.Stats active={activeTab === 'stats'} />
          <span>Stats</span>
        </button>
        <button className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}>
          <Icons.Settings active={activeTab === 'settings'} />
          <span>Settings</span>
        </button>
      </nav>
      
      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className={`modal ${modalType === 'view' ? 'task-detail' : ''}`} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{modalType === 'add' ? 'New Task' : modalType === 'edit' ? 'Edit Task' : selectedTask?.title}</h2>
              <div className="modal-actions">
                {modalType === 'view' && (
                  <button className="edit-btn" onClick={() => openEditModal(selectedTask)}>Edit</button>
                )}
                <button className="close-btn" onClick={() => setShowModal(false)}>
                  <Icons.Close />
                </button>
              </div>
            </div>
            
            <div className="modal-body">
              {modalType === 'view' && selectedTask ? (
                <>
                  <div className="detail-header">
                    <div
                      className={`checkbox large ${selectedTask.completed ? 'checked' : ''}`}
                      onClick={() => toggleTask(selectedTask.id)}
                    >
                      {selectedTask.completed && <Icons.Check />}
                    </div>
                    <div className="detail-title-section">
                      <h3 className={selectedTask.completed ? 'completed' : ''}>{selectedTask.title}</h3>
                      <button className="star-btn" onClick={() => toggleStar(selectedTask.id)}>
                        <Icons.Star filled={selectedTask.starred} />
                      </button>
                    </div>
                  </div>
                  
                  {selectedTask.description && (
                    <div className="detail-section">
                      <p className="description">{selectedTask.description}</p>
                    </div>
                  )}
                  
                  <div className="detail-meta">
                    {selectedTask.priority !== 'none' && (
                      <span
                        className="priority-badge"
                        style={{
                          backgroundColor: PRIORITIES[selectedTask.priority]?.bg,
                          color: PRIORITIES[selectedTask.priority]?.color
                        }}
                      >
                        {PRIORITIES[selectedTask.priority]?.label}
                      </span>
                    )}
                    <span className="category-badge" style={{ backgroundColor: CATEGORIES.find(c => c.id === selectedTask.category)?.color + '20', color: CATEGORIES.find(c => c.id === selectedTask.category)?.color }}>
                      {CATEGORIES.find(c => c.id === selectedTask.category)?.icon} {CATEGORIES.find(c => c.id === selectedTask.category)?.name}
                    </span>
                    {selectedTask.dueDate && (
                      <span className={`due-badge ${isOverdue(selectedTask.dueDate, selectedTask.dueTime) && !selectedTask.completed ? 'overdue' : ''}`}>
                        <Icons.Clock />
                        {formatDate(selectedTask.dueDate)}
                        {selectedTask.dueTime && ` at ${selectedTask.dueTime}`}
                      </span>
                    )}
                    {selectedTask.reminder && selectedTask.reminder !== 'none' && (
                      <span className="due-badge">
                        <Icons.BellRing />
                        {REMINDER_OPTIONS.find(r => r.id === selectedTask.reminder)?.label}
                      </span>
                    )}
                    {selectedTask.repeat !== 'none' && (
                      <span className="due-badge">
                        <Icons.Repeat />
                        {REPEAT_OPTIONS.find(r => r.id === selectedTask.repeat)?.label}
                      </span>
                    )}
                    {selectedTask.estimatedTime && (
                      <span className="due-badge">
                        <Icons.Time />
                        Est: {formatDuration(parseInt(selectedTask.estimatedTime))}
                      </span>
                    )}
                  </div>
                  
                  {selectedTask.tags?.length > 0 && (
                    <div className="detail-tags">
                      {selectedTask.tags.map(tag => (
                        <span key={tag} className="tag"><Icons.Tag />{tag}</span>
                      ))}
                    </div>
                  )}
                  
                  {selectedTask.subtasks?.length > 0 && (
                    <div className="subtasks-section">
                      <h4>Subtasks ({selectedTask.subtasks.filter(s => s.completed).length}/{selectedTask.subtasks.length})</h4>
                      <div className="subtasks-list">
                        {selectedTask.subtasks.map((subtask, index) => (
                          <div
                            key={subtask.id}
                            className={`subtask ${subtask.completed ? 'completed' : ''}`}
                            onClick={() => toggleSubtask(index)}
                          >
                            <div className={`checkbox small ${subtask.completed ? 'checked' : ''}`}>
                              {subtask.completed && <Icons.Check />}
                            </div>
                            <span>{subtask.title}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {selectedTask.notes && (
                    <div className="notes-section">
                      <h4><Icons.Note /> Notes</h4>
                      <p>{selectedTask.notes}</p>
                    </div>
                  )}
                  
                  <div className="detail-actions">
                    <button className="action-btn primary" onClick={() => { setActiveTab('pomodoro'); startPomodoro(selectedTask); setShowModal(false) }}>
                      <Icons.Play />
                      Start Focus Session
                    </button>
                    <button className="action-btn danger" onClick={() => deleteTask(selectedTask.id)}>
                      <Icons.Delete />
                      Delete Task
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="form-group">
                    <label>Task Title *</label>
                    <input
                      type="text"
                      placeholder="What needs to be done?"
                      value={formData.title}
                      onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                      autoFocus
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Description</label>
                    <textarea
                      placeholder="Add details..."
                      rows={2}
                      value={formData.description}
                      onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    />
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group half">
                      <label>Due Date</label>
                      <input
                        type="date"
                        value={formData.dueDate}
                        onChange={(e) => setFormData(prev => ({ ...prev, dueDate: e.target.value }))}
                      />
                    </div>
                    <div className="form-group half">
                      <label>Time</label>
                      <input
                        type="time"
                        value={formData.dueTime}
                        onChange={(e) => setFormData(prev => ({ ...prev, dueTime: e.target.value }))}
                      />
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label>⏰ Reminder</label>
                    <div className="reminder-options">
                      {REMINDER_OPTIONS.map(opt => (
                        <button
                          key={opt.id}
                          type="button"
                          className={`reminder-option ${formData.reminder === opt.id ? 'selected' : ''}`}
                          onClick={() => setFormData(prev => ({ ...prev, reminder: opt.id }))}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label>Priority</label>
                    <div className="priority-options">
                      {Object.entries(PRIORITIES).map(([key, value]) => (
                        <button
                          key={key}
                          type="button"
                          className={`priority-option ${formData.priority === key ? 'selected' : ''}`}
                          style={{ '--priority-color': value.color, '--priority-bg': value.bg }}
                          onClick={() => setFormData(prev => ({ ...prev, priority: key }))}
                        >
                          {value.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label>Category</label>
                    <div className="category-options">
                      {CATEGORIES.map(cat => (
                        <button
                          key={cat.id}
                          type="button"
                          className={`category-option ${formData.category === cat.id ? 'selected' : ''}`}
                          style={{ '--cat-color': cat.color }}
                          onClick={() => setFormData(prev => ({ ...prev, category: cat.id }))}
                        >
                          {cat.icon} {cat.name}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group half">
                      <label>🔄 Repeat</label>
                      <div className="repeat-options">
                        {REPEAT_OPTIONS.map(opt => (
                          <button
                            key={opt.id}
                            type="button"
                            className={`repeat-option ${formData.repeat === opt.id ? 'selected' : ''}`}
                            onClick={() => setFormData(prev => ({ ...prev, repeat: opt.id }))}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="form-group half">
                      <label>⏱️ Time Estimate (min)</label>
                      <input
                        type="number"
                        placeholder="30"
                        min="1"
                        value={formData.estimatedTime}
                        onChange={(e) => setFormData(prev => ({ ...prev, estimatedTime: e.target.value }))}
                      />
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label>🏷️ Tags</label>
                    <div className="tags-input">
                      {DEFAULT_TAGS.map(tag => (
                        <button
                          key={tag}
                          type="button"
                          className={`tag-option ${formData.tags.includes(tag) ? 'selected' : ''}`}
                          onClick={() => setFormData(prev => ({
                            ...prev,
                            tags: prev.tags.includes(tag)
                              ? prev.tags.filter(t => t !== tag)
                              : [...prev.tags, tag]
                          }))}
                        >
                          #{tag}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label>📋 Subtasks</label>
                    {formData.subtasks.length > 0 && (
                      <div className="subtasks-list">
                        {formData.subtasks.map((st, i) => (
                          <div key={st.id} className="subtask">
                            <div className={`checkbox small ${st.completed ? 'checked' : ''}`}>
                              {st.completed && <Icons.Check />}
                            </div>
                            <span>{st.title}</span>
                            <button
                              className="remove-subtask"
                              onClick={() => setFormData(prev => ({
                                ...prev,
                                subtasks: prev.subtasks.filter((_, idx) => idx !== i)
                              }))}
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                    <input
                      type="text"
                      className="add-subtask-input"
                      placeholder="+ Add subtask..."
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && e.target.value) {
                          addSubtask(e.target.value)
                          e.target.value = ''
                        }
                      }}
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>📝 Notes</label>
                    <textarea
                      placeholder="Additional notes..."
                      rows={3}
                      value={formData.notes}
                      onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                    />
                  </div>
                  
                  <div className="form-group">
                    <label className="star-label">
                      <input
                        type="checkbox"
                        checked={formData.starred}
                        onChange={(e) => setFormData(prev => ({ ...prev, starred: e.target.checked }))}
                      />
                      <Icons.Star filled={formData.starred} />
                      <span>Star this task</span>
                    </label>
                  </div>
                </>
              )}
            </div>
            
            {modalType !== 'view' && (
              <div className="modal-footer">
                <button className="btn secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button className="btn primary" onClick={modalType === 'add' ? addTask : updateTask}>
                  {modalType === 'add' ? 'Add Task' : 'Save Changes'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default App
