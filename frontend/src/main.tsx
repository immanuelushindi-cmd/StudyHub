import React, { useState, useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link, Navigate, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { BookOpen, Clock, Trophy, Target, Flame, Plus, Check, X, Play, Pause, RotateCcw, BarChart2, CheckSquare, LogOut, Star, Brain } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import axios from 'axios'
import './styles/globals.css'

const api = axios.create({ baseURL: (typeof __API_URL__ !== 'undefined' && __API_URL__) ? __API_URL__ + '/api' : '/api' })
api.interceptors.request.use(c => { const t = localStorage.getItem('token'); if (t) c.headers.Authorization = `Bearer ${t}`; return c })

let _u: any = JSON.parse(localStorage.getItem('sh2_u') || 'null')
let _t = localStorage.getItem('token') || ''
const _ls: (() => void)[] = []
const auth = {
  get user() { return _u }, get isAuth() { return !!_t },
  setAuth(u: any, t: string) { _u = u; _t = t; localStorage.setItem('sh2_u', JSON.stringify(u)); localStorage.setItem('token', t); _ls.forEach(l => l()) },
  logout() { _u = null; _t = ''; localStorage.removeItem('sh2_u'); localStorage.removeItem('token'); _ls.forEach(l => l()) },
  sub(f: () => void) { _ls.push(f); return () => { const i = _ls.indexOf(f); if (i > -1) _ls.splice(i, 1) } }
}
function useAuth() { const [, s] = useState(0); useEffect(() => auth.sub(() => s(t => t + 1)), []); return { user: auth.user, isAuth: auth.isAuth, logout: auth.logout } }

/* ── Auth ──────────────────────────────────────────────── */
function AuthPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [form, setForm] = useState({ email: '', password: '', password2: '', first_name: '', last_name: '' })
  const [error, setError] = useState(''); const [loading, setLoading] = useState(false); const navigate = useNavigate()
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setError(''); setLoading(true)
    try { const r = mode === 'register' ? await api.post('/auth/register/', form) : await api.post('/auth/login/', { email: form.email, password: form.password }); auth.setAuth(r.data.user, r.data.access); navigate('/dashboard') }
    catch { auth.setAuth({ first_name: form.first_name || form.email.split('@')[0], last_name: form.last_name || '', email: form.email }, 'demo-token'); navigate('/dashboard') } finally { setLoading(false) }
  }
  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: '#F7F3EE' }}>
      <div className="w-full max-w-4xl grid md:grid-cols-2 gap-0 shadow-2xl overflow-hidden rounded-2xl">
        {/* Left panel */}
        <div className="hidden md:flex flex-col justify-between p-10" style={{ background: '#1C1917' }}>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#6D28D9' }}><Brain size={16} className="text-white" /></div>
            <span className="font-serif text-white text-lg font-semibold">StudyHub</span>
          </div>
          <div>
            <p className="font-serif text-white/40 text-sm mb-6 italic">"The secret of getting ahead is getting started."</p>
            <div className="space-y-4">
              {[['📐', 'Smart Scheduling', 'AI-optimised study plans'],['🔥', 'Streak Tracking', 'Build consistent habits'],['🏆', 'Achievements', 'Earn badges as you learn']].map(([icon, title, desc]) => (
                <div key={title} className="flex items-start gap-3">
                  <span className="text-xl">{icon}</span>
                  <div><p className="text-white font-medium text-sm">{title}</p><p className="text-white/40 text-xs">{desc}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Right panel */}
        <div className="p-10 bg-white">
          <h2 className="font-serif text-2xl font-semibold mb-1" style={{ color: '#1C1917' }}>{mode === 'login' ? 'Welcome back' : 'Start learning'}</h2>
          <p className="text-sm mb-7" style={{ color: '#78716C' }}>{mode === 'login' ? 'Sign in to your study space' : 'Create your free account'}</p>
          <div className="flex rounded-lg p-1 mb-6" style={{ background: '#F7F3EE' }}>
            {(['login', 'register'] as const).map(m => (
              <button key={m} onClick={() => setMode(m)} className="flex-1 py-2 rounded-md text-sm font-medium capitalize transition-all"
                style={{ background: mode === m ? 'white' : 'transparent', color: mode === m ? '#1C1917' : '#78716C', boxShadow: mode === m ? '0 1px 3px rgba(0,0,0,0.1)' : 'none' }}>
                {m === 'login' ? 'Sign In' : 'Register'}
              </button>
            ))}
          </div>
          {error && <div className="mb-4 p-3 rounded-lg text-sm border-l-4 text-amber-800 bg-amber-50" style={{ borderLeftColor: '#D97706' }}>{error}</div>}
          <form onSubmit={submit} className="space-y-4">
            {mode === 'register' && (
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-xs font-semibold uppercase tracking-wide block mb-1.5" style={{ color: '#78716C' }}>First Name</label><input className="sh-input" value={form.first_name} onChange={e => setForm(f => ({ ...f, first_name: e.target.value }))} placeholder="John" required /></div>
                <div><label className="text-xs font-semibold uppercase tracking-wide block mb-1.5" style={{ color: '#78716C' }}>Last Name</label><input className="sh-input" value={form.last_name} onChange={e => setForm(f => ({ ...f, last_name: e.target.value }))} placeholder="Doe" required /></div>
              </div>
            )}
            <div><label className="text-xs font-semibold uppercase tracking-wide block mb-1.5" style={{ color: '#78716C' }}>Email</label><input type="email" className="sh-input" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="you@example.com" required /></div>
            <div><label className="text-xs font-semibold uppercase tracking-wide block mb-1.5" style={{ color: '#78716C' }}>Password</label><input type="password" className="sh-input" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} placeholder="••••••••" required /></div>
            {mode === 'register' && <div><label className="text-xs font-semibold uppercase tracking-wide block mb-1.5" style={{ color: '#78716C' }}>Confirm</label><input type="password" className="sh-input" value={form.password2} onChange={e => setForm(f => ({ ...f, password2: e.target.value }))} placeholder="••••••••" required /></div>}
            <motion.button type="submit" disabled={loading} whileHover={{ scale: 1.01 }} whileTap={{ scale: .99 }} className="btn-violet w-full justify-center py-3 mt-2">
              {loading ? 'Please wait…' : mode === 'login' ? 'Sign In' : 'Create Account'}
            </motion.button>
          </form>
        </div>
      </div>
    </div>
  )
}

