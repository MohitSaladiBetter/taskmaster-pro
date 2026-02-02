// Notification sounds - Base64 encoded short beep sounds
export const SOUNDS = {
  // Short notification beep
  notification: 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdXOJk5eCaVJPX3KMoZ+OeGRYXHCInaSikntoY2Z3jZ2qp5R7aGdsfpGfrKiUfG1qdYKToaqmkXpscICLnKmnmo+Af4qWoaWjl4qFip6lpaGajIuMmKGkop2VkJSdoqSinZeUmJ6hoqGemZebn6Ghn52amZ2foaCenJudnp+gnp2cnZ6en56dnJ2enp6dnJ2dnp6dnZycnZ6enZycnZ2enp2cnJ2dnp6dnJydnZ6enZycnZ2enp6dnJ2dnZ6enp2dnZ2dnp6enZ2dnZ2enp6dnZ2dnZ6enp2dnZ2dnp6enZ2dnZ2enp6dnZ2dnZ6enp6dnZ2dnZ6enp6dnZ2dnp6enp6enZ2dnp6enp6enZ6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6e',
  
  // Alarm sound for reminders
  alarm: 'data:audio/wav;base64,UklGRl9vT19teleVZXZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJOHgnVoYHB7iI6MfW5manuMmpiHdGpndISOlZaLfHJyfIeMlJOLgHp7gYiPkpGKgn+AhYuQkpGKg4GDiI2RkpGKhIKFiY2RkZCJhYSGioyQkI+IhYWHio2PkI6HhYaIio2Oj42GhYaIio2Ojo2GhYeIio2OjYyFhYeIioyNjYuFhYaHiYuMjIuEhYaHiIqLi4qEhIWGh4mKioqEhIWGh4iJiomEhIWFhoiJiYmEhIWFhoiIiIiDhIWFhoiIiIiDhIWFhoeIiIeDhIWFhoeIh4eDhIWFhoeHh4eDhIWFhoaHh4aDhISFhoaHh4aDhISFhoaGhoaDhISFhoaGhoaCg4SFhYaGhoaCg4SFhYaGhoaCg4SEhYWGhoaCg4SEhYWGhYWCg4SEhYWFhYWCg4SEhYWFhYWCgoSEhYWFhYWCgoOEhISFhYWCgoOEhISFhYSCgoOEhISEhYSCgoODhISEhISCgoODhISEhISCgoODhISEhISCgoODhISEhISDgoKDg4SEhISDgoKDg4OEhISDgoKDg4OEhISDgoKCg4OEhISDgYKCg4ODhISDgYKCg4ODg4ODgYKCg4ODg4ODgYKCgoODg4ODgYKCgoODg4OCgYKCgoODg4OCgYGCgoODg4OCgYGCgoKDg4OCgYGCgoKDg4OCgYGBgoKDg4OCgYGBgoKCg4OCgYGBgoKCg4OCgYGBgoKCgoOCgYGBgYKCgoOCgYGBgYKCgoKCgYGBgYKCgoKCgYGBgYKCgoKCgYGBgYKCgoKCgYGBgYKCgoKCgYGBgYGCgoKCgYGBgYGCgoKCgYGBgYGCgoKBgYGBgYGCgoKBgYGBgYGCgoKBgYGBgYGCgYKBgYGBgYGCgYKBgYGBgYGCgYKBgYGBgYGBgYKBgYGBgYGBgYKBgYGBgYGBgYKBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgQ==',
  
  // Pomodoro complete sound
  pomodoro: 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAESsAABErAAABAAgAZGF0YQoGAAB4eHh4eHZ2dnd5e3t5eHh5e318e3l4eXt9fn17eXl6fH5/fnx6enx+f39+fHt7fX9/f358fH1+f4CAfn19fn+AgH9+fX5+gICAfn5+fn+AgH9/fn5/gIB/f35+f4CAf39/f3+Af39/f3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3+AfoCAgICAgH+AgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIB/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f35+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn19fX19fX19fX19fX19fX19fX19fX19fX19fX19fXx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t6enp6enp6enp6enp6enp6enp6enp6enp6enp6eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHNzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3JycnJycnJycnJycnJycnJycnJycnJycnJycXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwb29vb29vb29vb29vb29vb29vb29vb29vbm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxra2tra2tra2tra2tra2tra2tra2tra2tra2pqampqampqampqampqampqampqampqamqaipqampqampqKipqampqampqampqampqanp6eoqKmpqampqampqampqamqqqqrq6qqqqqqqqqqqqqqq6urq6ysrKurq6urq6urq6urrKysra2trKysrKysrKysrK2trq6urq2tra2tra2tra6urq+vr6+vr6+vr6+vr6+vsLCwsLGxsbGxsbGxsbGxsbKysrKzs7OzsrKysrKysrKzs7O0tLS0tLOzs7Ozs7Ozs7S0tLW1tbW1tLS0tLS0tLS1tbW2tra2tra1tbW1tbW1trW2tre3t7e3t7a2tra2tra3t7e4uLi4uLi3t7e3t7e3uLi4ubm5ubm5uLi4uLi4uLm5ubq6urq6urm5ubm5ubm6urq7u7u7u7u6urq6urq6u7u7vLy8vLy8u7u7u7u7u7y8vL29vb29vby8vLy8vLy9vb2+vr6+vr69vb29vb29vr6+v7+/v7+/vr6+vr6+vr+/v8DAwMDAwL+/v7+/v7/AwMDBwcHBwcHAwMDAwMDAwcHBwsLCwsLCwcHBwcHBwcLCwsPDw8PDw8LCwsLCwsLDw8PExMTExMTDw8PDw8PDxMTExcXFxcXFxMTExMTExMXFxcbGxsbGxsXFxcXFxcXGxsbHx8fHx8fGxsbGxsbGx8fHyMjIyMjIx8fHx8fHx8jIyMnJycnJycjIyMjIyMjJycnKysrKysrJycnJycnJysrKy8vLy8vLysrKysrKysvLy8zMzMzMzMvLy8vLy8vMzMzNzc3Nzc3MzMzMzMzMzc3Nzs7Ozs7Ozc3Nzc3Nzc7Ozs/Pz8/Pz87Ozs7Ozs7Pz8/Q0NDQ0NDPz8/Pz8/P0NDQ0dHR0dHR0NDQ0NDQ0NHR0dLS0tLS0tHR0dHR0dHS0tLT09PT09PS0tLS0tLS09PT1NTU1NTU09PT09PT09TU1NXV1dXV1dTU1NTU1NTV1dXW1tbW1tbV1dXV1dXV1tbW19fX19fX1tbW1tbW1tfX19jY2NjY2NfX19fX19fY2NjZ2dnZ2dnY2NjY2NjY2dnZ2tra2tra2dnZ2dnZ2dra2tvb29vb29ra2tra2tra'
};

