'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import type { Post, Task } from './types'
import { posts as mockPosts, tasks as mockTasks } from './mock-data'

interface AppContextValue {
  posts: Post[]
  addPost: (post: Post) => void
  updatePost: (id: string, updates: Partial<Post>) => void
  deletePost: (id: string) => void
  tasks: Task[]
  addTask: (task: Task) => void
  toggleTask: (id: string) => void
  deleteTask: (id: string) => void
}

const AppContext = createContext<AppContextValue | null>(null)

export function PostsProvider({ children }: { children: ReactNode }) {
  const [posts, setPosts] = useState<Post[]>(mockPosts)
  const [tasks, setTasks] = useState<Task[]>(mockTasks)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const storedPosts = localStorage.getItem('social-studio-posts')
      const storedTasks = localStorage.getItem('social-studio-tasks')
      if (storedPosts) setPosts(JSON.parse(storedPosts))
      if (storedTasks) setTasks(JSON.parse(storedTasks))
    } catch {}
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    localStorage.setItem('social-studio-posts', JSON.stringify(posts))
  }, [posts, hydrated])

  useEffect(() => {
    if (!hydrated) return
    localStorage.setItem('social-studio-tasks', JSON.stringify(tasks))
  }, [tasks, hydrated])

  const addPost = (post: Post) => setPosts((prev) => [post, ...prev])
  const updatePost = (id: string, updates: Partial<Post>) =>
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)))
  const deletePost = (id: string) => setPosts((prev) => prev.filter((p) => p.id !== id))

  const addTask = (task: Task) => setTasks((prev) => [task, ...prev])
  const toggleTask = (id: string) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)))
  const deleteTask = (id: string) => setTasks((prev) => prev.filter((t) => t.id !== id))

  return (
    <AppContext.Provider value={{ posts, addPost, updatePost, deletePost, tasks, addTask, toggleTask, deleteTask }}>
      {children}
    </AppContext.Provider>
  )
}

export function usePosts() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('usePosts must be used within PostsProvider')
  return ctx
}
