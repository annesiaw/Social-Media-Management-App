'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import type { Post } from './types'
import { posts as mockPosts } from './mock-data'

interface PostsContextValue {
  posts: Post[]
  addPost: (post: Post) => void
  updatePost: (id: string, updates: Partial<Post>) => void
  deletePost: (id: string) => void
}

const PostsContext = createContext<PostsContextValue | null>(null)

export function PostsProvider({ children }: { children: ReactNode }) {
  const [posts, setPosts] = useState<Post[]>(mockPosts)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem('social-studio-posts')
      if (stored) setPosts(JSON.parse(stored))
    } catch {}
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem('social-studio-posts', JSON.stringify(posts))
    }
  }, [posts, hydrated])

  const addPost = (post: Post) => setPosts((prev) => [post, ...prev])

  const updatePost = (id: string, updates: Partial<Post>) =>
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)))

  const deletePost = (id: string) =>
    setPosts((prev) => prev.filter((p) => p.id !== id))

  return (
    <PostsContext.Provider value={{ posts, addPost, updatePost, deletePost }}>
      {children}
    </PostsContext.Provider>
  )
}

export function usePosts() {
  const ctx = useContext(PostsContext)
  if (!ctx) throw new Error('usePosts must be used within PostsProvider')
  return ctx
}