// Play sound with Web Audio API for better mobile support
export const playSound = (soundType = 'notification', volume = 0.5) => {
  try {
    const audio = new Audio(SOUNDS[soundType] || SOUNDS.notification);
    audio.volume = Math.min(1, Math.max(0, volume));
    audio.play().catch(() => {
      // Fallback: try to create audio context
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        const ctx = new AudioContext();
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        oscillator.frequency.value = soundType === 'alarm' ? 880 : 660;
        oscillator.type = 'sine';
        gainNode.gain.value = volume * 0.3;
        
        oscillator.start();
        oscillator.stop(ctx.currentTime + 0.3);
      }
    });
  } catch (e) {
    console.log('Sound playback not supported');
  }
};

// Vibrate device if supported
export const vibrate = (pattern = [200, 100, 200]) => {
  if ('vibrate' in navigator) {
    navigator.vibrate(pattern);
  }
};

// Request notification permission
export const requestNotificationPermission = async () => {
  if (!('Notification' in window)) {
    return 'not-supported';
  }
  
  if (Notification.permission === 'granted') {
    return 'granted';
  }
  
  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission();
    return permission;
  }
  
  return Notification.permission;
};

// Schedule a notification
export const scheduleNotification = async (task, reminderTime) => {
  const permission = await requestNotificationPermission();
  
  if (permission !== 'granted') {
    return false;
  }
  
  const timestamp = new Date(reminderTime).getTime();
  const delay = timestamp - Date.now();
  
  if (delay <= 0) {
    return false;
  }
  
  // Try to use service worker for background notifications
  if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
    navigator.serviceWorker.controller.postMessage({
      type: 'SCHEDULE_NOTIFICATION',
      title: `⏰ Task Reminder`,
      body: task.title,
      tag: `task-${task.id}`,
      timestamp,
      taskId: task.id
    });
    return true;
  }
  
  // Fallback: use setTimeout (won't work if tab is closed)
  setTimeout(() => {
    showNotification(task);
  }, delay);
  
  return true;
};

// Show immediate notification
export const showNotification = async (task, options = {}) => {
  const permission = await requestNotificationPermission();
  
  if (permission !== 'granted') {
    return false;
  }
  
  const notification = new Notification(options.title || `⏰ ${task.title}`, {
    body: options.body || task.description || 'Your task is due!',
    icon: '/icon-192.png',
    badge: '/icon-192.png',
    tag: `task-${task.id}`,
    requireInteraction: true,
    vibrate: [200, 100, 200, 100, 200]
  });
  
  playSound('alarm', 0.7);
  vibrate([200, 100, 200, 100, 200]);
  
  notification.onclick = () => {
    window.focus();
    notification.close();
  };
  
  return true;
};

// Register service worker
export const registerServiceWorker = async () => {
  if ('serviceWorker' in navigator) {
    try {
      const registration = await navigator.serviceWorker.register('/sw.js');
      console.log('Service Worker registered:', registration.scope);
      return registration;
    } catch (error) {
      console.log('Service Worker registration failed:', error);
      return null;
    }
  }
  return null;
};

// Check if app is installed as PWA
export const isPWA = () => {
  return window.matchMedia('(display-mode: standalone)').matches ||
         window.navigator.standalone ||
         document.referrer.includes('android-app://');
};

// Prompt to install PWA
export const promptInstall = async (deferredPrompt) => {
  if (!deferredPrompt) return false;
  
  deferredPrompt.prompt();
  const { outcome } = await deferredPrompt.userChoice;
  return outcome === 'accepted';
};
