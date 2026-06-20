'use client'

import { useState } from 'react'
import Link from 'next/link'
import { format } from 'date-fns'
import {
  PlusCircle,
  CalendarDays,
  Clock,
  CheckSquare,
  Square,
  X,
  Trash2,
  ClipboardList,
  MessageCircle,
  CalendarClock,
  Users,
  MoreHorizontal,
} from 'lucide-react'
import PostCard from '@/components/PostCard'
import PlatformBadge from '@/components/PlatformBadge'
import { usePosts } from '@/lib/posts-context'
import type { Platform, TaskType } from '@/lib/types'

const platformColors: Record<Platform, string> = {
  instagram: 'bg-pink-400',
  twitter: 'bg-slate-700',
  linkedin: 'bg-blue-500',
  tiktok: 'bg-gray-800',
  facebook: 'bg-indigo-500',
}

const taskTypeConfig: Record<TaskType, { label: string; icon: React.ElementType; color: string; bg: string; dot: string }> = {
  planning: { label: 'Planning', icon: ClipboardList, color: 'text-violet-700', bg: 'bg-violet-100', dot: 'bg-violet-500' },
  'comment-response': { label: 'Comments', icon: MessageCircle, color: 'text-sky-700', bg: 'bg-sky-100', dot: 'bg-sky-500' },
  scheduling: { label: 'Scheduling', icon: CalendarClock, color: 'text-amber-700', bg: 'bg-amber-100', dot: 'bg-amber-500' },
  meeting: { label: 'Meeting', icon: Users, color: 'text-emerald-700', bg: 'bg-emerald-100', dot: 'bg-emerald-500' },
  other: { label: 'Other', icon: MoreHorizontal, color: 'text-slate-700', bg: 'bg-slate-100', dot: 'bg-slate-400' },
}

const taskTypeOptions: TaskType[] = ['planning', 'comment-response', 'scheduling', 'meeting', 'other']

