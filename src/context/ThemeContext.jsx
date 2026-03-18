import { createContext, useState, useEffect } from 'react'

export const ThemeContext = createContext()

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('day')

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'day'
    setTheme(savedTheme)
    applyTheme(savedTheme)
  }, [])

  const applyTheme = (themeType) => {
    const root = document.documentElement
    
    if (themeType === 'evening') {
      // Evening: Warm, cozy tones
      root.style.setProperty('--primary-color', '#8b5a3c')
      root.style.setProperty('--secondary-color', '#d4a574')
      root.style.setProperty('--accent-color', '#c9956f')
      root.style.setProperty('--bg-primary', '#2a2420')
      root.style.setProperty('--bg-secondary', '#3d3530')
      root.style.setProperty('--text-primary', '#f5f1ed')
      root.style.setProperty('--text-secondary', '#d4a574')
      root.style.setProperty('--card-bg', '#3d3530')
      root.style.setProperty('--border-color', '#5a4a40')
    } else {
      // Day: Light, fresh colors
      root.style.setProperty('--primary-color', '#6b4423')
      root.style.setProperty('--secondary-color', '#d4a574')
      root.style.setProperty('--accent-color', '#c9956f')
      root.style.setProperty('--bg-primary', '#ffffff')
      root.style.setProperty('--bg-secondary', '#f9f7f4')
      root.style.setProperty('--text-primary', '#333333')
      root.style.setProperty('--text-secondary', '#666666')
      root.style.setProperty('--card-bg', '#ffffff')
      root.style.setProperty('--border-color', '#e8e8e8')
    }
  }

  const toggleTheme = () => {
    const newTheme = theme === 'day' ? 'evening' : 'day'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    applyTheme(newTheme)
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
