import { useState, useEffect, useRef, useCallback } from 'react'
import './App.css'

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
  Filter: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="rgba(255,255,255,0.5)"><path d="M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z"/></svg>,
  Repeat: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="rgba(255,255,255,0.4)"><path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/></svg>,
  Note: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="rgba(255,255,255,0.4)"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zm-2-6H7v-2h10v2zm-4 4H7v-2h6v2zm4-8H7V7h10v2z"/></svg>,
  Subtask: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="rgba(255,255,255,0.4)"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>,
  Undo: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M12.5 8c-2.65 0-5.05.99-6.9 2.6L2 7v9h9l-3.62-3.62c1.39-1.16 3.16-1.88 5.12-1.88 3.54 0 6.55 2.31 7.6 5.5l2.37-.78C21.08 11.03 17.15 8 12.5 8z"/></svg>,
  Download: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="rgba(255,255,255,0.7)"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>,
  Upload: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="rgba(255,255,255,0.7)"><path d="M9 16h6v-6h4l-7-7-7 7h4zm-4 2h14v2H5z"/></svg>,
  Bell: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="rgba(255,255,255,0.4)"><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/></svg>,
  Tag: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58.55 0 1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41 0-.55-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z"/></svg>,
  Flame: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="#F97316"><path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z"/></svg>,
  Kanban: ({ active }) => <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? '#A78BFA' : 'rgba(255,255,255,0.4)'}><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14H5V5h7v12zm7 0h-5V5h5v12z"/></svg>,
  Clock: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="rgba(255,255,255,0.4)"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>,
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
  { id: 'personal', name: 'Personal', color: '#A78BFA', icon: '🔥' },
  { id: 'work', name: 'Work', color: '#F472B6', icon: '💼' },
  { id: 'shopping', name: 'Shopping', color: '#34D399', icon: '🛒' },
  { id: 'health', name: 'Fitness', color: '#FBBF24', icon: '💪' },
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

const isOverdue = (dateStr) => {
  if (!dateStr) return false
  const date = new Date(dateStr)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return date < today
}

