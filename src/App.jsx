/**
 * App.jsx
 *
 * Componente raíz — el "director de orquesta".
 * Su único trabajo: conectar los hooks con los componentes.
 * No tiene lógica de negocio (eso está en useTasks).
 * No tiene lógica de presentación (eso está en cada componente).
 *
 * Si alguien nuevo entra al proyecto, entiende la arquitectura
 * completa leyendo este archivo en 30 segundos.
 */

import { useState, useMemo }  from 'react'

import { useTasks }           from './hooks/useTasks'
import { filterTasks, getGreeting, getFormattedDate } from './utils/helpers'

import StatCard   from './components/StatCard'
import TaskInput  from './components/TaskInput'
import FilterBar  from './components/FilterBar'
import TaskList   from './components/TaskList'

export default function App() {
  const { tasks, stats, addTask, toggleTask, deleteTask, reorderTasks } = useTasks()
  const [filter, setFilter] = useState('all')

  // Solo recalculamos cuando tasks o filter cambian
  const visibleTasks = useMemo(() => filterTasks(tasks, filter), [tasks, filter])

  const sectionLabel = { all: 'Tus tareas', pending: 'Pendientes', done: 'Completadas' }

  return (
    <main style={{ maxWidth: 680, margin: '0 auto', padding: '32px 24px 64px' }}>

      {/* ── Header ───────────────────────────────── */}
      <header style={{ marginBottom: 32 }}>
        <div className="flex items-center justify-between" style={{ marginBottom: 8 }}>

          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <span
              className="animate-pulse-glow"
              style={{
                display:     'inline-block',
                width:       8,
                height:      8,
                background:  'var(--accent)',
                borderRadius:'50%',
                boxShadow:   '0 0 12px var(--accent)',
              }}
              aria-hidden="true"
            />
            <span
              className="font-head"
              style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.3px' }}
            >
              foc<span style={{ color: 'var(--accent)' }}>us</span>
            </span>
          </div>

          {/* Fecha */}
          <span style={{
            fontSize:     12,
            color:        'var(--muted)',
            background:   'var(--surface)',
            border:       '1px solid var(--border)',
            borderRadius: 20,
            padding:      '4px 12px',
          }}>
            {getFormattedDate()}
          </span>
        </div>

        <h1
          className="font-head"
          style={{ fontSize: 26, fontWeight: 600, letterSpacing: '-0.5px', lineHeight: 1.2, marginBottom: 4 }}
        >
          {getGreeting()}
        </h1>
        <p style={{ fontSize: 14, color: 'var(--muted)', margin: 0 }}>
          ¿Qué vas a lograr hoy?
        </p>
      </header>

      {/* ── Stats ────────────────────────────────── */}
      <div
        className="stats-grid"
        style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginBottom: 16 }}
        aria-label="Resumen de tareas"
      >
        <StatCard label="Total"       value={stats.total}   color="var(--text)"    />
        <StatCard label="Pendientes"  value={stats.pending} color="var(--accent)"  />
        <StatCard label="Completadas" value={stats.done}    color="var(--success)" />
      </div>

      {/* ── Progress Bar ─────────────────────────── */}
      <div
        style={{ height: 3, background: 'var(--border)', borderRadius: 4, overflow: 'hidden', marginBottom: 28 }}
        role="progressbar"
        aria-valuenow={stats.pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${stats.pct}% completado`}
      >
        <div className="progress-fill" style={{ width: `${stats.pct}%` }} />
      </div>

      {/* ── Input ────────────────────────────────── */}
      <TaskInput onAdd={addTask} />

      {/* ── Filtros ──────────────────────────────── */}
      <FilterBar current={filter} onChange={setFilter} />

      {/* ── Section label ────────────────────────── */}
      <p style={{
        fontSize:      11,
        color:         'var(--muted)',
        textTransform: 'uppercase',
        letterSpacing: '0.8px',
        fontWeight:    500,
        marginBottom:  12,
      }}>
        {tasks.length ? sectionLabel[filter] : 'Sin tareas'}
      </p>

      {/* ── Lista ────────────────────────────────── */}
      <TaskList
        tasks={visibleTasks}
        filter={filter}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onReorder={reorderTasks}
      />

    </main>
  )
}