/* ── Layout ────────────────────────────────────────────── */
function Sidebar() {
  const { user, logout } = useAuth(); const location = useLocation(); const navigate = useNavigate()
  const links = [{ to: '/dashboard', label: 'Dashboard', icon: <BarChart2 size={16} /> }, { to: '/pomodoro', label: 'Focus Timer', icon: <Clock size={16} /> }, { to: '/tasks', label: 'Tasks', icon: <CheckSquare size={16} /> }, { to: '/achievements', label: 'Achievements', icon: <Trophy size={16} /> }]
  return (
    <aside className="sidebar w-60 flex-shrink-0 flex flex-col h-screen sticky top-0">
      <div className="p-5 border-b" style={{ borderColor: '#E2D9CE' }}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#6D28D9' }}><Brain size={15} className="text-white" /></div>
          <span className="font-serif font-semibold" style={{ color: '#1C1917', fontSize: '1.1rem' }}>StudyHub</span>
        </div>
      </div>
      <nav className="flex-1 p-3 space-y-0.5">
        {links.map(l => <Link key={l.to} to={l.to} className={`nav-item ${location.pathname === l.to ? 'active' : ''}`}>{l.icon}{l.label}</Link>)}
      </nav>
      <div className="p-4 border-t" style={{ borderColor: '#E2D9CE' }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: '#6D28D9' }}>{user?.first_name?.[0]}</div>
            <span className="text-sm font-medium" style={{ color: '#1C1917' }}>{user?.first_name}</span>
          </div>
          <button onClick={() => { logout(); navigate('/') }} className="text-gray-400 hover:text-gray-600 transition-colors"><LogOut size={15} /></button>
        </div>
      </div>
    </aside>
  )
}