const isToday = (dateStr) => {
  if (!dateStr) return false
  return new Date(dateStr).toDateString() === new Date().toDateString()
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

// ==================== DEFAULT TASKS ====================
const getDefaultTasks = () => [
  {
    id: generateId(),
    title: 'Welcome to TaskMaster Pro! 🚀',
    description: 'This is your ultimate task management app. Tap on any task to see all features!',
    completed: false,
    priority: 'high',
    category: 'personal',
    dueDate: new Date().toISOString().split('T')[0],
    dueTime: '',
    starred: true,
    tags: ['important'],
    subtasks: [
      { id: generateId(), title: 'Explore the app', completed: false },
      { id: generateId(), title: 'Add your first task', completed: false },
      { id: generateId(), title: 'Try the Pomodoro timer', completed: false },
    ],
    repeat: 'none',
    reminder: '',
    notes: 'Click the + button to add new tasks. Star important ones!',
    createdAt: new Date().toISOString(),
    timeSpent: 0,
  },
  {
    id: generateId(),
    title: 'Try the Pomodoro Timer ⏱️',
    description: 'Focus for 25 minutes, then take a break!',
    completed: false,
    priority: 'medium',
    category: 'learning',
    dueDate: '',
    dueTime: '',
    starred: false,
    tags: ['quick'],
    subtasks: [],
    repeat: 'none',
    reminder: '',
    notes: '',
    createdAt: new Date().toISOString(),
    timeSpent: 0,
  },
]

// ==================== MAIN APP ====================
function App() {
  // Core State
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('taskmaster_pro_tasks')
    return saved ? JSON.parse(saved) : getDefaultTasks()
  })
  const [deletedTasks, setDeletedTasks] = useState([])
  const [activeTab, setActiveTab] = useState('tasks')
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [viewingTask, setViewingTask] = useState(null)
  
  // Filter & Sort State
  const [searchQuery, setSearchQuery] = useState('')
  const [filterCategory, setFilterCategory] = useState('all')
  const [smartFilter, setSmartFilter] = useState('all') // all, today, upcoming, overdue, starred
  const [sortBy, setSortBy] = useState('created')
  const [showSortMenu, setShowSortMenu] = useState(false)
  
  // Pomodoro State
  const [pomodoroTime, setPomodoroTime] = useState(25 * 60)
  const [pomodoroRunning, setPomodoroRunning] = useState(false)
  const [pomodoroTask, setPomodoroTask] = useState(null)
  const [pomodoroMode, setPomodoroMode] = useState('work') // work, shortBreak, longBreak
  const [pomodoroSessions, setPomodoroSessions] = useState(0)
  const pomodoroRef = useRef(null)
  
  // Habits State
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem('taskmaster_habits')
    return saved ? JSON.parse(saved) : []
  })
  
  // New Task Form State
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    priority: 'none',
    category: 'personal',
    dueDate: '',
    dueTime: '',
    starred: false,
    tags: [],
    subtasks: [],
    repeat: 'none',
    reminder: '',
    notes: '',
  })
  
  // Toast/Undo State
  const [toast, setToast] = useState(null)
  
  // ==================== EFFECTS ====================
  
  // Save tasks
  useEffect(() => {
    localStorage.setItem('taskmaster_pro_tasks', JSON.stringify(tasks))
  }, [tasks])
  
  // Save habits
  useEffect(() => {
    localStorage.setItem('taskmaster_habits', JSON.stringify(habits))
  }, [habits])
  
  // Pomodoro Timer
  useEffect(() => {
    if (pomodoroRunning && pomodoroTime > 0) {
      pomodoroRef.current = setInterval(() => {
        setPomodoroTime(t => t - 1)
      }, 1000)
    } else if (pomodoroTime === 0) {
      // Timer finished
      setPomodoroRunning(false)
      if (pomodoroMode === 'work') {
        setPomodoroSessions(s => s + 1)
        showToast('🎉 Pomodoro complete! Take a break.')
        if (Notification.permission === 'granted') {
          new Notification('Pomodoro Complete!', { body: 'Time for a break!' })
        }
      } else {
        showToast('⏰ Break over! Ready to focus?')
      }
    }
    return () => clearInterval(pomodoroRef.current)
  }, [pomodoroRunning, pomodoroTime, pomodoroMode])
  
  // Request notification permission
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }
  }, [])
  
  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return
      
      if (e.key === 'n' && !showAddModal) {
        e.preventDefault()
        setShowAddModal(true)
      }
      if (e.key === 'Escape') {
        setShowAddModal(false)
        setEditingTask(null)
        setViewingTask(null)
      }
      if (e.key === '1') setActiveTab('tasks')
      if (e.key === '2') setActiveTab('calendar')
      if (e.key === '3') setActiveTab('pomodoro')
      if (e.key === '4') setActiveTab('stats')
      if (e.key === '5') setActiveTab('settings')
      if (e.ctrlKey && e.key === 'z' && deletedTasks.length > 0) {
        e.preventDefault()
        undoDelete()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [showAddModal, deletedTasks])
  
  // ==================== TASK FUNCTIONS ====================
  
  const showToast = (message, duration = 3000) => {
    setToast(message)
    setTimeout(() => setToast(null), duration)
  }
  
  const addTask = () => {
    if (!newTask.title.trim()) return
    const task = {
      id: generateId(),
      ...newTask,
      completed: false,
      createdAt: new Date().toISOString(),
      timeSpent: 0,
    }
    setTasks([task, ...tasks])
    setNewTask({
      title: '', description: '', priority: 'none', category: 'personal',
      dueDate: '', dueTime: '', starred: false, tags: [], subtasks: [],
      repeat: 'none', reminder: '', notes: '',
    })
    setShowAddModal(false)
    showToast('✅ Task added!')
  }
  
  const updateTask = (updatedTask) => {
    setTasks(tasks.map(t => t.id === updatedTask.id ? updatedTask : t))
    setEditingTask(null)
    setViewingTask(null)
    showToast('💾 Task updated!')
  }
  
  const toggleTask = (id) => {
    setTasks(tasks.map(task => {
      if (task.id === id) {
        const completed = !task.completed
        if (completed && task.repeat !== 'none') {
          // Create next recurring task
          const nextDate = getNextRecurringDate(task.dueDate, task.repeat)
          const newTask = { ...task, id: generateId(), completed: false, dueDate: nextDate }
          setTimeout(() => setTasks(prev => [...prev, newTask]), 100)
        }
        return { ...task, completed }
      }
      return task
    }))
  }
  
  const getNextRecurringDate = (dateStr, repeat) => {
    const date = new Date(dateStr || new Date())
    switch (repeat) {
      case 'daily': date.setDate(date.getDate() + 1); break
      case 'weekly': date.setDate(date.getDate() + 7); break
      case 'monthly': date.setMonth(date.getMonth() + 1); break
      case 'yearly': date.setFullYear(date.getFullYear() + 1); break
    }
    return date.toISOString().split('T')[0]
  }
  
  const deleteTask = (id) => {
    const taskToDelete = tasks.find(t => t.id === id)
    setDeletedTasks([taskToDelete, ...deletedTasks.slice(0, 9)])
    setTasks(tasks.filter(t => t.id !== id))
    showToast('🗑️ Task deleted. Press Ctrl+Z to undo')
  }
  
  const undoDelete = () => {
    if (deletedTasks.length === 0) return
    const [restored, ...rest] = deletedTasks
    setDeletedTasks(rest)
    setTasks([restored, ...tasks])
    showToast('↩️ Task restored!')
  }
  
  const toggleStar = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, starred: !t.starred } : t))
  }
  
  const toggleSubtask = (taskId, subtaskId) => {
    setTasks(tasks.map(task => {
      if (task.id === taskId) {
        return {
          ...task,
          subtasks: task.subtasks.map(st =>
            st.id === subtaskId ? { ...st, completed: !st.completed } : st
          )
        }
      }
      return task
    }))
  }
  
  const addSubtask = (taskId, title) => {
    if (!title.trim()) return
    setTasks(tasks.map(task => {
      if (task.id === taskId) {
        return {
          ...task,
          subtasks: [...task.subtasks, { id: generateId(), title, completed: false }]
        }
      }
      return task
    }))
  }
  
  // ==================== FILTER & SORT ====================
  
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          task.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          task.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesCategory = filterCategory === 'all' || task.category === filterCategory
    
    let matchesSmartFilter = true
    switch (smartFilter) {
      case 'today': matchesSmartFilter = isToday(task.dueDate); break
      case 'upcoming': matchesSmartFilter = isThisWeek(task.dueDate) && !task.completed; break
      case 'overdue': matchesSmartFilter = isOverdue(task.dueDate) && !task.completed; break
      case 'starred': matchesSmartFilter = task.starred; break
      case 'completed': matchesSmartFilter = task.completed; break
    }
    
    return matchesSearch && matchesCategory && matchesSmartFilter
  }).sort((a, b) => {
    // Always show incomplete first unless viewing completed
    if (smartFilter !== 'completed') {
      if (a.completed !== b.completed) return a.completed ? 1 : -1
    }
    
    switch (sortBy) {
      case 'dueDate':
        if (!a.dueDate) return 1
        if (!b.dueDate) return -1
        return new Date(a.dueDate) - new Date(b.dueDate)
      case 'priority':
        return getPriorityWeight(b.priority) - getPriorityWeight(a.priority)
      case 'alphabetical':
        return a.title.localeCompare(b.title)
      case 'starred':
        if (a.starred !== b.starred) return b.starred ? 1 : -1
        return new Date(b.createdAt) - new Date(a.createdAt)
      default:
        return new Date(b.createdAt) - new Date(a.createdAt)
    }
  })
  
  // ==================== STATS ====================
  
  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length,
    overdue: tasks.filter(t => isOverdue(t.dueDate) && !t.completed).length,
    starred: tasks.filter(t => t.starred).length,
    todayTasks: tasks.filter(t => isToday(t.dueDate)).length,
    todayCompleted: tasks.filter(t => isToday(t.dueDate) && t.completed).length,
    byCategory: CATEGORIES.map(cat => ({
      ...cat,
      count: tasks.filter(t => t.category === cat.id).length,
      completed: tasks.filter(t => t.category === cat.id && t.completed).length,
    })),
    byPriority: Object.entries(PRIORITIES).map(([key, val]) => ({
      key,
      ...val,
      count: tasks.filter(t => t.priority === key && !t.completed).length,
    })),
    streak: calculateStreak(),
    totalTimeSpent: tasks.reduce((sum, t) => sum + (t.timeSpent || 0), 0),
  }
  
  function calculateStreak() {
    // Simple streak: consecutive days with completed tasks
    let streak = 0
    const today = new Date()
    for (let i = 0; i < 365; i++) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      const dateStr = date.toISOString().split('T')[0]
      const hasCompleted = tasks.some(t => 
        t.completed && t.dueDate === dateStr
      )
      if (hasCompleted) streak++
      else if (i > 0) break
    }
    return streak
  }
  
  // ==================== POMODORO ====================
  
  const startPomodoro = (task = null) => {
    setPomodoroTask(task)
    setPomodoroMode('work')
    setPomodoroTime(25 * 60)
    setPomodoroRunning(true)
    setActiveTab('pomodoro')
  }
  
  const togglePomodoro = () => {
    setPomodoroRunning(!pomodoroRunning)
  }
  
  const resetPomodoro = () => {
    setPomodoroRunning(false)
    switch (pomodoroMode) {
      case 'work': setPomodoroTime(25 * 60); break
      case 'shortBreak': setPomodoroTime(5 * 60); break
      case 'longBreak': setPomodoroTime(15 * 60); break
    }
  }
  
  const switchPomodoroMode = (mode) => {
    setPomodoroRunning(false)
    setPomodoroMode(mode)
    switch (mode) {
      case 'work': setPomodoroTime(25 * 60); break
      case 'shortBreak': setPomodoroTime(5 * 60); break
      case 'longBreak': setPomodoroTime(15 * 60); break
    }
  }
  
  // ==================== HABITS ====================
  
  const addHabit = (name) => {
    if (!name.trim()) return
    setHabits([...habits, {
      id: generateId(),
      name,
      streak: 0,
      completedDates: [],
      createdAt: new Date().toISOString(),
    }])
    showToast('🎯 Habit created!')
  }
  
  const toggleHabitToday = (habitId) => {
    const today = new Date().toISOString().split('T')[0]
    setHabits(habits.map(h => {
      if (h.id === habitId) {
        const completed = h.completedDates.includes(today)
        const newDates = completed
          ? h.completedDates.filter(d => d !== today)
          : [...h.completedDates, today]
        return { ...h, completedDates: newDates, streak: calculateHabitStreak(newDates) }
      }
      return h
    }))
  }
  
  const calculateHabitStreak = (dates) => {
    let streak = 0
    const today = new Date()
    for (let i = 0; i < 365; i++) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      const dateStr = date.toISOString().split('T')[0]
      if (dates.includes(dateStr)) streak++
      else if (i > 0) break
    }
    return streak
  }
  
  // ==================== EXPORT/IMPORT ====================
  
  const exportData = () => {
    const data = { tasks, habits, exportedAt: new Date().toISOString() }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `taskmaster-backup-${new Date().toISOString().split('T')[0]}.json`
    a.click()
    showToast('📦 Data exported!')
  }
  
  const importData = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result)
        if (data.tasks) setTasks(data.tasks)
        if (data.habits) setHabits(data.habits)
        showToast('📥 Data imported!')
      } catch {
        showToast('❌ Invalid file format')
      }
    }
    reader.readAsText(file)
  }
  
  // ==================== RENDER ====================
  
  return (
    <div className="app">
      {/* Toast */}
      {toast && <div className="toast">{toast}</div>}
      
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div>
            <h1>TaskMaster<span className="pro-badge">PRO</span></h1>
            <p>
              {stats.pending} pending · {stats.overdue > 0 && <span className="overdue-count">{stats.overdue} overdue</span>}
              {stats.streak > 0 && <span className="streak"><Icons.Flame /> {stats.streak} day streak</span>}
            </p>
          </div>
          <div className="header-right">
            <div className="header-date">
              {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main">
        {/* ==================== TASKS TAB ==================== */}
        {activeTab === 'tasks' && (
          <>
            {/* Search */}
            <div className="search-bar">
              <Icons.Search />
              <input 
                type="text" 
                placeholder="Search tasks, tags..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button className="sort-btn" onClick={() => setShowSortMenu(!showSortMenu)}>
                <Icons.Sort />
              </button>
            </div>
            
            {/* Sort Menu */}
            {showSortMenu && (
              <div className="sort-menu">
                {SORT_OPTIONS.map(opt => (
                  <button
                    key={opt.id}
                    className={sortBy === opt.id ? 'active' : ''}
                    onClick={() => { setSortBy(opt.id); setShowSortMenu(false) }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}

            {/* Smart Filters */}
            <div className="smart-filters">
              {[
                { id: 'all', label: 'All', count: stats.total },
                { id: 'today', label: '📅 Today', count: stats.todayTasks },
                { id: 'upcoming', label: '📆 Upcoming', count: tasks.filter(t => isThisWeek(t.dueDate) && !t.completed).length },
                { id: 'overdue', label: '⚠️ Overdue', count: stats.overdue },
                { id: 'starred', label: '⭐ Starred', count: stats.starred },
                { id: 'completed', label: '✅ Done', count: stats.completed },
              ].map(f => (
                <button
                  key={f.id}
                  className={`smart-filter ${smartFilter === f.id ? 'active' : ''} ${f.id === 'overdue' && f.count > 0 ? 'has-overdue' : ''}`}
                  onClick={() => setSmartFilter(f.id)}
                >
                  {f.label} {f.count > 0 && <span className="count">{f.count}</span>}
                </button>
              ))}
            </div>

            {/* Category Filter */}
            <div className="category-filter">
              <button 
                className={`filter-btn ${filterCategory === 'all' ? 'active' : ''}`}
                onClick={() => setFilterCategory('all')}
              >
                All
              </button>
              {CATEGORIES.map(cat => (
                <button 
                  key={cat.id}
                  className={`filter-btn ${filterCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setFilterCategory(cat.id)}
                  style={{ '--cat-color': cat.color }}
                >
                  {cat.icon} {cat.name}
                </button>
              ))}
            </div>

            {/* Task List */}
            <div className="task-list">
              {filteredTasks.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">{smartFilter === 'completed' ? '🎉' : '📝'}</div>
                  <h3>{smartFilter === 'completed' ? 'No completed tasks yet' : 'No tasks found'}</h3>
                  <p>Press <kbd>N</kbd> or tap + to add a task</p>
                </div>
              ) : (
                filteredTasks.map(task => (
                  <div 
                    key={task.id} 
                    className={`task-card ${task.completed ? 'completed' : ''} ${isOverdue(task.dueDate) && !task.completed ? 'overdue' : ''}`}
                  >
                    <div 
                      className={`checkbox ${task.completed ? 'checked' : ''}`}
                      onClick={() => toggleTask(task.id)}
                      style={{ borderColor: PRIORITIES[task.priority]?.color }}
                    >
                      {task.completed && <Icons.Check />}
                    </div>
                    
                    <div className="task-content" onClick={() => setViewingTask(task)}>
                      <div className="task-header">
                        <div className="task-title">{task.title}</div>
                        <button className="star-btn" onClick={(e) => { e.stopPropagation(); toggleStar(task.id) }}>
                          <Icons.Star filled={task.starred} />
                        </button>
                      </div>
                      
                      {task.description && <div className="task-description">{task.description}</div>}
                      
                      <div className="task-meta">
                        <span 
                          className="priority-badge"
                          style={{ backgroundColor: PRIORITIES[task.priority]?.bg, color: PRIORITIES[task.priority]?.color }}
                        >
                          {PRIORITIES[task.priority]?.label}
                        </span>
                        
                        <span className="category-badge">
                          {CATEGORIES.find(c => c.id === task.category)?.icon}
                        </span>
                        
                        {task.dueDate && (
                          <span className={`due-date ${isOverdue(task.dueDate) && !task.completed ? 'overdue' : ''}`}>
                            <Icons.Clock /> {formatDate(task.dueDate)}
                            {task.dueTime && ` ${task.dueTime}`}
                          </span>
                        )}
                        
                        {task.repeat !== 'none' && (
                          <span className="repeat-badge"><Icons.Repeat /></span>
                        )}
                        
                        {task.subtasks?.length > 0 && (
                          <span className="subtask-count">
                            <Icons.Subtask /> {task.subtasks.filter(s => s.completed).length}/{task.subtasks.length}
                          </span>
                        )}
                        
                        {task.notes && <span className="has-notes"><Icons.Note /></span>}
                      </div>
                      
                      {task.tags?.length > 0 && (
                        <div className="task-tags">
                          {task.tags.map(tag => (
                            <span key={tag} className="tag"><Icons.Tag /> {tag}</span>
                          ))}
                        </div>
                      )}
                    </div>
                    
                    <div className="task-actions">
                      <button className="action-btn play" onClick={(e) => { e.stopPropagation(); startPomodoro(task) }} title="Start Pomodoro">
                        <Icons.Timer active={false} />
                      </button>
                      <button className="action-btn delete" onClick={(e) => { e.stopPropagation(); deleteTask(task.id) }}>
                        <Icons.Delete />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}

        {/* ==================== CALENDAR TAB ==================== */}
        {activeTab === 'calendar' && (
          <div className="calendar-view">
            <h2>📅 Schedule</h2>
            
            {/* Today's Tasks */}
            <div className="calendar-section">
              <h3>Today</h3>
              <div className="calendar-tasks">
                {tasks.filter(t => isToday(t.dueDate)).length === 0 ? (
                  <p className="no-tasks">No tasks scheduled for today</p>
                ) : (
                  tasks.filter(t => isToday(t.dueDate)).map(task => (
                    <div key={task.id} className={`calendar-task ${task.completed ? 'completed' : ''}`} onClick={() => setViewingTask(task)}>
                      <div className="calendar-time">{task.dueTime || 'All day'}</div>
                      <div className="calendar-title">{task.title}</div>
                      <div className={`checkbox small ${task.completed ? 'checked' : ''}`} onClick={(e) => { e.stopPropagation(); toggleTask(task.id) }}>
                        {task.completed && <Icons.Check />}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
            
            {/* Upcoming */}
            <div className="calendar-section">
              <h3>Upcoming</h3>
              <div className="calendar-tasks">
                {tasks.filter(t => t.dueDate && !isToday(t.dueDate) && !isOverdue(t.dueDate) && !t.completed)
                  .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
                  .slice(0, 10)
                  .map(task => (
                    <div key={task.id} className="calendar-task" onClick={() => setViewingTask(task)}>
                      <div className="calendar-date">{formatDate(task.dueDate)}</div>
                      <div className="calendar-title">{task.title}</div>
                    </div>
                  ))}
              </div>
            </div>
            
            {/* Overdue */}
            {stats.overdue > 0 && (
              <div className="calendar-section overdue">
                <h3>⚠️ Overdue</h3>
                <div className="calendar-tasks">
                  {tasks.filter(t => isOverdue(t.dueDate) && !t.completed).map(task => (
                    <div key={task.id} className="calendar-task overdue" onClick={() => setViewingTask(task)}>
                      <div className="calendar-date">{formatDate(task.dueDate)}</div>
                      <div className="calendar-title">{task.title}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== POMODORO TAB ==================== */}
        {activeTab === 'pomodoro' && (
          <div className="pomodoro-view">
            <h2>🍅 Pomodoro Timer</h2>
            
            <div className="pomodoro-modes">
              {[
                { id: 'work', label: 'Focus', time: 25 },
                { id: 'shortBreak', label: 'Short Break', time: 5 },
                { id: 'longBreak', label: 'Long Break', time: 15 },
              ].map(mode => (
                <button
                  key={mode.id}
                  className={`mode-btn ${pomodoroMode === mode.id ? 'active' : ''}`}
                  onClick={() => switchPomodoroMode(mode.id)}
                >
                  {mode.label}
                </button>
              ))}
            </div>
            
            <div className={`pomodoro-timer ${pomodoroRunning ? 'running' : ''}`}>
              <div className="timer-display">{formatTime(pomodoroTime)}</div>
              {pomodoroTask && <div className="current-task">Working on: {pomodoroTask.title}</div>}
            </div>
            
            <div className="pomodoro-controls">
              <button className="control-btn reset" onClick={resetPomodoro}>
                <Icons.Reset />
              </button>
              <button className="control-btn play-pause" onClick={togglePomodoro}>
                {pomodoroRunning ? <Icons.Pause /> : <Icons.Play />}
              </button>
            </div>
            
            <div className="pomodoro-stats">
              <div className="pomo-stat">
                <div className="pomo-stat-value">{pomodoroSessions}</div>
                <div className="pomo-stat-label">Sessions Today</div>
              </div>
              <div className="pomo-stat">
                <div className="pomo-stat-value">{Math.round(pomodoroSessions * 25 / 60 * 10) / 10}h</div>
                <div className="pomo-stat-label">Focus Time</div>
              </div>
            </div>
            
            {/* Quick Start */}
            <div className="quick-start">
              <h3>Quick Start</h3>
              <div className="quick-tasks">
                {tasks.filter(t => !t.completed).slice(0, 5).map(task => (
                  <button key={task.id} className="quick-task" onClick={() => startPomodoro(task)}>
                    <Icons.Play /> {task.title}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================== STATS TAB ==================== */}
        {activeTab === 'stats' && (
          <div className="stats-view">
            <h2>📊 Statistics</h2>
            
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-value">{stats.total}</div>
                <div className="stat-label">Total Tasks</div>
              </div>
              <div className="stat-card completed">
                <div className="stat-value">{stats.completed}</div>
                <div className="stat-label">Completed</div>
              </div>
              <div className="stat-card pending">
                <div className="stat-value">{stats.pending}</div>
                <div className="stat-label">Pending</div>
              </div>
              <div className="stat-card high">
                <div className="stat-value">{stats.overdue}</div>
                <div className="stat-label">Overdue</div>
              </div>
            </div>
            
            <div className="progress-section">
              <h3>Overall Progress</h3>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${stats.total ? (stats.completed / stats.total) * 100 : 0}%` }} />
              </div>
              <p>{stats.total ? Math.round((stats.completed / stats.total) * 100) : 0}% complete</p>
            </div>
            
            <div className="category-stats">
              <h3>By Category</h3>
              {stats.byCategory.map(cat => (
                <div key={cat.id} className="category-stat">
                  <span className="cat-icon">{cat.icon}</span>
                  <span className="cat-name">{cat.name}</span>
                  <div className="cat-bar">
                    <div className="cat-fill" style={{ 
                      width: `${cat.count ? (cat.completed / cat.count) * 100 : 0}%`,
                      backgroundColor: cat.color 
                    }} />
                  </div>
                  <span className="cat-count">{cat.completed}/{cat.count}</span>
                </div>
              ))}
            </div>
            
            {/* Habits Section */}
            <div className="habits-section">
              <h3>🎯 Habits</h3>
              {habits.length === 0 ? (
                <p className="no-habits">No habits yet. Add one below!</p>
              ) : (
                habits.map(habit => {
                  const today = new Date().toISOString().split('T')[0]
                  const completedToday = habit.completedDates.includes(today)
                  return (
                    <div key={habit.id} className={`habit-item ${completedToday ? 'done' : ''}`} onClick={() => toggleHabitToday(habit.id)}>
                      <div className={`habit-check ${completedToday ? 'checked' : ''}`}>
                        {completedToday && <Icons.Check />}
                      </div>
                      <span className="habit-name">{habit.name}</span>
                      <span className="habit-streak"><Icons.Flame /> {habit.streak}</span>
                    </div>
                  )
                })
              )}
              <div className="add-habit">
                <input 
                  type="text" 
                  placeholder="New habit..." 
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

        {/* ==================== SETTINGS TAB ==================== */}
        {activeTab === 'settings' && (
          <div className="settings-view">
            <h2>⚙️ Settings</h2>
            
            <div className="settings-section">
              <h3>⌨️ Keyboard Shortcuts</h3>
              <div className="shortcuts-list">
                <div className="shortcut"><kbd>N</kbd> New task</div>
                <div className="shortcut"><kbd>1-5</kbd> Switch tabs</div>
                <div className="shortcut"><kbd>Ctrl+Z</kbd> Undo delete</div>
                <div className="shortcut"><kbd>Esc</kbd> Close modal</div>
              </div>
            </div>
            
            <div className="settings-section">
              <h3>📦 Data Management</h3>
              <button className="settings-btn" onClick={exportData}>
                <Icons.Download /> Export Data
              </button>
              <label className="settings-btn">
                <Icons.Upload /> Import Data
                <input type="file" accept=".json" onChange={importData} hidden />
              </label>
              <button className="settings-btn danger" onClick={() => {
                if (confirm('Clear all completed tasks?')) {
                  setTasks(tasks.filter(t => !t.completed))
                  showToast('🧹 Completed tasks cleared')
                }
              }}>
                Clear Completed Tasks
              </button>
              <button className="settings-btn danger" onClick={() => {
                if (confirm('Delete ALL data? This cannot be undone!')) {
                  setTasks([])
                  setHabits([])
                  showToast('🗑️ All data deleted')
                }
              }}>
                Delete All Data
              </button>
            </div>
            
            <div className="settings-section">
              <h3>ℹ️ About</h3>
              <p>TaskMaster Pro v2.0</p>
              <p>The ultimate task management app</p>
              <p className="features-list">
                ✅ Subtasks · ⭐ Starred · 🏷️ Tags · 🔄 Recurring<br/>
                🍅 Pomodoro · 📊 Stats · 🎯 Habits · 📦 Backup
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Add Button */}
      <button className="add-btn" onClick={() => setShowAddModal(true)}>
        <Icons.Plus />
      </button>

      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        <button className={`nav-item ${activeTab === 'tasks' ? 'active' : ''}`} onClick={() => setActiveTab('tasks')}>
          <Icons.Home active={activeTab === 'tasks'} />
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
          <span>More</span>
        </button>
      </nav>

      {/* ==================== ADD TASK MODAL ==================== */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add New Task</h2>
              <button className="close-btn" onClick={() => setShowAddModal(false)}><Icons.Close /></button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Task Title *</label>
                <input 
                  type="text" 
                  placeholder="What needs to be done?"
                  value={newTask.title}
                  onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                  autoFocus
                />
              </div>
              
              <div className="form-group">
                <label>Description</label>
                <textarea 
                  placeholder="Add more details..."
                  value={newTask.description}
                  onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                  rows={2}
                />
              </div>
              
              <div className="form-row">
                <div className="form-group half">
                  <label>Due Date</label>
                  <input type="date" value={newTask.dueDate} onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})} />
                </div>
                <div className="form-group half">
                  <label>Time</label>
                  <input type="time" value={newTask.dueTime} onChange={(e) => setNewTask({...newTask, dueTime: e.target.value})} />
                </div>
              </div>
              
              <div className="form-group">
                <label>Priority</label>
                <div className="priority-options">
                  {Object.entries(PRIORITIES).map(([key, val]) => (
                    <button
                      key={key}
                      className={`priority-option ${newTask.priority === key ? 'selected' : ''}`}
                      style={{ '--priority-color': val.color, '--priority-bg': val.bg }}
                      onClick={() => setNewTask({...newTask, priority: key})}
                    >
                      {val.label}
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
                      className={`category-option ${newTask.category === cat.id ? 'selected' : ''}`}
                      style={{ '--cat-color': cat.color }}
                      onClick={() => setNewTask({...newTask, category: cat.id})}
                    >
                      {cat.icon} {cat.name}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="form-group">
                <label>Repeat</label>
                <div className="repeat-options">
                  {REPEAT_OPTIONS.map(opt => (
                    <button
                      key={opt.id}
                      className={`repeat-option ${newTask.repeat === opt.id ? 'selected' : ''}`}
                      onClick={() => setNewTask({...newTask, repeat: opt.id})}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="form-group">
                <label>Tags</label>
                <div className="tags-input">
                  {DEFAULT_TAGS.map(tag => (
                    <button
                      key={tag}
                      className={`tag-option ${newTask.tags.includes(tag) ? 'selected' : ''}`}
                      onClick={() => {
                        const tags = newTask.tags.includes(tag)
                          ? newTask.tags.filter(t => t !== tag)
                          : [...newTask.tags, tag]
                        setNewTask({...newTask, tags})
                      }}
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="form-group">
                <label className="star-label">
                  <input 
                    type="checkbox" 
                    checked={newTask.starred}
                    onChange={(e) => setNewTask({...newTask, starred: e.target.checked})}
                  />
                  <Icons.Star filled={newTask.starred} /> Star this task
                </label>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn secondary" onClick={() => setShowAddModal(false)}>Cancel</button>
              <button className="btn primary" onClick={addTask}>Add Task</button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== VIEW/EDIT TASK MODAL ==================== */}
      {viewingTask && (
        <div className="modal-overlay" onClick={() => setViewingTask(null)}>
          <div className="modal task-detail" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Task Details</h2>
              <div className="modal-actions">
                <button className="edit-btn" onClick={() => { setEditingTask(viewingTask); setViewingTask(null) }}>Edit</button>
                <button className="close-btn" onClick={() => setViewingTask(null)}><Icons.Close /></button>
              </div>
            </div>
            <div className="modal-body">
              <div className="detail-header">
                <div 
                  className={`checkbox large ${viewingTask.completed ? 'checked' : ''}`}
                  onClick={() => {
                    toggleTask(viewingTask.id)
                    setViewingTask({...viewingTask, completed: !viewingTask.completed})
                  }}
                >
                  {viewingTask.completed && <Icons.Check />}
                </div>
                <div className="detail-title-section">
                  <h3 className={viewingTask.completed ? 'completed' : ''}>{viewingTask.title}</h3>
                  <button className="star-btn" onClick={() => {
                    toggleStar(viewingTask.id)
                    setViewingTask({...viewingTask, starred: !viewingTask.starred})
                  }}>
                    <Icons.Star filled={viewingTask.starred} />
                  </button>
                </div>
              </div>
              
              {viewingTask.description && (
                <div className="detail-section">
                  <p className="description">{viewingTask.description}</p>
                </div>
              )}
              
              <div className="detail-meta">
                <span className="priority-badge" style={{ backgroundColor: PRIORITIES[viewingTask.priority]?.bg, color: PRIORITIES[viewingTask.priority]?.color }}>
                  {PRIORITIES[viewingTask.priority]?.label}
                </span>
                <span className="category-badge">{CATEGORIES.find(c => c.id === viewingTask.category)?.icon} {CATEGORIES.find(c => c.id === viewingTask.category)?.name}</span>
                {viewingTask.dueDate && <span className="due-badge"><Icons.Clock /> {formatDate(viewingTask.dueDate)} {viewingTask.dueTime}</span>}
                {viewingTask.repeat !== 'none' && <span className="repeat-badge"><Icons.Repeat /> {viewingTask.repeat}</span>}
              </div>
              
              {viewingTask.tags?.length > 0 && (
                <div className="detail-tags">
                  {viewingTask.tags.map(tag => <span key={tag} className="tag">#{tag}</span>)}
                </div>
              )}
              
              {/* Subtasks */}
              <div className="subtasks-section">
                <h4>Subtasks ({viewingTask.subtasks?.filter(s => s.completed).length || 0}/{viewingTask.subtasks?.length || 0})</h4>
                <div className="subtasks-list">
                  {viewingTask.subtasks?.map(st => (
                    <div key={st.id} className={`subtask ${st.completed ? 'completed' : ''}`} onClick={() => {
                      toggleSubtask(viewingTask.id, st.id)
                      setViewingTask({
                        ...viewingTask,
                        subtasks: viewingTask.subtasks.map(s => s.id === st.id ? {...s, completed: !s.completed} : s)
                      })
                    }}>
                      <div className={`checkbox small ${st.completed ? 'checked' : ''}`}>
                        {st.completed && <Icons.Check />}
                      </div>
                      <span>{st.title}</span>
                    </div>
                  ))}
                </div>
                <input 
                  type="text" 
                  placeholder="Add subtask..." 
                  className="add-subtask-input"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && e.target.value) {
                      const newSubtask = { id: generateId(), title: e.target.value, completed: false }
                      addSubtask(viewingTask.id, e.target.value)
                      setViewingTask({...viewingTask, subtasks: [...(viewingTask.subtasks || []), newSubtask]})
                      e.target.value = ''
                    }
                  }}
                />
              </div>
              
              {viewingTask.notes && (
                <div className="notes-section">
                  <h4><Icons.Note /> Notes</h4>
                  <p>{viewingTask.notes}</p>
                </div>
              )}
              
              <div className="detail-actions">
                <button className="action-btn primary" onClick={() => startPomodoro(viewingTask)}>
                  <Icons.Timer active={false} /> Start Focus Session
                </button>
                <button className="action-btn danger" onClick={() => { deleteTask(viewingTask.id); setViewingTask(null) }}>
                  <Icons.Delete /> Delete Task
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== EDIT TASK MODAL ==================== */}
      {editingTask && (
        <div className="modal-overlay" onClick={() => setEditingTask(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Edit Task</h2>
              <button className="close-btn" onClick={() => setEditingTask(null)}><Icons.Close /></button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Task Title</label>
                <input 
                  type="text" 
                  value={editingTask.title}
                  onChange={(e) => setEditingTask({...editingTask, title: e.target.value})}
                />
              </div>
              
              <div className="form-group">
                <label>Description</label>
                <textarea 
                  value={editingTask.description || ''}
                  onChange={(e) => setEditingTask({...editingTask, description: e.target.value})}
                  rows={2}
                />
              </div>
              
              <div className="form-group">
                <label>Notes</label>
                <textarea 
                  placeholder="Additional notes..."
                  value={editingTask.notes || ''}
                  onChange={(e) => setEditingTask({...editingTask, notes: e.target.value})}
                  rows={3}
                />
              </div>
              
              <div className="form-row">
                <div className="form-group half">
                  <label>Due Date</label>
                  <input type="date" value={editingTask.dueDate || ''} onChange={(e) => setEditingTask({...editingTask, dueDate: e.target.value})} />
                </div>
                <div className="form-group half">
                  <label>Time</label>
                  <input type="time" value={editingTask.dueTime || ''} onChange={(e) => setEditingTask({...editingTask, dueTime: e.target.value})} />
                </div>
              </div>
              
              <div className="form-group">
                <label>Priority</label>
                <div className="priority-options">
                  {Object.entries(PRIORITIES).map(([key, val]) => (
                    <button
                      key={key}
                      className={`priority-option ${editingTask.priority === key ? 'selected' : ''}`}
                      style={{ '--priority-color': val.color, '--priority-bg': val.bg }}
                      onClick={() => setEditingTask({...editingTask, priority: key})}
                    >
                      {val.label}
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
                      className={`category-option ${editingTask.category === cat.id ? 'selected' : ''}`}
                      style={{ '--cat-color': cat.color }}
                      onClick={() => setEditingTask({...editingTask, category: cat.id})}
                    >
                      {cat.icon} {cat.name}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="form-group">
                <label>Repeat</label>
                <div className="repeat-options">
                  {REPEAT_OPTIONS.map(opt => (
                    <button
                      key={opt.id}
                      className={`repeat-option ${editingTask.repeat === opt.id ? 'selected' : ''}`}
                      onClick={() => setEditingTask({...editingTask, repeat: opt.id})}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="form-group">
                <label>Tags</label>
                <div className="tags-input">
                  {DEFAULT_TAGS.map(tag => (
                    <button
                      key={tag}
                      className={`tag-option ${editingTask.tags?.includes(tag) ? 'selected' : ''}`}
                      onClick={() => {
                        const tags = editingTask.tags?.includes(tag)
                          ? editingTask.tags.filter(t => t !== tag)
                          : [...(editingTask.tags || []), tag]
                        setEditingTask({...editingTask, tags})
                      }}
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn secondary" onClick={() => setEditingTask(null)}>Cancel</button>
              <button className="btn primary" onClick={() => updateTask(editingTask)}>Save Changes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