export default function SchedulerPage() {
  const { posts, tasks, addTask, toggleTask, deleteTask } = usePosts()

  const [showPosts, setShowPosts] = useState(true)
  const [showTasks, setShowTasks] = useState(true)
  const [showAddTask, setShowAddTask] = useState(false)

  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    type: 'planning' as TaskType,
    date: '',
    time: '',
  })

  const scheduledPosts = posts
    .filter((p) => p.status === 'scheduled')
    .sort((a, b) => new Date(a.scheduledAt!).getTime() - new Date(b.scheduledAt!).getTime())

  const sortedTasks = [...tasks].sort((a, b) => {
    const dateA = new Date(`${a.date}T${a.time || '00:00'}`)
    const dateB = new Date(`${b.date}T${b.time || '00:00'}`)
    return dateA.getTime() - dateB.getTime()
  })

  // Use ISO date strings (yyyy-MM-dd) as keys to avoid parsing formatted strings back to dates
  const visibleDays = Array.from(
    new Set([
      ...(showPosts ? scheduledPosts.map((p) => p.scheduledAt!.split('T')[0]) : []),
      ...(showTasks ? sortedTasks.map((t) => t.date) : []),
    ])
  ).sort()

  const handleAddTask = () => {
    if (!newTask.title || !newTask.date) return
    addTask({
      id: `task-${Date.now()}`,
      title: newTask.title,
      description: newTask.description || undefined,
      type: newTask.type,
      date: newTask.date,
      time: newTask.time || undefined,
      completed: false,
      createdAt: new Date().toISOString(),
    })
    setNewTask({ title: '', description: '', type: 'planning', date: '', time: '' })
    setShowAddTask(false)
  }

  const totalVisible =
    (showPosts ? scheduledPosts.length : 0) + (showTasks ? tasks.length : 0)

  return (
    <div className="max-w-4xl mx-auto space-y-5">

      {/* Controls row */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-5">
          <span className="text-sm text-slate-500 flex items-center gap-1.5">
            <CalendarDays className="w-4 h-4" />
            {totalVisible} item{totalVisible !== 1 ? 's' : ''}
          </span>

          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer select-none group">
              <input
                type="checkbox"
                checked={showPosts}
                onChange={(e) => setShowPosts(e.target.checked)}
                className="sr-only"
              />
              <div className={`w-4 h-4 rounded flex items-center justify-center border-2 transition-colors ${showPosts ? 'bg-violet-600 border-violet-600' : 'border-slate-300 bg-white'}`}>
                {showPosts && <svg viewBox="0 0 10 8" className="w-2.5 h-2.5 text-white fill-none stroke-current stroke-2"><polyline points="1,4 3.5,6.5 9,1" /></svg>}
              </div>
              <span className="flex items-center gap-1.5 text-sm font-medium text-slate-700">
                <span className="w-2 h-2 rounded-full bg-violet-500 inline-block" />
                Posts
              </span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer select-none group">
              <input
                type="checkbox"
                checked={showTasks}
                onChange={(e) => setShowTasks(e.target.checked)}
                className="sr-only"
              />
              <div className={`w-4 h-4 rounded flex items-center justify-center border-2 transition-colors ${showTasks ? 'bg-amber-500 border-amber-500' : 'border-slate-300 bg-white'}`}>
                {showTasks && <svg viewBox="0 0 10 8" className="w-2.5 h-2.5 text-white fill-none stroke-current stroke-2"><polyline points="1,4 3.5,6.5 9,1" /></svg>}
              </div>
              <span className="flex items-center gap-1.5 text-sm font-medium text-slate-700">
                <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" />
                Tasks
              </span>
            </label>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAddTask(true)}
            className="flex items-center gap-2 border border-slate-200 hover:border-amber-300 hover:bg-amber-50 text-slate-700 hover:text-amber-700 text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            <PlusCircle className="w-4 h-4" />
            New Task
          </button>
          <Link
            href="/create"
            className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            <PlusCircle className="w-4 h-4" />
            New Post
          </Link>
        </div>
      </div>

      {/* Add Task modal */}
      {showAddTask && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-slate-800 flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-amber-600" />
              Add Task
            </h3>
            <button onClick={() => setShowAddTask(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="md:col-span-2">
              <input
                type="text"
                placeholder="Task title *"
                value={newTask.title}
                onChange={(e) => setNewTask((p) => ({ ...p, title: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-amber-200 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent placeholder:text-slate-400"
              />
            </div>
            <div className="md:col-span-2">
              <input
                type="text"
                placeholder="Description (optional)"
                value={newTask.description}
                onChange={(e) => setNewTask((p) => ({ ...p, description: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-amber-200 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent placeholder:text-slate-400"
              />
            </div>
            <div>
              <select
                value={newTask.type}
                onChange={(e) => setNewTask((p) => ({ ...p, type: e.target.value as TaskType }))}
                className="w-full px-3 py-2 text-sm border border-amber-200 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent text-slate-700"
              >
                {taskTypeOptions.map((t) => (
                  <option key={t} value={t}>{taskTypeConfig[t].label}</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="date"
                value={newTask.date}
                onChange={(e) => setNewTask((p) => ({ ...p, date: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-amber-200 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent text-slate-700"
              />
              <input
                type="time"
                value={newTask.time}
                onChange={(e) => setNewTask((p) => ({ ...p, time: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-amber-200 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent text-slate-700"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button
              onClick={() => setShowAddTask(false)}
              className="px-4 py-2 text-sm text-slate-600 hover:text-slate-800 border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleAddTask}
              disabled={!newTask.title || !newTask.date}
              className="px-4 py-2 text-sm font-medium bg-amber-500 hover:bg-amber-600 disabled:bg-amber-200 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
            >
              Add Task
            </button>
          </div>
        </div>
      )}

      {/* Mini calendar */}
      <div className="grid grid-cols-7 gap-1 bg-white rounded-xl border border-slate-200 p-4">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
          const dayNum = 15 + i
          const dayDate = `2026-06-${String(dayNum).padStart(2, '0')}`
          const dayPosts = scheduledPosts.filter((p) => p.scheduledAt?.startsWith(dayDate))
          const dayTasks = tasks.filter((t) => t.date === dayDate)
          const isToday = dayNum === 16
          return (
            <div
              key={day}
              className={`flex flex-col items-center py-3 rounded-lg transition-colors ${isToday ? 'bg-violet-600' : 'hover:bg-slate-50'}`}
            >
              <span className={`text-xs font-medium mb-1 ${isToday ? 'text-violet-200' : 'text-slate-400'}`}>{day}</span>
              <span className={`text-sm font-bold ${isToday ? 'text-white' : 'text-slate-700'}`}>{dayNum}</span>
              <div className="mt-1.5 flex flex-wrap justify-center gap-0.5 max-w-[36px]">
                {showPosts && dayPosts.flatMap((p) => p.platforms).slice(0, 2).map((platform, pi) => (
                  <span key={`p-${pi}`} className={`w-1.5 h-1.5 rounded-full ${platformColors[platform]}`} />
                ))}
                {showTasks && dayTasks.slice(0, 2).map((_, ti) => (
                  <span key={`t-${ti}`} className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {/* Timeline */}
      <div className="space-y-6">
        {visibleDays.map((dayDate) => {
          const dayPosts = showPosts
            ? scheduledPosts.filter((p) => p.scheduledAt?.startsWith(dayDate))
            : []

          const dayTasks = showTasks
            ? sortedTasks.filter((t) => t.date === dayDate)
            : []

          const day = format(new Date(dayDate + 'T12:00:00'), 'EEEE, MMMM d')

          const allItems = [
            ...dayPosts.map((p) => ({ type: 'post' as const, time: p.scheduledAt!, item: p })),
            ...dayTasks.map((t) => ({ type: 'task' as const, time: `${t.date}T${t.time || '00:00'}`, item: t })),
          ].sort((a, b) => new Date(a.time).getTime() - new Date(b.time).getTime())

          return (
            <div key={day}>
              <div className="flex items-center gap-3 mb-3">
                <h2 className="text-sm font-semibold text-slate-700">{day}</h2>
                <div className="flex-1 h-px bg-slate-200" />
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  {showPosts && dayPosts.length > 0 && (
                    <span className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-500" />
                      {dayPosts.length} post{dayPosts.length > 1 ? 's' : ''}
                    </span>
                  )}
                  {showTasks && dayTasks.length > 0 && (
                    <span className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                      {dayTasks.length} task{dayTasks.length > 1 ? 's' : ''}
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                {allItems.map(({ type, time, item }) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="flex flex-col items-center pt-1 flex-shrink-0">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <div className="w-px flex-1 bg-slate-200 mt-1.5" />
                    </div>
                    <div className="flex-1 pb-2">
                      <div className="text-xs text-slate-400 mb-1.5 font-medium">
                        {format(new Date(time), 'h:mm a')}
                      </div>
                      {type === 'post' ? (
                        <PostCard post={item as any} />
                      ) : (
                        <TaskCard
                          task={item as any}
                          onToggle={() => toggleTask(item.id)}
                          onDelete={() => deleteTask(item.id)}
                        />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {totalVisible === 0 && (
        <div className="text-center py-16">
          <CalendarDays className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="font-semibold text-slate-600 mb-1">Nothing to show</h3>
          <p className="text-sm text-slate-400">
            {!showPosts && !showTasks
              ? 'Enable Posts or Tasks above to see your schedule.'
              : 'Add a post or task to get started.'}
          </p>
        </div>
      )}
    </div>
  )
}

function TaskCard({
  task,
  onToggle,
  onDelete,
}: {
  task: import('@/lib/types').Task
  onToggle: () => void
  onDelete: () => void
}) {
  const [showMenu, setShowMenu] = useState(false)
  const config = taskTypeConfig[task.type]
  const TypeIcon = config.icon

  return (
    <div
      className={`bg-white rounded-xl border p-4 transition-all group ${
        task.completed ? 'border-slate-200 opacity-60' : 'border-amber-200 hover:border-amber-300 hover:shadow-sm'
      }`}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={onToggle}
          className="mt-0.5 flex-shrink-0 text-amber-500 hover:text-amber-600 transition-colors"
        >
          {task.completed ? <CheckSquare className="w-4 h-4" /> : <Square className="w-4 h-4" />}
        </button>

        <div className="flex-1 min-w-0">
          <p className={`text-sm font-medium text-slate-800 ${task.completed ? 'line-through text-slate-400' : ''}`}>
            {task.title}
          </p>
          {task.description && (
            <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{task.description}</p>
          )}
          <div className="mt-2">
            <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${config.bg} ${config.color}`}>
              <TypeIcon className="w-3 h-3" />
              {config.label}
            </span>
          </div>
        </div>

        <div className="relative flex-shrink-0">
          <button
            onClick={() => setShowMenu((v) => !v)}
            className="p-1 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-all"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>
          {showMenu && (
            <div className="absolute right-0 top-7 bg-white border border-slate-200 rounded-xl shadow-lg z-10 py-1 w-32">
              <button
                onClick={() => { onDelete(); setShowMenu(false) }}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