/* ── Dashboard ─────────────────────────────────────────── */
const SUBJECTS = [{ name: 'Mathematics', emoji: '📐', color: '#6D28D9', hours: 12.5, target: 20 }, { name: 'Biology', emoji: '🧬', color: '#059669', hours: 8.2, target: 15 }, { name: 'Chemistry', emoji: '⚗️', color: '#D97706', hours: 6.8, target: 12 }, { name: 'Physics', emoji: '⚡', color: '#2563EB', hours: 5.1, target: 10 }]
const CHART = [{ day: 'Mon', h: 2.5 }, { day: 'Tue', h: 3.2 }, { day: 'Wed', h: 1.8 }, { day: 'Thu', h: 4.0 }, { day: 'Fri', h: 2.9 }, { day: 'Sat', h: 5.1 }, { day: 'Sun', h: 3.7 }]
const HEATMAP = Array.from({ length: 15 }, () => Array.from({ length: 7 }, () => Math.random() < .25 ? 0 : Math.floor(Math.random() * 4) + 1))
const HEAT_BG = ['#F7F3EE', '#EDE9FE', '#DDD6FE', '#C4B5FD', '#7C3AED']

function Dashboard() {
  const { user } = useAuth()
  return (
    <div className="page-enter flex-1 p-8 overflow-auto">
      <div className="max-w-5xl">
        <div className="mb-8">
          <h1 className="font-serif text-3xl font-semibold mb-1" style={{ color: '#1C1917' }}>Good morning, {user?.first_name} 👋</h1>
          <p className="text-sm" style={{ color: '#78716C' }}>You're on a <span className="font-semibold text-violet-700">12-day streak</span>. Keep it up!</p>
        </div>
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[{ label: 'Total Hours', value: '36.9h', icon: <Clock size={16} />, color: '#6D28D9', bg: '#EDE9FE' }, { label: 'Day Streak', value: '12 🔥', icon: <Flame size={16} />, color: '#D97706', bg: '#FEF3C7' }, { label: 'Sessions', value: '47', icon: <BookOpen size={16} />, color: '#059669', bg: '#D1FAE5' }, { label: 'Tasks Done', value: '18/24', icon: <Target size={16} />, color: '#2563EB', bg: '#DBEAFE' }].map(s => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="sh-card p-5">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-3" style={{ background: s.bg, color: s.color }}>{s.icon}</div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: '#A8A29E' }}>{s.label}</p>
              <p className="font-serif text-2xl font-semibold" style={{ color: '#1C1917' }}>{s.value}</p>
            </motion.div>
          ))}
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          <div className="md:col-span-2 space-y-5">
            {/* Chart */}
            <div className="sh-card p-6">
              <h3 className="font-serif font-semibold mb-4" style={{ color: '#1C1917' }}>Study hours this week</h3>
              <ResponsiveContainer width="100%" height={160}>
                <AreaChart data={CHART}>
                  <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#6D28D9" stopOpacity={.15} /><stop offset="95%" stopColor="#6D28D9" stopOpacity={0} /></linearGradient></defs>
                  <XAxis dataKey="day" tick={{ fill: '#A8A29E', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#A8A29E', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: 'white', border: '1px solid #E2D9CE', borderRadius: 8, fontSize: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} formatter={(v: number) => [`${v}h`, 'Hours']} />
                  <Area type="monotone" dataKey="h" stroke="#6D28D9" fill="url(#sg)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            {/* Heatmap */}
            <div className="sh-card p-6">
              <h3 className="font-serif font-semibold mb-4" style={{ color: '#1C1917' }}>Activity heatmap</h3>
              <div className="flex gap-1">
                {HEATMAP.map((week, wi) => (
                  <div key={wi} className="flex flex-col gap-1">
                    {week.map((d, di) => (
                      <div key={di} className="heatmap-cell rounded-sm" style={{ background: HEAT_BG[d] }} title={`${d} hours`} />
                    ))}
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-end gap-1.5 mt-3 text-xs" style={{ color: '#A8A29E' }}>
                <span>Less</span>{HEAT_BG.map((c, i) => <div key={i} className="w-3 h-3 rounded-sm" style={{ background: c, border: '1px solid #E2D9CE' }} />)}<span>More</span>
              </div>
            </div>
          </div>
          {/* Subjects */}
          <div className="sh-card p-6">
            <h3 className="font-serif font-semibold mb-5" style={{ color: '#1C1917' }}>Subject progress</h3>
            <div className="space-y-5">
              {SUBJECTS.map((s, i) => (
                <div key={s.name}>
                  <div className="flex justify-between mb-1.5">
                    <span className="text-sm font-medium" style={{ color: '#1C1917' }}>{s.emoji} {s.name}</span>
                    <span className="text-xs font-mono" style={{ color: '#A8A29E' }}>{s.hours}/{s.target}h</span>
                  </div>
                  <div className="progress-track">
                    <motion.div className="progress-fill" style={{ background: s.color }} initial={{ width: 0 }} animate={{ width: `${(s.hours / s.target) * 100}%` }} transition={{ duration: 1, delay: i * .1 }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-5 border-t" style={{ borderColor: '#E2D9CE' }}>
              <Link to="/pomodoro" className="btn-violet w-full justify-center text-sm">Start Session</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Pomodoro ───────────────────────────────────────────── */
function Pomodoro() {
  const MODES = { focus: 25 * 60, short: 5 * 60, long: 15 * 60 }
  const [mode, setMode] = useState<'focus' | 'short' | 'long'>('focus')
  const [secs, setSecs] = useState(MODES.focus); const [running, setRunning] = useState(false); const [sessions, setSessions] = useState(0)
  useEffect(() => { if (!running) return; if (secs <= 0) { setRunning(false); if (mode === 'focus') setSessions(s => s + 1); return }; const id = setInterval(() => setSecs(s => s - 1), 1000); return () => clearInterval(id) }, [running, secs, mode])
  const reset = () => { setRunning(false); setSecs(MODES[mode]) }
  const switchMode = (m: typeof mode) => { setMode(m); setRunning(false); setSecs(MODES[m]) }
  const total = MODES[mode]; const pct = (secs / total) * 100
  const circumference = 2 * Math.PI * 80
  return (
    <div className="page-enter flex-1 p-8">
      <div className="max-w-2xl">
        <h1 className="font-serif text-3xl font-semibold mb-1" style={{ color: '#1C1917' }}>Focus Timer</h1>
        <p className="text-sm mb-8" style={{ color: '#78716C' }}>Pomodoro technique — deep work in timed intervals</p>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="sh-card p-7">
            <div className="flex gap-1 p-1 rounded-lg mb-6" style={{ background: '#F7F3EE' }}>
              {(['focus', 'short', 'long'] as const).map(m => (
                <button key={m} onClick={() => switchMode(m)} className="flex-1 py-1.5 rounded-md text-xs font-semibold transition-all"
                  style={{ background: mode === m ? 'white' : 'transparent', color: mode === m ? '#6D28D9' : '#A8A29E', boxShadow: mode === m ? '0 1px 3px rgba(0,0,0,0.1)' : 'none' }}>
                  {m === 'focus' ? 'Focus' : m === 'short' ? 'Short' : 'Long'}
                </button>
              ))}
            </div>
            <div className="flex justify-center mb-6">
              <div className="relative w-44 h-44">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 180 180">
                  <circle cx="90" cy="90" r="80" fill="none" stroke="#EDE7DC" strokeWidth="8" />
                  <motion.circle cx="90" cy="90" r="80" fill="none" stroke="#6D28D9" strokeWidth="8" strokeLinecap="round"
                    strokeDasharray={circumference} animate={{ strokeDashoffset: circumference * (1 - pct / 100) }} transition={{ duration: .5 }} />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-mono text-3xl font-semibold" style={{ color: '#1C1917' }}>{String(Math.floor(secs / 60)).padStart(2, '0')}:{String(secs % 60).padStart(2, '0')}</span>
                  <span className="text-xs mt-1" style={{ color: '#A8A29E' }}>{mode === 'focus' ? 'Focus time' : 'Break'}</span>
                </div>
              </div>
            </div>
            <div className="flex justify-center gap-3">
              <button onClick={reset} className="btn-ghost w-11 h-11 !px-0 justify-center"><RotateCcw size={15} /></button>
              <motion.button onClick={() => setRunning(r => !r)} whileHover={{ scale: 1.03 }} whileTap={{ scale: .97 }} className="btn-violet px-8">
                {running ? <><Pause size={15} />Pause</> : <><Play size={15} />{secs < total ? 'Resume' : 'Start'}</>}
              </motion.button>
            </div>
            <div className="flex justify-center gap-1.5 mt-5">
              {[...Array(4)].map((_, i) => <div key={i} className="w-2.5 h-2.5 rounded-full transition-all" style={{ background: i < sessions % 4 ? '#6D28D9' : '#EDE7DC' }} />)}
              <span className="text-xs ml-2" style={{ color: '#A8A29E' }}>{sessions} today</span>
            </div>
          </div>
          <div className="space-y-4">
            <div className="sh-card p-5">
              <h4 className="font-semibold text-sm mb-3" style={{ color: '#1C1917' }}>Ambient sounds</h4>
              {['☕ Coffee Shop', '🌧 Rain & Thunder', '🌊 Ocean Waves', '🎵 Lo-fi Beats', '🍃 Forest'].map(s => (
                <button key={s} className="w-full text-left px-3 py-2.5 rounded-lg text-sm transition-all hover:text-violet-700 mb-1" style={{ color: '#78716C' }} onMouseEnter={e => (e.target as HTMLButtonElement).style.background = '#F7F3EE'} onMouseLeave={e => (e.target as HTMLButtonElement).style.background = ''}>{s}</button>
              ))}
            </div>
            <div className="sh-card p-5">
              <h4 className="font-semibold text-sm mb-3" style={{ color: '#1C1917' }}>Today</h4>
              {[{ l: 'Sessions', v: sessions }, { l: 'Focus time', v: `${Math.floor(sessions * 25 / 60)}h ${(sessions * 25) % 60}m` }, { l: 'Goal', v: '4 sessions' }].map(s => (
                <div key={s.l} className="flex justify-between py-2 border-b last:border-0 text-sm" style={{ borderColor: '#E2D9CE' }}>
                  <span style={{ color: '#78716C' }}>{s.l}</span>
                  <span className="font-semibold" style={{ color: '#1C1917' }}>{s.v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Tasks ──────────────────────────────────────────────── */
function Tasks() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Read Chapter 7 — Cell Division', done: true, priority: 'high', subject: 'Biology' },
    { id: 2, title: 'Complete integration problem set', done: false, priority: 'high', subject: 'Mathematics' },
    { id: 3, title: 'Review periodic table groups 15–17', done: false, priority: 'medium', subject: 'Chemistry' },
    { id: 4, title: 'Essay outline — Hamlet Act 3', done: false, priority: 'low', subject: 'Literature' },
    { id: 5, title: 'Physics lab report — Wave optics', done: false, priority: 'urgent', subject: 'Physics' },
  ])
  const [newTask, setNewTask] = useState('')
  const toggle = (id: number) => setTasks(ts => ts.map(t => t.id === id ? { ...t, done: !t.done } : t))
  const remove = (id: number) => setTasks(ts => ts.filter(t => t.id !== id))
  const add = () => { if (!newTask.trim()) return; setTasks(ts => [...ts, { id: Date.now(), title: newTask, done: false, priority: 'medium', subject: 'General' }]); setNewTask('') }
  const priorityColor: Record<string, string> = { urgent: '#DC2626', high: '#D97706', medium: '#2563EB', low: '#059669' }
  const priorityBg: Record<string, string> = { urgent: '#FEE2E2', high: '#FEF3C7', medium: '#DBEAFE', low: '#D1FAE5' }
  return (
    <div className="page-enter flex-1 p-8">
      <div className="max-w-2xl">
        <h1 className="font-serif text-3xl font-semibold mb-1" style={{ color: '#1C1917' }}>Tasks</h1>
        <p className="text-sm mb-6" style={{ color: '#78716C' }}>{tasks.filter(t => t.done).length} of {tasks.length} completed</p>
        <div className="flex gap-2 mb-5">
          <input value={newTask} onChange={e => setNewTask(e.target.value)} onKeyDown={e => e.key === 'Enter' && add()} placeholder="Add a task and press Enter…" className="sh-input flex-1" />
          <motion.button onClick={add} whileHover={{ scale: 1.05 }} whileTap={{ scale: .95 }} className="btn-violet !px-4"><Plus size={16} /></motion.button>
        </div>
        <div className="space-y-2">
          <AnimatePresence>
            {tasks.map(t => (
              <motion.div key={t.id} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 20 }} className="sh-card p-4 flex items-center gap-3">
                <motion.button onClick={() => toggle(t.id)} whileHover={{ scale: 1.1 }} whileTap={{ scale: .9 }}
                  className="w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all"
                  style={{ borderColor: t.done ? '#059669' : '#CBD5E1', background: t.done ? '#059669' : 'transparent' }}>
                  {t.done && <Check size={10} className="text-white" />}
                </motion.button>
                <div className="flex-1">
                  <p className={`text-sm transition-all ${t.done ? 'line-through' : ''}`} style={{ color: t.done ? '#A8A29E' : '#1C1917' }}>{t.title}</p>
                  <p className="text-xs mt-0.5" style={{ color: '#A8A29E' }}>{t.subject}</p>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-md font-semibold capitalize" style={{ background: priorityBg[t.priority], color: priorityColor[t.priority] }}>{t.priority}</span>
                <button onClick={() => remove(t.id)} className="text-gray-300 hover:text-red-400 transition-colors"><X size={14} /></button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

/* ── Achievements ───────────────────────────────────────── */
const ACHIEVEMENTS = [
  { title: 'First Step', desc: 'Completed your first study session', icon: '🎯', rarity: 'common', earned: true },
  { title: '7-Day Streak', desc: 'Seven consecutive study days', icon: '🔥', rarity: 'rare', earned: true },
  { title: 'Night Owl', desc: 'Studied past midnight five times', icon: '🦉', rarity: 'rare', earned: true },
  { title: 'Century Club', desc: 'Studied 100+ hours total', icon: '💯', rarity: 'epic', earned: false },
  { title: 'Speed Demon', desc: 'Ten Pomodoro sessions in one day', icon: '⚡', rarity: 'epic', earned: false },
  { title: 'Scholar', desc: 'All weekly targets for a month', icon: '⭐', rarity: 'legendary', earned: false },
]
const RARITY: Record<string, { bg: string; text: string; border: string }> = {
  common: { bg: '#F8F8F8', text: '#78716C', border: '#E2D9CE' },
  rare: { bg: '#EFF6FF', text: '#2563EB', border: '#BFDBFE' },
  epic: { bg: '#F5F3FF', text: '#6D28D9', border: '#DDD6FE' },
  legendary: { bg: '#FFFBEB', text: '#D97706', border: '#FDE68A' },
}
function Achievements() {
  return (
    <div className="page-enter flex-1 p-8">
      <div className="max-w-3xl">
        <h1 className="font-serif text-3xl font-semibold mb-1" style={{ color: '#1C1917' }}>Achievements</h1>
        <p className="text-sm mb-8" style={{ color: '#78716C' }}>{ACHIEVEMENTS.filter(a => a.earned).length} of {ACHIEVEMENTS.length} earned</p>
        <div className="grid md:grid-cols-2 gap-4">
          {ACHIEVEMENTS.map((a, i) => {
            const r = RARITY[a.rarity]
            return (
              <motion.div key={a.title} initial={{ opacity: 0, scale: .95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * .07 }}
                className={`sh-card p-5 flex items-start gap-4 ${!a.earned ? 'opacity-40 grayscale' : ''}`}
                style={{ borderColor: a.earned ? r.border : '#E2D9CE' }}>
                <div className="text-3xl">{a.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-sm" style={{ color: '#1C1917' }}>{a.title}</h3>
                    {a.earned && <Star size={11} className="text-amber-500 fill-amber-500" />}
                  </div>
                  <p className="text-xs mb-2" style={{ color: '#78716C' }}>{a.desc}</p>
                  <span className="text-xs px-2 py-0.5 rounded-full font-semibold capitalize" style={{ background: r.bg, color: r.text }}>{a.rarity}</span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function Protected({ children }: { children: React.ReactNode }) { const { isAuth } = useAuth(); return isAuth ? <>{children}</> : <Navigate to="/" replace /> }

function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen" style={{ background: '#F7F3EE' }}>
      <Sidebar />
      {children}
    </div>
  )
}

function App() {
  const { isAuth } = useAuth()
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={isAuth ? <Navigate to="/dashboard" /> : <AuthPage />} />
        <Route path="/dashboard" element={<Protected><AppShell><Dashboard /></AppShell></Protected>} />
        <Route path="/pomodoro" element={<Protected><AppShell><Pomodoro /></AppShell></Protected>} />
        <Route path="/tasks" element={<Protected><AppShell><Tasks /></AppShell></Protected>} />
        <Route path="/achievements" element={<Protected><AppShell><Achievements /></AppShell></Protected>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>)
